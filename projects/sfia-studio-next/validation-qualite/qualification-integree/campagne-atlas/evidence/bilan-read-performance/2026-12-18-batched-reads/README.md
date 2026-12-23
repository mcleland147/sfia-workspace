# Preuves — lectures groupées — 18/12/2026

Même jeu synthétique que `2026-12-18-completion`, sur `sfia_next_e2e`, GitHub scripté.

```bash
cd projects/sfia-studio-next/web
env -u DATABASE_URL ./node_modules/.bin/vitest run tests/integration/bilan-read-scale.pg.test.ts
```

Le test écrit ce dossier. Il ne touche pas RECETTE.
