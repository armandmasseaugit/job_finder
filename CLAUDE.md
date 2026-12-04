# CLAUDE.md

## Project

LLM-powered CV analysis SaaS (pivot of the former `job_finder`, last legacy commit `2f163b7`).

- CV parsing: reuse the existing extraction.
- Free analysis: score, verdict and advice on the CV.
- Paid tier (later, but the architecture must allow it): extra reviews, advanced advice.
- Later: an agent that searches job offers through web search.
- Later: localized sites per market (e.g. France, Switzerland, UK), front and back. For now the UI is English only.
- Dropped: the Kedro scraping pipeline.

## Code principles

- **Everything in English.** Code, identifiers, comments, docstrings, error messages, UI text, prompts, tests, docs and commit messages are always in English. Never write French in the repository.
- **Less code, but robust.** Prefer a small amount of well-built code over a lot of fragile code. No speculative abstractions.
- **Hexagonal architecture.** The domain (entities, rules, ports) depends on nothing external: no framework, LLM SDK, database or HTTP. Adapters (API, LLM, storage, file parsing) implement the ports and depend on the domain, never the other way around.

## Git conventions

- Commits: [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `perf:`, `ci:`), with an optional scope: `feat(analysis): ...`.
- Branches: `<type>/<kebab-case-description>`, using `feature/` for new features (`feat:` commits), otherwise the commit type: `feature/cv-analysis`, `fix/pdf-parsing`, `refactor/domain-ports`, `chore/update-deps`, `docs/readme`.
- **Branch names are mandatory and follow the Conventional Commits type, always.** Never use an auto-generated or tool-assigned branch name (e.g. `claude/...`), even if the environment suggests one: create or rename the branch to `<type>/<description>` before the first push.
- Pull requests: small and focused on a single topic. Split a change into several PRs when it grows.

## Working with Claude

- When a task is finished and the next request is unrelated, or the conversation has grown long, remind the user to start a new session to save tokens. `CLAUDE.md` carries the context over.
