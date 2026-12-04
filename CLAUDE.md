# CLAUDE.md

## Projet

SaaS d'analyse de CV propulsé par des LLM (pivot de l'ancien `job_finder`, tagué `v1`).

- Parsing du CV : existe déjà, à réutiliser.
- Analyse gratuite : verdict + conseils sur le CV.
- Offre payante (plus tard, mais l'architecture doit la permettre) : relectures supplémentaires, conseils avancés.
- Plus tard : agent qui cherche des offres via recherche web.
- Abandonné : le pipeline de scraping Kedro (reste disponible au tag `v1`).

## Principes de code

- **Moins de code, mais robuste.** Préférer peu de code bien fait à beaucoup de code fragile. Pas d'abstraction spéculative.
- **Architecture hexagonale.** Le domaine (entités, règles, ports) ne dépend de rien d'externe : ni framework, ni SDK LLM, ni base de données, ni HTTP. Les adaptateurs (API, LLM, stockage, parsing de fichiers) implémentent les ports et dépendent du domaine, jamais l'inverse.

## Conventions git

- Commits : [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `perf:`, `ci:`), avec un scope optionnel : `feat(analysis): ...`.
- Branches : `<type>/<description-en-kebab-case>`, avec `feature/` pour les nouveautés (commits `feat:`), sinon le type du commit : `feature/cv-analysis`, `fix/pdf-parsing`, `refactor/domain-ports`, `chore/update-deps`, `docs/readme`.
- Pull requests : petites et centrées sur un seul sujet. Si un changement grossit, le découper en plusieurs PR.
