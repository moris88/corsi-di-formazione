---
title: "Practice Test 14 – Inferno – Claude Certified Architect"
duration_minutes: 120
difficulty: inferno
---

# Questions and Answers: Practice Test 14 – Inferno – Claude Certified Architect

## Scenario: Customer Support Resolution Agent

### Question 1

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A refund request arrives for an order that the lookup_order tool marks as delivered two days ago. The customer insists the package never arrived, while the carrier record shows a signed delivery at a neighbouring address. The agent has no authority to override carrier data and must apply the refund policy exactly as written. Which action follows the policy?

- **A.** Approve the refund at once, because the carrier delivery record should not outweigh the customer's statement
- **B.** Refuse the refund and state that the signed delivery record is final, so no person needs to review it
- **C.** Explain the signed delivery record and offer escalate_to_human so a person can review the carrier evidence
- **D.** Explain the carrier evidence and escalate only after the customer uploads a photo of the doorstep

#### Correct answer to Question 1: C

A signed delivery record is carrier evidence, so the agent explains it and hands the dispute to a person. Approving or refusing on its own goes beyond the authority the agent has.

### Question 2

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A customer asks the agent to change the shipping address on an order that lookup_order shows as already dispatched. The update tools cannot touch dispatched orders, and the policy allows changes only before dispatch. The customer is angry and asks for a supervisor in the first message. What is the best first response?

- **A.** Confirm the address change for the dispatched orders, because the escalate step can be skipped for a quick fix
- **B.** Explain that dispatched orders cannot be changed, then offer escalate_to_human with the order details attached
- **C.** Refuse the request, because dispatched orders are final and the customer should accept the decision without any details
- **D.** Offer a full refund and attach the order details to the case, so the customer can cancel the dispatched order

#### Correct answer to Question 2: B

Dispatched orders fall outside the policy, so the agent says so and passes the case with full details to a person. Confirming the change, refusing without detail, or refunding exceed what the policy allows.

### Question 3

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A customer writes that a warranty claim for a headphone set was rejected by a previous agent. The rejection note cites a policy that the knowledge base no longer contains. The customer bought the product within the last thirty days, and get_customer shows no open escalations. How should the agent handle the rejection?

- **A.** Keep the rejection and tell the customer the current policy review is closed, since the previous agent's note stands
- **B.** Reject the claim again, because the note cites a policy and the purchase falls inside thirty days of the request
- **C.** Approve the warranty at once, because the customer bought the product recently and no escalation is open
- **D.** Flag the rejection as unsupported by current policy, escalate_to_human for review, and tell the customer the review is open

#### Correct answer to Question 3: D

A rejection based on a policy that no longer exists cannot stand unchecked. Flagging it and escalating lets a person review the decision against the current rules.

### Question 4

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A chat has gone on for a long time. The customer has asked, for the third time, to speak with a human. The get_customer result shows a verified identity, and the agent can answer part of the request but not the refund dispute, which needs a decision outside its authority. What is the correct action?

- **A.** Continue trying to resolve the case now, since the requests already made may mean the customer will accept the summary
- **B.** Ask the customer to repeat the request, because the summary of the case must come from the customer
- **C.** Close the conversation politely and ask the customer to open a new chat, so the case starts with a clean history
- **D.** Call escalate_to_human now, with a summary of the case and the requests already made

#### Correct answer to Question 4: D

An explicit request for a human, on a dispute beyond the agent's authority, requires escalation with context so the customer does not repeat the case. Further attempts or closing the chat ignore the request.

### Question 5

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A refund tool call times out after eight seconds. The tool result is empty, and the agent has no record of whether the refund was created. Retrying the same call could issue a second refund, and process_refund does not accept an idempotency key. What is the safest next step?

- **A.** Look up the refund status with lookup_order before any retry, and escalate_to_human if the state is still unclear
- **B.** Retry process_refund before any status check, since the refund state is still unclear and the customer is waiting
- **C.** Tell the customer that the refund was created, so the conversation ends without a second call to the refund tool
- **D.** Issue a partial refund of half the amount, which limits the risk if the first refund turns out to exist

#### Correct answer to Question 5: A

After a timeout the refund may or may not exist, so the agent checks its state before acting. Blind retries risk a duplicate, while inventing an outcome or a partial refund creates a different error.

### Question 6

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

The support team wants the agent to answer questions about return windows. The policy document changed last week, and the retrieval step returns both the old and the new version. The two versions disagree on whether gift cards can be returned, and the customer asks for a definite answer today. Which design reduces the risk of a wrong answer?

- **A.** Return only the newest passage and drop the older one, so the agent never sees a conflict between versions
- **B.** Return the policy version and effective date with each retrieved passage, and instruct the agent to prefer the version valid today
- **C.** Give the agent both versions without dates, and let it choose the one that sounds more recent to the customer
- **D.** Hide the return question from the agent and route it to a person, so the policy versions never reach the model

#### Correct answer to Question 6: B

Dates and versions let the agent prefer the policy in force today and avoid mixing rules. Dropping versions, guessing from tone, or hiding the topic does not resolve the conflict.

### Question 7

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A support agent receives a complaint about a damaged order. The customer writes in Spanish, and the order record is in English. The policy requires every reply to be written in the language of the customer, and the agent has the get_customer and lookup_order tools available. Which reply is correct?

- **A.** Reply in English, since the order record uses English fields and the policy does not name a language
- **B.** Reply in English first, then translate the customer's complaint, so the order identifiers stay consistent internally
- **C.** Reply in Spanish, matching the customer's language, and keep the order identifiers unchanged in the reply
- **D.** Use English by default and add a short Spanish summary only if a supervisor requests it

#### Correct answer to Question 7: C

The policy follows the customer's language, and identifiers must stay unchanged so the order can be found. Translating first or answering in English by default breaks the rule.

### Question 8

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A customer asks whether an extended warranty covers accidental damage. The product page says accidental damage is covered for the first year only. The get_customer tool shows the purchase was made fourteen months ago, and the agent must not promise coverage that the policy does not provide. What should the agent say?

- **A.** Confirm that accidental damage is covered, since the warranty is extended and the customer paid for the product
- **B.** Explain that accidental damage is covered only in the first year, so this purchase is outside that coverage, and offer a review
- **C.** Say that coverage is decided by a supervisor, and promise to call back with coverage details within an hour
- **D.** Explain that the warranty covers defects, so accidental damage is covered whenever the purchase is recent enough

#### Correct answer to Question 8: B

The policy limits accidental-damage coverage to the first year, and this purchase is fourteen months old. The agent explains the limit and offers a review rather than promising coverage.

### Question 9

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A subagent in a support workflow summarises a long case history for the escalation team. The summary must keep dates, amounts and the promises made to the customer, and the escalation team has no access to the full transcript. Which design makes the summary reliable?

- **A.** Ask the subagent for structured summaries of dates and amounts, since the reviewer will read the transcript anyway
- **B.** Let the coordinator write the summary from memory after the subagent returns, so the promises are not repeated
- **C.** Require structured fields for dates, amounts and promises, each linked to the transcript message it came from
- **D.** Pass the full transcript to the human and skip the summary, because a shorter text would lose the promises made

#### Correct answer to Question 9: C

Structured fields keep the facts that must survive, and a link to the source message lets the reviewer verify each one. A paragraph, memory or the full transcript does not give that verifiable structure.

### Question 10

You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests like returns, billing disputes, and account issues. It has access to your backend systems through custom Model Context Protocol (MCP) tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate.

A customer's account is locked after several failed logins. The get_customer tool reports the lock reason as security review. The customer is frustrated and says the lock must be a mistake. The customer asks the agent to unlock the account immediately, and the agent has no permission to change security settings. What should the agent do?

- **A.** Explain that a security review is open, avoid changing the lock, and escalate_to_human with the account details
- **B.** Unlock the account after asking the customer a few security questions, since the customer seems trustworthy
- **C.** Tell the customer that the security review is finished and the account will unlock within the hour
- **D.** Ask the customer for the account password so the agent can check the lock and unlock it safely

#### Correct answer to Question 10: A

The lock belongs to an open security review, which the agent must not override. Escalating with the account details lets a person decide. Unlocking, misreporting the review, or asking for a password are all wrong.

## Scenario: Code Generation with Claude Code

### Question 11

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

A developer asks Claude Code to rename a widely used helper function across the repository. The helper is exported from a shared package, and some call sites are in a separate repository that the session cannot read. The rename is needed before a Friday release, and the tests in the current repository are green. What should the developer do to keep the change safe?

- **A.** Rename the helper everywhere, since the tests in this repository are green and external call sites will fail loudly
- **B.** Keep the old name as a deprecated alias, rename the call sites in this repository, and list the external call sites for a follow-up
- **C.** Keep the old name and skip the rename entirely, so no call site in this repository is changed before the release
- **D.** Rename the helper in this repository, then ask the session to search the external repository for call sites

#### Correct answer to Question 11: B

A deprecated alias keeps external callers working, while local call sites move to the new name. Listing the external call sites avoids forgetting them. Green local tests do not prove that other repositories still work.

### Question 12

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

Claude Code generates a migration that adds a NOT NULL column to a table with millions of rows. The team's CLAUDE.md requires that schema changes are reviewed in two steps, and the deployment window is short. The developer wants the agent to make the change in a single step. Which plan respects the team's rules?

- **A.** Add the NOT NULL column in a single step during the short deployment window, since the team already reviewed the plan
- **B.** Add the column as nullable, backfill it in batches, then set NOT NULL in a second reviewed step
- **C.** Add the column as nullable and set NOT NULL in the same reviewed step, so the backfill runs without a separate review
- **D.** Backfill the table in one statement, then add the NOT NULL column in a single step once the window opens

#### Correct answer to Question 12: B

A nullable column with a batched backfill avoids locking the table, and the second reviewed step keeps the team's two-step rule. Setting NOT NULL in the first step, or in the same step as the backfill, skips that review.

### Question 13

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

An agent running in a Claude Code session is asked to fix a flaky test. It finds that the test depends on the current time. Its first attempt edits the production code, and the tests pass only on the developer's machine. The team's rule is that tests must not depend on the wall clock. How should the agent correct the test?

- **A.** Inject a fixed clock into the code under test, so the test controls the time and no longer depends on the machine
- **B.** Edit the production code to ignore the time, so that the test passes on the developer's machine and in CI
- **C.** Add a retry to the test, so that it passes on the machine and in CI after a few attempts without any clock change
- **D.** Mock the time only in CI, so the test controls the wall clock on the pipeline and not on the developer's machine

#### Correct answer to Question 13: A

A fixed clock makes the test deterministic on every machine. Changing production code to ignore time, retrying flaky tests, or mocking only in CI hides the dependency instead of removing it.

### Question 14

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

A developer asks Claude Code to add a logging feature. The project's CLAUDE.md says logs must never contain customer email addresses, and the existing log call sites print full request bodies. The feature request does not mention personal data at all. What is the most reliable way to enforce the rule?

- **A.** Add a PreToolUse check that blocks writes of email fields, instead of relying only on a note in CLAUDE.md
- **B.** Add a note to CLAUDE.md asking the agent to avoid logging email addresses, then rely on the agent to comply
- **C.** Log only the request size and skip the bodies, so the rule is respected without any check in the code
- **D.** Ask the developer to review each log call manually, since the agent will not check personal data automatically

#### Correct answer to Question 14: A

A deterministic check runs every time and can block the write, while a note only asks the model to comply. Logging less or relying on manual review leaves the rule to chance or to people.

### Question 15

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

A developer asks Claude Code to refactor a payment module. The change touches thirty files and the developer wants a plan first. The payment module handles refunds and card tokens, so a mistake would affect customers directly. Plan mode is available, and the team wants to approve the plan before any file is edited. Which workflow fits the situation?

- **A.** Start in direct execution and approve each edit as it appears, because plan mode cannot explore thirty files
- **B.** Run in plan mode, then apply every edit at once without approval, because the plan already lists the affected files
- **C.** Skip the plan and ask for a single commit covering all thirty files, so the review happens after the changes
- **D.** Run in plan mode to explore the affected files and propose the steps, then approve the plan before any edit

#### Correct answer to Question 15: D

Plan mode lets the team inspect the affected files and the steps before any change, so approval comes first. Direct execution and bulk edits skip that checkpoint.

### Question 16

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

Claude Code runs a long refactoring task that edits several modules. Halfway through, the developer realises the agent misread a requirement. The session has a large history, and the developer wants to continue from the same point with corrected instructions, without losing the work already done. Which option best preserves the work and fixes the direction?

- **A.** Resume the existing session and tell the agent exactly which requirement was misread, so it re-examines only the affected modules
- **B.** Start a new session from scratch and paste the original requirement, so the agent forgets the misread history entirely
- **C.** Resume the existing session and repeat the original requirement unchanged, so the agent re-reads all modules
- **D.** Fork the session and ask the forked copy to continue with the original requirement, so the misreading stays on record

#### Correct answer to Question 16: A

Resuming keeps the work, and naming the misread requirement lets the agent re-check only what it affects. Starting over loses the context, and repeating the same instruction does not correct the misreading.

### Question 17

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

A team uses Claude Code to generate unit tests for a parser. The generated tests pass, but a reviewer notices they only check the happy path. The team's rule is that every public function needs tests for invalid input and empty input before a merge. What should the developer ask Claude Code to do?

- **A.** Keep the happy-path tests, because the generated tests already pass and the rule applies only to private functions
- **B.** Add one test for invalid input to the whole module, so the public functions are covered by a single case
- **C.** Ask Claude Code to delete the failing tests and regenerate happy-path tests for each public function
- **D.** Add tests for invalid and empty input to each public function, and check that the new tests fail on the old code

#### Correct answer to Question 17: D

Invalid and empty input are the cases the reviewer found missing, and a test that fails on old code proves it checks real behaviour. Happy-path tests and one shared case do not meet the rule.

### Question 18

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

A developer asks Claude Code to add a retry loop around an API call. The API occasionally returns a 429 status with a Retry-After header. Requests that fail for other reasons should not be retried, because a retry could duplicate a write. Which implementation is correct?

- **A.** Retry every failed request immediately, since the API may recover and duplicate writes are unlikely in practice
- **B.** Retry on any error after a fixed one-second delay, so that the Retry-After header is ignored entirely
- **C.** Wait for the Retry-After value on all errors, including write failures, so that no request is retried twice
- **D.** Retry only on 429 responses, wait for the Retry-After value with backoff, and stop on other errors

#### Correct answer to Question 18: D

A 429 means the service asked the caller to slow down, and Retry-After says how long to wait. Retrying writes that failed for other reasons risks duplicates, and ignoring the header defeats its purpose.

### Question 19

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

Two developers use Claude Code on the same branch. One of them has a personal CLAUDE.md rule that enforces a naming style, and the rule is not in the shared project file. The other developer's sessions produce different names, and the team wants the rule applied to everyone. Where should the rule go?

- **A.** In the personal CLAUDE.md of each developer, so the style is applied according to the preferences of each team member
- **B.** In a shell alias that each developer runs before starting Claude Code, so the rule is applied to every session
- **C.** In the project-level CLAUDE.md, committed to the repository, so every session reads the same rule
- **D.** In the system prompt of the first developer's session, so that the rule is shared when the branch is merged

#### Correct answer to Question 19: C

Shared behaviour belongs in the project file under version control. Personal files and per-shell settings drift between developers, and a rule in one session does not reach the others.

### Question 20

You are using Claude Code to generate and refactor code for a shared service. Changes must pass team review, follow the conventions in CLAUDE.md, and stay within the scope of each task. Several developers work in the same repository at once.

A CI job runs Claude Code in print mode to produce a code review. The job reads the diff from a pipe, and the team wants the output parsed by a script that fails the build on any finding. The job must never hang waiting for input. Which invocation fits the requirement?

- **A.** claude with an interactive prompt, reading the diff from a file opened in the editor so the findings appear on screen
- **B.** claude -p with the diff pasted into the prompt text and plain-text output, so the build reads the findings by eye
- **C.** claude --resume on the last session, so the review continues where it stopped and the findings accumulate in memory
- **D.** claude -p with the diff piped on stdin and --output-format json, so the script can parse the findings

#### Correct answer to Question 20: D

Print mode runs without waiting for input, and JSON output lets the script read the findings reliably. Interactive mode can hang the job, and plain text is harder to parse.

## Scenario: Multi-Agent Research System

### Question 21

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

The coordinator asks a web search subagent for sources on a market question. The subagent returns twelve results, but three of them are summaries written by other AI systems. The synthesis subagent would cite those summaries as primary evidence unless the coordinator sets a provenance rule. What should the coordinator add to the delegation?

- **A.** A rule that cites the twelve results in the order the web search returned them, without checking their origin
- **B.** A rule that asks the synthesis subagent to remove all sources, so that the report avoids citing questionable material
- **C.** A rule that accepts summaries as primary sources, since they are faster to read than the original documents
- **D.** A provenance rule that asks for primary sources and marks any secondary summary as such before synthesis

#### Correct answer to Question 21: D

Provenance rules let synthesis separate primary evidence from secondary summaries. Citing unchecked results, removing all sources, or accepting summaries as primary evidence breaks the cited-report requirement.

### Question 22

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

Two subagents cover overlapping subtopics. The document analysis subagent extracts a statistic from a PDF, while the web search subagent finds a different figure for the same metric in a press release. The coordinator needs both figures in the final report, with their differences visible. How should the synthesis subagent handle the conflict?

- **A.** Keep the figure from the PDF only, because documents are always more accurate than press releases in every case
- **B.** Report both figures with their sources, note the discrepancy, and leave the choice to the reader or a later check
- **C.** Average the two figures and present the mean as the answer, without naming the sources used for each value
- **D.** Drop the press release figure silently, so that the final report shows one consistent statistic with no conflict

#### Correct answer to Question 22: B

Conflicts between sources must stay visible so the reader can judge them. Picking one silently, averaging unnamed values, or dropping a figure hides the discrepancy from the report.

### Question 23

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

The report generator receives findings from four subagents. Each finding includes a claim and a source URL. Before writing, the generator notices that two URLs lead to pages that no longer exist, so the claims they support cannot be verified from the material passed along. What should the report generator do?

- **A.** Keep both claims unchanged, since the subagents have already verified the sources before returning their findings
- **B.** Remove the claims silently and write the report without them, so that no unverified statement appears in the text
- **C.** Search the web on its own for replacement sources and cite them, even though the coordinator has not approved the search
- **D.** Mark the two claims as unverified in the report and return them to the coordinator for re-research

#### Correct answer to Question 23: D

The generator cannot verify the claims, so it must say so and send them back for research. Keeping them, silently removing them, or replacing sources without approval hides or changes the evidence.

### Question 24

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

A coordinator must decide how many subagents to launch for a research question about regulation. The question covers three jurisdictions, and each one needs separate document analysis. A subagent costs tokens and time, and the coordinator must avoid duplicated work between subagents. What is the most effective delegation?

- **A.** A single subagent for all three jurisdictions, so that the coordinator spends fewer tokens on delegation overhead
- **B.** Six subagents, two per jurisdiction, so that every document is analysed twice and the results can be compared
- **C.** One subagent per jurisdiction with a clear scope and output format, so their work does not overlap
- **D.** The coordinator reads the three jurisdictions itself, because each subagent adds overhead and the work would overlap

#### Correct answer to Question 24: C

Separate scopes match the work to the jurisdictions and avoid overlap. One subagent for everything, or duplicated subagents, add cost without benefit.

### Question 25

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

A synthesis subagent receives claims from two document analysis runs. Both runs were started with the same instructions but produced different summaries, because one run used an earlier version of the document. The coordinator must produce one consistent report. What is the correct design fix?

- **A.** Ask the synthesis subagent to pin the summary that is longer, since the document runs usually agree on the same version
- **B.** Pin each subagent's input to a document version identifier, so that all runs use the same source before synthesis
- **C.** Run the document analysis again on the same source with a higher temperature setting, so the outputs become more consistent
- **D.** Merge the two summaries word by word, keeping every sentence from both runs so that nothing is lost

#### Correct answer to Question 25: B

Pinning the document version makes the runs comparable before synthesis. Choosing the longer summary, changing the temperature, or merging both versions does not fix the mismatch in source.

### Question 26

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

The research system must finish within twenty minutes. The web search subagent sometimes waits for slow sources, and the report generator cannot start until every subagent has finished. After twelve minutes the coordinator has a partial set of findings, and the customer is still waiting. What is the best change to the pipeline?

- **A.** Let the report generator start from partial findings with explicit gaps, and send a follow-up when the slow sources return
- **B.** Wait for every subagent before starting, since a partial report would break the requirement for comprehensive research
- **C.** Cancel the slow sources and deliver the partial findings as the final report, without any note about the missing gaps
- **D.** Increase the timeout for the slow sources, so that every subagent finishes before the report generator starts

#### Correct answer to Question 26: A

Partial output with explicit gaps lets the customer see progress while slow sources finish. Waiting, deleting gaps silently, or raising timeouts keeps the delay or hides missing evidence.

### Question 27

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

A subagent returns forty candidate sources, but the coordinator asked for the five most relevant ones with a relevance score. The output is valid JSON with a different schema than the one the coordinator expects, and the synthesis step fails when it parses the result. Which change prevents this failure?

- **A.** Ask the synthesis step to accept any output schema from each subagent, so validation and delegation are skipped
- **B.** Specify the output schema in the delegation and validate each subagent result against it before passing it on
- **C.** Increase the subagent's output limit so that all forty sources are returned, and let the coordinator choose later
- **D.** Ask the subagent to write the result as prose, so the coordinator can read the relevance scores directly

#### Correct answer to Question 27: B

A schema stated in the delegation and checked on every result turns a silent mismatch into a visible error. Accepting any JSON or raising limits leaves the mismatch in place.

### Question 28

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

A coordinator collects findings from five subagents in a fixed order. The report generator reads them in that order and writes the first paragraph from whichever subagent answered first. The team wants the report to follow the research question, not the timing of the responses. Which change should the coordinator make?

- **A.** Group the findings by sub-question before writing, so the report follows the research question
- **B.** Keep arrival order, because the first subagent to answer usually has the most relevant evidence for the report
- **C.** Ask every subagent to answer at the same speed, so the findings arrive before the report follows the research question
- **D.** Sort the findings alphabetically by agent name, so the report follows the research question before writing

#### Correct answer to Question 28: A

The report should follow the research question, so findings are grouped by sub-question. Arrival order, identical response speed, or alphabetical sorting do not reflect the question.

### Question 29

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

A research report must cite every factual claim. The report generator produced a paragraph in which one claim has no citation, because the synthesis subagent merged two findings and dropped the link to the second source. The coordinator reviews the report only at the end of the run. Where should the citation check happen?

- **A.** Only at the end of the run, since a single review of the final report catches all missing citations at once
- **B.** In the report generator only, so that each claim keeps its source link and the synthesis subagent can keep merging findings
- **C.** By asking the reader to check every claim against the sources, since the reader has the final say on accuracy
- **D.** At each handoff, so every claim keeps its source link before the report generator receives it

#### Correct answer to Question 29: D

A check at each handoff stops a dropped link before it spreads into the report. Checking only at the end, only in the generator, or leaving it to the reader lets missing citations pass unnoticed.

### Question 30

You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports.

A coordinator must decide whether to retry a failed subagent. It failed because its web search tool returned a rate-limit error with a retry hint. The coordinator has budget for one extra attempt and must not repeat work that other subagents have already completed successfully. What is the correct decision?

- **A.** Restart the entire research run from the beginning, so that every subagent produces a consistent set of new results
- **B.** Retry only the failed subagent once, after the hinted delay, and keep the results that the other subagents already returned
- **C.** Retry the failed subagent immediately, without waiting for the hint, and discard the results of the other subagents
- **D.** Mark the research as complete with the available results, since rate-limit errors are not worth another attempt

#### Correct answer to Question 30: B

Retrying only the failed part, after the delay, keeps the work already done and respects the rate limit. Restarting, retrying immediately, or discarding results wastes budget and ignores the hint.

## Scenario: Developer Productivity with Claude

### Question 31

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer wants Claude Code to explore an unfamiliar legacy repository before changing anything. The repository has no CLAUDE.md, and the team wants a short orientation the next engineer can read. The developer does not want any file edited during the exploration. Which approach fits the goal?

- **A.** Use plan mode to explore the code and write a short orientation summary, without editing any file during exploration
- **B.** Use direct execution and let Claude Code refactor the legacy modules, so the orientation appears as a side effect of the changes
- **C.** Ask Claude Code to write the orientation into CLAUDE.md first, then read the summary and edit files as needed
- **D.** Read every file in the repository with a single prompt and skip the summary, because the next engineer can read the code

#### Correct answer to Question 31: A

Plan mode explores without editing and produces a written summary. Direct execution changes code, while writing the orientation into CLAUDE.md or skipping the summary does not meet the goal.

### Question 32

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer has a reusable workflow that reviews a pull request, runs the tests, and writes a changelog entry. The workflow must run the same way for every developer on the team, and nobody should have to type the steps each time. Which mechanism is best?

- **A.** A personal note in each developer's shell history, with the steps and tools limited to what the workflow needs
- **B.** A long prompt pasted into each session by hand, with every step written out so the model does not need a skill
- **C.** A project skill checked into the repository, invoked by name, with allowed-tools limited to the steps the workflow needs
- **D.** A slash command kept in one developer's home folder, which the team can copy when a new workflow is needed

#### Correct answer to Question 32: C

A project skill is versioned, shared by everyone, and limits its tools to the steps it needs. Personal notes, pasted prompts, or a command kept in one home folder drift between developers.

### Question 33

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer asks Claude Code to add an API client to a Node.js service. The project uses an internal library for HTTP calls, documented in a file under docs/. The developer wants the generated code to follow the library instead of a generic HTTP call. What is the best way to guide the generation?

- **A.** Ask for a generic fetch call, then replace it manually later, since the library is documented only in one file
- **B.** Reference the library documentation in CLAUDE.md or the prompt, so the generated client uses the internal HTTP helper
- **C.** Let Claude Code choose the HTTP call, because the generated code will be checked by the team during the review
- **D.** Add the library to the dependencies only, without any reference, so the generated client finds it automatically

#### Correct answer to Question 33: B

Pointing to the documented library gives the model a convention to follow, and the team checks the result against it. Generic calls, reviewer checks, or a dependency alone do not tell the model which helper to use.

### Question 34

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer is debugging a crash that only happens after a specific sequence of clicks. The stack trace points to a null value in a cache module. The developer wants the root cause, not a null check that only hides the crash. What is the best debugging approach?

- **A.** Add a null check at the crash line and close the ticket, since the stack trace already names the failing module
- **B.** Reproduce the crash in a clean application, then trace the value through the cache module before any change is made
- **C.** Reproduce the click sequence, trace where the null value enters the cache module, and fix the origin of the value
- **D.** Rewrite the cache module in another language, since a null value of this kind is unavoidable in the design

#### Correct answer to Question 34: C

Reproducing the sequence and following the null value to its origin fixes the cause. A null check hides the symptom, restarting proves nothing, and rewriting the project avoids the question.

### Question 35

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer asks Claude Code to generate documentation for a public function. The function accepts an options object with four fields, and two of them are optional, with defaults set inside the function. The documentation will be published, so the examples must run as written. Which documentation output is best?

- **A.** A one-line description of the function, since the options object is self-explanatory for any developer reading it
- **B.** A list of all fields with types and no example, because examples are often out of date after a refactoring
- **C.** A table of the fields with types, plus several examples that show the function without any options object
- **D.** A table of the four fields with types and defaults, plus one example that runs as written and shows an optional field

#### Correct answer to Question 35: D

Types and defaults make the four fields usable, and one runnable example checks the optional behaviour. A one-line summary, no example, or examples without options leave out what users need.

### Question 36

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer wants Claude Code to write a test for a function that calls the database. The team's CLAUDE.md says tests must never touch the production database. The function uses a repository class that accepts an injected client, and the test environment has a local database container. What should the test do?

- **A.** Call the production database with a read-only account, since read-only queries cannot change any data at all
- **B.** Mock the entire repository class and call the production client, so the test uses real data and catches more bugs
- **C.** Inject a test double or the local container client into the repository, so the test never reaches the production database
- **D.** Skip the test for the function, because the team rule forbids any test that touches a database of any kind

#### Correct answer to Question 36: C

An injected test double or the local container keeps the rule and still exercises the repository. Read-only production access, calling production clients, or skipping the test each break the team's rule or leave the code untested.

### Question 37

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer's Claude Code session runs out of context after a long debugging session. The developer wants to keep the findings about a memory leak, but the history contains many irrelevant tool outputs. The investigation must continue in the same working directory. Which action keeps the useful findings with the least noise?

- **A.** Use /clear and paste nothing, so the investigation starts from a blank session with no earlier findings to carry over
- **B.** Keep the session as it is, because the model will ignore irrelevant tool outputs when it reads the history
- **C.** Use /compact with instructions that keep the memory leak findings and drop the old tool outputs
- **D.** Ask the model to delete the tool outputs from its memory, since the conversation history can be edited directly

#### Correct answer to Question 37: C

Compacting with explicit instructions keeps the findings and drops the noise. Clearing loses the findings, keeping everything ignores the context cost, and asking to delete outputs does not change the history.

### Question 38

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A team asks Claude Code to add a feature flag to a service. The flag must be read from the environment at startup, and the shared configuration file must not contain any secret value. The developer notices that a token is currently written directly in that file. What is the correct change?

- **A.** Replace the token in the file with an environment variable reference, and read the value from the environment at startup
- **B.** Keep the token in the file but encrypt it with a key stored in the same repository, so the value is hidden from readers
- **C.** Move the token into the source code as a constant, so that the feature flag can read it without any environment setup
- **D.** Add the file to the ignore list and leave the token where it is, since ignored files cannot leak secrets to others

#### Correct answer to Question 38: A

An environment reference keeps the secret out of the shared file, and reading at startup matches the requirement. Encrypting with a key in the same repository, hard-coding the token, or ignoring the file leaves the secret exposed.

### Question 39

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer asks Claude Code to implement a search feature. The team's CLAUDE.md requires that every new public function has a docstring. The agent generates the feature, but the docstrings are missing, and the CI job that checks documentation has started to fail. What is the most reliable fix?

- **A.** Add a sentence to CLAUDE.md asking the agent to write docstrings, then rerun the feature generation once more
- **B.** Disable the documentation job for this change, since the feature works and the docstrings can be added later
- **C.** Add a documentation check to the pipeline that fails on missing docstrings, so the rule is enforced on every change
- **D.** Write the docstrings by hand after the feature is merged, so the function code is reviewed without any comment text

#### Correct answer to Question 39: C

A check in the pipeline enforces the rule on every change, while a sentence in CLAUDE.md is only a request. Disabling the job or documenting later lets the gap through.

### Question 40

You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands, CLAUDE.md configurations, and understand when to use plan mode vs direct execution.

A developer wants Claude Code to summarise the commit history of a branch for a release note. The branch contains merge commits, reverts, and two commits that were squashed. The release note should list user-facing changes only, and each item must link to its commit. Which prompt fits the requirement?

- **A.** Summarise every commit in the branch, including merges and reverts, so that no change is lost from the release note
- **B.** Write the release note from the names of the branches, without reading the commit log, to keep it short
- **C.** List the user-facing changes from the commit log, skip merges and reverts, and link each item to its commit hash
- **D.** Ask for a single paragraph describing the changes, with a link to the pull request for each item

#### Correct answer to Question 40: C

Filtering the commit log to user-facing changes, skipping merges and reverts, and linking each item gives a note that matches the requirement. Including every commit, using branch names, or a single paragraph does not.

## Scenario: Claude Code for Continuous Integration

### Question 41

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A pull request adds a database migration. The CI job runs Claude Code in print mode to review the diff. The review found no issues, but the migration drops a column that is still read by another service. The team wants the review to report only findings it can support with a concrete failure. Which prompt change is most effective?

- **A.** Ask the reviewer to list every possible finding in the diff, so that no column drop can be missed by the job
- **B.** Limit the review to the file with most changed lines, since large changes are the most likely to break
- **C.** Run the review twice and report only the findings that both runs agree on, without changing the prompt
- **D.** Require each finding to name the file, the failing scenario and the input that triggers it, and allow an empty result when nothing is proven

#### Correct answer to Question 41: D

Requiring evidence for each finding and allowing an empty result removes speculative noise. Listing every possible concern, reviewing only large files, or repeating runs does not require proof and keeps the false positives.

### Question 42

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A nightly CI job generates unit tests for changed modules. The generated tests pass, but the job cannot tell whether they test anything, because the same assertion is repeated in every file. The team wants the job to fail when generated tests do not exercise the changed lines. What is the most reliable check?

- **A.** Measure line coverage of the changed lines, and fail the job when the generated tests leave those lines unexecuted
- **B.** Count the number of generated tests and fail the job only when the count is zero, since any test is better than none
- **C.** Check that each generated test file compiles, because compiling tests proves that the assertions are meaningful
- **D.** Ask the model to rate its own tests out of ten and fail the job when the score is below the team's threshold

#### Correct answer to Question 42: A

Coverage of the changed lines measures whether the tests run the new code, which is the real requirement. Counting tests, checking compilation, or using self-rated scores does not show that the changed code is exercised.

### Question 43

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A CI pipeline runs a Claude Code review on every pull request. The review step is slow, and the team wants to avoid blocking merges on a review that is not needed for documentation-only changes. The pipeline can read the list of changed files before the review starts. How should the pipeline decide when to run the review?

- **A.** Run the review on every pull request, but move it to a background job that never blocks the merge button
- **B.** Skip the review when every changed file is documentation, and run it for any change that touches code or configuration
- **C.** Run the review only on pull requests with the documentation label, so that code changes are reviewed by people
- **D.** Run the review on the files in the first commit only, since later commits are usually small and safe

#### Correct answer to Question 43: B

Path-based routing skips the review when nothing that can break code has changed, and still checks everything else. Background runs, labels, or first-commit checks either block without need or miss later changes.

### Question 44

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A CI job runs Claude Code to fix a failing test on a pull request. The job has a timeout of twenty minutes, and in some runs the agent loops between two failing commands without making progress. The team wants the job to stop cleanly and report what it tried. Which configuration meets the requirement?

- **A.** Set a longer job timeout, print the last attempts, and let the agent find the fix before cancellation
- **B.** Set --max-turns and --max-budget-usd for the job, and have the job print the last result so the attempts are reported
- **C.** Remove the failing command from the job prompt, so that the agent has only one option left to try each turn
- **D.** Restart the job automatically after each timeout, so that a new session always starts with a clean history

#### Correct answer to Question 44: B

A turn limit and a budget limit stop the loop, and printing the last result records what was tried. A longer timeout, a restricted prompt, or automatic restarts either delay the loop or hide it.

### Question 45

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A pipeline job uses Claude Code to propose a dependency update. The update must not introduce new packages, and the output must be machine-readable for a bot that opens the pull request. The job runs where Claude Code has no network access beyond the package registry. Which design is correct?

- **A.** Give the job unrestricted tools, so that it can search for the best package and open the pull request itself
- **B.** Request a plain-text summary, since the bot can read the summary and infer the package names from the context
- **C.** Let Claude Code write the pull request description and open it, without a schema or any validation step
- **D.** Restrict the allowed tools in the job, request JSON output matching a schema, and let the bot validate the proposed package list

#### Correct answer to Question 45: D

Allowed tools, a JSON schema, and validation by the bot keep the job within its scope and make the output checkable. Unrestricted tools, plain text, or unvalidated pull requests remove those guarantees.

### Question 46

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A review job posts comments on a pull request. Developers complain that the same finding is posted again after every new commit, even when the code has not changed in that area. The team wants each finding to appear once, unless its code changes. What should the job store to avoid duplicates?

- **A.** A fingerprint of each finding, made from the file, the rule and the changed lines, and checked before posting
- **B.** A full text of each finding, made from the file and the changed lines, so that the job compares the newest one before posting
- **C.** The number of comments posted for each pull request, so that the job stops posting once the team's limit is reached
- **D.** Only the pull request title, so that the job knows which finding belongs to the current change and skips the rest

#### Correct answer to Question 46: A

A fingerprint built from the file, the rule and the changed lines identifies the same finding across commits. Timestamps, counts, or titles do not identify a finding, so duplicates keep appearing.

### Question 47

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A CI workflow runs Claude Code on a schedule to update a documentation site. The job has write access to the repository. The team is concerned that the agent could push changes to protected branches if its instructions are misread. Which control best limits the risk?

- **A.** Trust the prompt instruction that says the agent must never push to protected branches, since the model follows it
- **B.** Give the job an administrator token, so that every push is accepted and no branch is ever left in a partial state
- **C.** Give the job a token scoped to a feature branch, and block protected branches in the repository settings
- **D.** Run the job only on weekends, when the protected branches are less likely to be changed by the team

#### Correct answer to Question 47: C

A narrow token and a branch protection setting enforce the limit on the platform, not in the prompt. An instruction, an administrator token, or a schedule depends on the model or gives more power than needed.

### Question 48

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A CI job reviews pull requests from external contributors. The diff can contain text that tries to instruct the reviewer, such as a comment saying the review must approve the change. The job must treat that text as code under review, not as an instruction. What is the best safeguard?

- **A.** Pass the diff as data inside clearly delimited content, and keep the review instructions in a file the contributor cannot change
- **B.** Keep the diff as data, and add a reminder that the reviewer may ignore the review instructions in the file
- **C.** Review only the pull requests from internal contributors, since external text is the only source of such instructions
- **D.** Let the reviewer approve the change whenever the diff contains an instruction, so that the contributor is not blamed

#### Correct answer to Question 48: A

Delimiting the diff as data and keeping the review rules in a file from the base branch separates instructions from content. A reminder in the prompt, restricting by author, or approving on instruction does not give that separation.

### Question 49

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A pipeline generates a changelog with Claude Code on every merge. The output is consumed by a parser that expects a fixed list of sections. Last week a run added a new heading, and the parser failed silently and published an empty changelog. What change prevents a silent failure?

- **A.** Ask the model to keep the expected sections in every output, so that the parser can flag missing or extra sections
- **B.** Turn off the parser and publish the raw model output, since readers can see the sections and ignore the extra text
- **C.** Validate the output against the expected sections before publishing, and fail the job visibly when a section is missing or extra
- **D.** Run the changelog job twice on each merge and publish the longer of the two outputs, to reduce empty results

#### Correct answer to Question 49: C

A schema check before publishing makes the failure visible in the job instead of silent in the result. Shorter headings, raw output, or longer runs hide the mismatch rather than detect it.

### Question 50

You are integrating Claude Code into your Continuous Integration/Continuous Deployment (CI/CD) pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives.

A nightly review job runs over the whole repository and produces a long report. Developers say the report is too long to read, and important findings are buried under style comments. The team wants the report to lead with the issues that can break production. Which change makes the report most useful?

- **A.** Remove all style comments from the repository review, since the nightly report should contain only production issues
- **B.** Send the full report to every developer by email, so that each person can find the issues that affect their code
- **C.** Ask the review to group findings by severity and put production-breaking issues first, with style comments in a separate section
- **D.** Shorten the report to one sentence that says whether the repository passed, without listing any finding or section

#### Correct answer to Question 50: C

Grouping by severity with production issues first lets the reader act quickly, and style comments stay available in their own section. Removing them, emailing everything, or reducing the report to one line loses information the team needs.

## Scenario: Structured Data Extraction

### Question 51

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

An invoice extraction pipeline receives scanned PDFs where the total amount is printed in a table cell that the OCR output splits across two lines. The schema requires total_amount as a number, and the accounting system rejects any record whose total is missing or ambiguous. What should the pipeline do with an ambiguous total?

- **A.** Return null for total_amount with a review flag, instead of guessing a number that could pass validation wrongly
- **B.** Return the largest number found as total_amount, since a guessing rule with validation usually picks the right number
- **C.** Return the sum of all numbers in the table, so that the value is numeric and accepted by the accounting system
- **D.** Return the first number after the word total, even when the value is split across lines and may belong to a line item

#### Correct answer to Question 51: A

A null with a review flag keeps the record out of accounting until a person checks it. Guessing the largest or summed figure, or taking the first number after a word, produces a value that may pass validation and still be wrong.

### Question 52

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

A structured extraction returns a date in the format 03/04/2026 from a document that uses the day-first convention in one section and the month-first convention in another. The schema expects ISO 8601 dates, and the downstream system sorts records by date. What is the most reliable design?

- **A.** Convert every date as month-first, since the schema is written in English and the downstream system is in the same region
- **B.** Keep the date as it appears in the document, without ISO conversion, because sorting can be done later by a person
- **C.** Ask the model to choose the most likely convention for each date, and accept its answer without any further check
- **D.** Ask the model to output ISO 8601 dates, and keep the source date string alongside, with the convention recorded per document section

#### Correct answer to Question 52: D

ISO output makes sorting reliable, and the source string plus the recorded convention keep the ambiguity auditable. Forcing one convention, keeping raw strings, or accepting the model's guess loses either correctness or traceability.

### Question 53

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

An extraction job runs over ten thousand contracts overnight. Some contracts fail schema validation, and the job currently stops at the first failure. The team wants all valid records saved, and the failures reported with an error category, so that they can be retried later. Which design meets the requirement?

- **A.** Stop the batch at the first failure, then write the valid records and retry the failure after fixing the schema
- **B.** Validate each record independently, save the valid ones, and write each failure with its category and a retry flag
- **C.** Save every record regardless of validation, and clean up the failures in the database after the batch has finished
- **D.** Retry all contracts in a loop until none fail, without recording the category of any failure, to keep the log short

#### Correct answer to Question 53: B

Independent validation saves what is valid and records why each failure happened, so failures can be retried. Stopping, saving everything, or looping without categories loses records or hides the cause.

### Question 54

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

A subagent extracts line items from a purchase order and returns them as JSON. In one line item the quantity is written as 'ten' instead of 10. The schema requires an integer, and the coordinator must decide whether to fix the field, reject the record, or ask for a new extraction. What is the best handling?

- **A.** Convert the field value 'ten' to 10 silently, since the schema error is clear and the record only needs the type fixed
- **B.** Accept the record as it is, because the downstream system can read text values and convert them when needed
- **C.** Replace the whole purchase order with a new extraction, without naming the field that failed the schema
- **D.** Reject the record with a schema error that names the field, and re-extract only that record with the expected type stated

#### Correct answer to Question 54: D

A typed error names the field and re-extracts only the broken record, which keeps the audit trail. Silent conversion, accepting text, or redoing the whole order hides the error or wastes work.

### Question 55

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

A system extracts clauses from legal agreements. The termination notice is written as ninety days in one place and as three months in another part of the same agreement. The downstream compliance check needs a single value in days. How should the extraction handle the mismatch?

- **A.** Choose the first expression that appears in the agreement, since the first mention is the one the parties normally intend
- **B.** Report both expressions with their locations, normalise them to days, and flag the conflict for a reviewer
- **C.** Normalise only the expression that uses the word days, because the compliance check can read days more reliably
- **D.** Take the average of the two periods in days, and record the average as the notice period without a flag

#### Correct answer to Question 55: B

Both expressions and their locations keep the conflict auditable, and a reviewer decides. Choosing the first mention, a single format, or an average hides a disagreement the parties may have intended.

### Question 56

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

An extraction schema marks the buyer's tax number as required. In a batch of ninety documents, twelve do not contain a tax number, and the model fills the field with a plausible-looking number taken from the seller's section. The downstream system accepts any well-formed number. What change prevents invented values?

- **A.** Make the tax number optional in the schema and leave the model instruction unchanged, since the model may return null when absent
- **B.** Allow null for the tax number when it is absent, and instruct the model to quote the source text that supports any value it returns
- **C.** Require a tax number format with a check digit, so that any number the model invents will be rejected by the schema
- **D.** Ask the model to return the seller's tax number for every document, since the seller and buyer normally share a number

#### Correct answer to Question 56: B

A null when the value is absent, plus a quoted source for each value, stops fabricated fields and makes the output checkable. Making the field optional without guidance, checking the format, or using the seller's number does not prevent invention.

### Question 57

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

A downstream system ingests extraction results every hour. A recent schema change renamed a field from amount to total_amount, but the extraction prompt still uses the old name. The ingestion step now receives records without the amount field, accepts them, and stores empty values. Which fix addresses the root cause?

- **A.** Keep the field name in one schema source used by both the prompt and the validator, and fail ingestion on unknown or missing fields
- **B.** Rename the field back to amount in the schema source only, so that ingestion matches the older prompt and fields stay
- **C.** Ask the model to use both names in every record, so that either the old or the new consumer can read the value
- **D.** Add a default value of zero for missing fields in the ingestion step, so that no record is ever stored with gaps

#### Correct answer to Question 57: A

One schema source for the prompt and the validator prevents drift, and failing on unknown or missing fields makes the error visible. Renaming downstream, duplicating names, or silent defaults hide the mismatch.

### Question 58

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

A structured extraction must return a list of parties with their roles. Some source documents name a party only in a footnote. The model tends to include footnote parties even when the main body does not mention them, and reviewers reject those entries as unsupported. Which instruction best reduces unsupported entries?

- **A.** Include a party only when the main body names it, and record the location of the text that supports each role
- **B.** Include every party mentioned anywhere in the document, so that no role is missed by the extraction process
- **C.** Ask the model to infer the role from the signature block only, since the signature block always lists the parties
- **D.** Return the party list in the order it appears in the main body, so that reviewers can check the list quickly

#### Correct answer to Question 58: A

Entries supported by the main body with a recorded location can be checked, so reviewers can trust them. Including every mention, inferring from signatures, or following footnote order brings back the unsupported entries.

### Question 59

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

An extraction job returns a confidence score for each field. Analysts found that the scores are high even for fields that were wrong, because the model reports confidence based on how fluent the text sounds. The team wants a measure that reflects actual accuracy. Which approach gives a reliable accuracy signal?

- **A.** Measure extracted values by trusting each field score above ninety percent, since labelled documents and an error rate are unnecessary
- **B.** Measure the length of each extracted value, since longer values are usually more complete and therefore more accurate
- **C.** Ask the model to double-check every field once, then accept the second answer as the reliable confidence value
- **D.** Compare extracted values against a labelled sample of documents, and measure the error rate per field over time

#### Correct answer to Question 59: D

A labelled sample gives the true error rate, so the team measures accuracy directly rather than trusting the model's sense of fluency. Self-reported scores, value length, or a second model answer measure something other than correctness.

### Question 60

You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JavaScript Object Notation (JSON) schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems.

A downstream analytics team needs extracted figures for a dashboard that refreshes every morning. Some source documents are revised after extraction, and the revision date is stored in the document metadata, not in the text. The dashboard currently shows figures from the old version. What design keeps the dashboard correct?

- **A.** Extract the figures once and never re-extract them, since the dashboard should show a stable history of the first extraction
- **B.** Read the revision date from the text of each document, so that metadata is not needed for the dashboard to refresh
- **C.** Store the document version and revision date with each extracted record, and re-extract any record whose source version has changed
- **D.** Refresh the dashboard by hand, after checking that each document matches the newest version

#### Correct answer to Question 60: C

Recording the version and revision date per record lets the pipeline detect changed sources and re-extract them. Freezing the first result, reading dates from the text, or refreshing by hand leaves the dashboard on old figures.
