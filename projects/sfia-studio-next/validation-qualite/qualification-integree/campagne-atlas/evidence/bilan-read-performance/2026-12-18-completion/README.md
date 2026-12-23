# Preuves — lectures de bilans — 18/12/2026

Jeu synthétique sur `sfia_next_e2e`. GitHub est le fournisseur scripté de Vitest, pas GitHub réel.

Reproduction :

```bash
cd projects/sfia-studio-next/web
env -u DATABASE_URL ./node_modules/.bin/vitest run tests/integration/bilan-read-scale.pg.test.ts
```

Le script de qualification est le test `tests/integration/bilan-read-scale.pg.test.ts`. Il réécrit le DSN vers la base e2e isolée et supprime les projets `Bilan scale`.

Les médianes cognitives vont de 23 ms (0 bilan) à 1 351 ms (150 bilans) dans cet environnement. Ce n'est pas une mesure GitHub réelle.
