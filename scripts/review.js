import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { buildDiffArgs, parseArgs } from './review-lib.js';

// Review del diff con Claude. Lint, build e audit non sono eseguiti qui: li esegue il workflow CI.
// In locale il risultato viene scritto in REVIEW.MD nella root del progetto; in GitHub Actions
// (GITHUB_ACTIONS=true) viene stampato su stdout, da dove il workflow lo pubblica come commento.
// Uso:
//   npm run review                     diff delle modifiche non committate (HEAD → working tree)
//   npm run review -- --staged         solo le modifiche in staging
//   npm run review -- --base main      diff del branch corrente rispetto a main (main...HEAD)
//   npm run review -- --model <id>     modello (default: ANTHROPIC_REVIEW_MODEL o claude-haiku-5-5)
// La chiave va in .env (se presente): ANTHROPIC_API_KEY=sk-ant-... (opzionale: ANTHROPIC_BASE_URL)

if (existsSync('.env')) process.loadEnvFile('.env');

const IN_CI = process.env.GITHUB_ACTIONS === 'true';
const DEFAULT_MODEL = 'claude-haiku-5-5';
// Chiamata diretta all'API con fetch, senza SDK.
const API_URL = `${(process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com').replace(/\/$/, '')}/v1/messages`;
const API_VERSION = '2023-06-01';
const MAX_TOKENS = 8000;
const OUTPUT_FILE = 'REVIEW.MD';
// Oltre questa soglia il diff viene troncato per non superare il contesto del modello.
const MAX_DIFF_CHARS = 300_000;
const CONTEXT_FILES = ['CLAUDE.md'];

// I messaggi di avanzamento vanno su stderr: in CI stdout contiene solo il report.
const log = (message) => console.error(message);

const usage = () => {
  console.log(
    'Uso: npm run review -- [--staged | --base <ref>] [--model <id>]\n' +
      '  (nessuna opzione)  tutte le modifiche non committate rispetto a HEAD\n' +
      '  --staged           solo le modifiche in staging\n' +
      '  --base <ref>       differenze del branch corrente rispetto a <ref>\n' +
      '  --model <id>       modello da usare'
  );
};

const git = (args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const getDiff = (options) => git(buildDiffArgs(options));

// I file nuovi non ancora aggiunti a git non compaiono nel diff: li segnaliamo.
const getUntracked = () =>
  git(['ls-files', '--others', '--exclude-standard']).split('\n').filter(Boolean);

const readContext = () =>
  CONTEXT_FILES.filter((file) => existsSync(file))
    .map((file) => `<file name="${file}">\n${readFileSync(file, 'utf8')}\n</file>`)
    .join('\n');

const buildSystemPrompt = (context) => `You are a senior code reviewer for a static Italian study website (vanilla HTML/CSS/JS built with Vite) that prepares users for Anthropic and GitHub certifications.
Review the git diff provided by the user and reply in Italian, in Markdown.

Focus on, in order of importance:
1. Bugs, regressions and edge cases introduced by the change.
2. Security and privacy issues (API keys, personal data sent to AI providers, unsafe HTML, unhandled errors in async/network calls).
Ignore pure formatting handled by Biome and do not praise or summarize the diff line by line.
For each finding give: severity (alta/media/bassa), file and approximate line, the problem, and a concrete fix.
If there are no real problems, say so in one short sentence.

Project guidelines (follow them when judging the change):
${context || '(none available)'}`;

// Converte lo stream SSE in oggetti JSON, uno per evento.
async function* readEvents(body) {
  const decoder = new TextDecoder();
  let buffer = '';
  for await (const chunk of body) {
    buffer += decoder.decode(chunk, { stream: true });
    let end = buffer.indexOf('\n\n');
    while (end !== -1) {
      const raw = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      const data = raw
        .split('\n')
        .filter((line) => line.startsWith('data:'))
        .map((line) => line.slice(5).trim())
        .join('');
      if (data) yield JSON.parse(data);
      end = buffer.indexOf('\n\n');
    }
  }
}

const getErrorMessage = async (response) => {
  const data = await response.json().catch(() => null);
  return data?.error?.message || `Anthropic ha restituito l'errore ${response.status}.`;
};

// Invia il prompt e raccoglie il testo dallo stream. Restituisce il testo e il motivo di arresto.
const streamReview = async ({ apiKey, model, system, content }) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': API_VERSION,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model,
      max_tokens: MAX_TOKENS,
      stream: true,
      system,
      messages: [{ role: 'user', content }],
    }),
  });
  if (!response.ok) throw new Error(await getErrorMessage(response));

  let text = '';
  let stopReason = null;
  for await (const event of readEvents(response.body)) {
    if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
      text += event.delta.text;
    } else if (event.type === 'message_delta') {
      stopReason = event.delta?.stop_reason ?? stopReason;
    } else if (event.type === 'error') {
      throw new Error(event.error?.message || 'Errore durante lo streaming.');
    }
  }
  return { text, stopReason };
};

const describeSource = ({ staged, base }) =>
  base ? `diff rispetto a ${base}` : staged ? 'modifiche in staging' : 'modifiche non committate';

const main = async () => {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) return usage();
  // Un report di una run precedente non deve sembrare quello nuovo se questa fallisce.
  if (!IN_CI) rmSync(OUTPUT_FILE, { force: true });

  let diff = getDiff(options);
  if (!diff.trim()) {
    log('Nessuna modifica da revisionare.');
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('ANTHROPIC_API_KEY non trovata: aggiungila al file .env.');
  }

  let truncationNote = '';
  if (diff.length > MAX_DIFF_CHARS) {
    truncationNote = `Il diff è troppo grande (${diff.length} caratteri, il limite è ${MAX_DIFF_CHARS}): la review copre solo la prima parte delle modifiche. Fai commit più piccoli e lancia la review su diff più contenuti (per esempio con --staged dopo \`git add\` di pochi file, o --base su un branch piccolo).`;
    log(`Attenzione: ${truncationNote}`);
    diff = `${diff.slice(0, MAX_DIFF_CHARS)}\n[... diff troncato ...]`;
  }

  const untracked = options.base ? [] : getUntracked();
  if (untracked.length > 0) {
    log(
      `Nota: ${untracked.length} file non tracciati non sono inclusi (usa "git add" per includerli):\n  ${untracked.join('\n  ')}\n`
    );
  }

  const model = options.model || process.env.ANTHROPIC_REVIEW_MODEL || DEFAULT_MODEL;
  log(`>>> Review con ${model}...`);

  const { text, stopReason } = await streamReview({
    apiKey,
    model,
    system: buildSystemPrompt(readContext()),
    content: `<diff>\n${diff}\n</diff>`,
  });
  if (!text.trim()) throw new Error('Il modello non ha restituito alcun testo.');

  const header = `# Review del codice\n\n_${new Date().toLocaleString('it-IT')} · modello \`${model}\` · ${describeSource(options)}_\n\n`;
  const truncationSection = truncationNote ? `> ⚠️ ${truncationNote}\n\n` : '';
  const report = `${header}${truncationSection}${text.trim()}\n`;

  if (IN_CI) {
    process.stdout.write(report);
  } else {
    writeFileSync(OUTPUT_FILE, report, 'utf8');
    log(`Review salvata in ${OUTPUT_FILE}`);
  }

  if (stopReason === 'max_tokens') {
    log('Attenzione: la risposta è stata interrotta per il limite di token.');
  }
};

main().catch((error) => {
  console.error(`Errore: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
