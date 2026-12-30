# Exemple de configuration DEV E4 — sans secret

Ne pas committer `.env.local`. Renseigner les secrets uniquement en local.

```
STUDIO_LANE=DEV
BETTER_AUTH_URL=http://127.0.0.1:3100
GITHUB_APP_ID=6460584
GITHUB_APP_CLIENT_ID=Iv23liXYkvr68U7B2mo9
GITHUB_APP_CLIENT_SECRET=
GITHUB_APP_CALLBACK_URL=http://127.0.0.1:3100/api/integrations/github/callback
GITHUB_APP_PRIVATE_KEY_PATH=
STUDIO_GITHUB_PROVIDER=real
STUDIO_GITHUB_USER_OAUTH=real
```

`GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` ne sont plus requis sur le chemin nominal.

RECETTE n'est pas basculée : conserver App ID `5677465` et callback `:3200`.
