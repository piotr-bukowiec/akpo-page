## Working style
- Work autonomously inside this project. Reading/searching files, editing code,
  running bun scripts, builds, linters, the dev server, Docker, curl against
  localhost and web lookups do not need my confirmation – just do them.
- If a browser tool (e.g. Playwright MCP) is available, use it freely to check
  pages, layouts and console errors.
- Ask me only for: new dependencies outside the approved list, deleting files
  I didn't ask to delete, or decisions that change the agreed UX/design.

## Git
- Never commit, push, reset, rebase, checkout or restore. I do all git
  operations myself.
- At the end of a task, suggest the exact git commands (add/commit message/
  push) for me to copy and run.

## Secrets
- Never read or print `.env` files. Use `.env.example` for variable names.

## Dependencies
- Before writing custom logic, check whether shadcn/ui, a shadcn-compatible registry or a
  well-maintained library already solves it, and prefer that (less custom code to maintain).
- Pre-approved, add without asking: yet-another-react-lightbox, motion, usehooks-ts, official
  embla-carousel plugins, libphonenumber-js.
- Any other new dependency: propose it with a one-line justification and wait for my approval
  before installing it.

