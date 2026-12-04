# CV Analyzer

Dépose ton CV, reçois une note sur 100 et des conseils concrets, générés par Claude.

> L'ancienne version (job_finder avec scraping Kedro) reste disponible dans l'historique git, au commit `2f163b7`.

## Lancer en local

```bash
uv sync
export ANTHROPIC_API_KEY=...   # clé API Anthropic
uv run uvicorn cv_analyzer.main:app --reload
```

Puis ouvre http://localhost:8000.

## Tests

```bash
uv run pytest
uv run ruff check . && uv run ruff format --check .
```

## Architecture (hexagonale)

```
src/cv_analyzer/
  domain/            # cœur métier, sans aucune dépendance externe
    models.py        # Analysis, Advice, erreurs
    ports.py         # TextExtractor, CVAnalyzer (interfaces)
    service.py       # cas d'usage : analyser un CV
  adapters/          # implémentations techniques des ports
    extraction.py    # PDF / DOCX / TXT → texte
    claude.py        # analyse par Claude (sortie JSON structurée)
    api.py           # API FastAPI + front statique
    static/          # front (une page)
  main.py            # assemble les adaptateurs et le domaine
```

Le domaine ne connaît ni FastAPI, ni Anthropic, ni les formats de fichier. Pour changer de LLM ou ajouter du stockage, on écrit un nouvel adaptateur sans toucher au domaine.
