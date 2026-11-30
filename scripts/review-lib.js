// Parte pura di `npm run review`: parsing degli argomenti e costruzione dei parametri di `git diff`.

// File che non servono alla review: lockfile e artefatti generati, segreti (.env) e l'output stesso.
export const EXCLUDED_PATHS = ['package-lock.json', 'dist', '**/.env*', 'REVIEW.MD'];

export const parseArgs = (argv) => {
  const options = { staged: false, base: null, model: null, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    // Il valore non può mancare né essere un'altra opzione (es. `--base --staged`).
    const takeValue = () => {
      const value = argv[++i];
      if (!value || value.startsWith('--')) throw new Error(`Manca il valore di ${arg}.`);
      return value;
    };
    if (arg === '--staged') options.staged = true;
    else if (arg === '--base') options.base = takeValue();
    else if (arg === '--model') options.model = takeValue();
    else if (arg === '--help' || arg === '-h') options.help = true;
    else throw new Error(`Opzione sconosciuta: ${arg}`);
  }
  if (options.staged && options.base) {
    throw new Error('Usa --staged oppure --base, non entrambe.');
  }
  return options;
};

export const buildDiffArgs = ({ staged, base }) => {
  const range = base ? [`${base}...HEAD`] : staged ? ['--staged'] : ['HEAD'];
  const excludes = EXCLUDED_PATHS.map((path) => `:(exclude,glob)${path}`);
  return ['diff', '--no-color', ...range, '--', '.', ...excludes];
};
