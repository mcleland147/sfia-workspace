# Exemple de configuration RECETTE E4 — sans secret

Ne pas committer `.env.local`. Renseigner les secrets uniquement en local.
Fichier consommé : `/Users/morris/.config/sfia-studio-next/recette/.env.local`.

```
STUDIO_LANE=RECETTE
STUDIO_PORT=3200
BETTER_AUTH_URL=http://127.0.0.1:3200
GITHUB_APP_ID=6462862
GITHUB_APP_CLIENT_ID=Iv23liMjI5irMXcYXuot
GITHUB_APP_CLIENT_SECRET=
GITHUB_APP_CALLBACK_URL=http://127.0.0.1:3200/api/integrations/github/callback
GITHUB_APP_PRIVATE_KEY_PATH=
STUDIO_GITHUB_PROVIDER=real
STUDIO_GITHUB_USER_OAUTH=real
STUDIO_DEV_TEST_LOGIN=0
STUDIO_DEV_AUTO_SESSION=0
```

Setup URL RECETTE : `http://127.0.0.1:3200/api/integrations/github/setup`.

`GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` ne sont plus requis sur le chemin nominal.

D1 (`GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`) reste distinct de D9.
