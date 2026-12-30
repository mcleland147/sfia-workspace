# Manifeste E4-CONFIG RECETTE — non secret

Date : 30/12/2026.
Lane : RECETTE.
Aucune valeur secrète.

| Champ | Valeur | Qualification |
| --- | --- | --- |
| Organisation propriétaire | Sfia-Studio | JWT `/app` observé |
| Nom / slug | sfia-studio-recette | JWT `/app` observé |
| App ID | 6462862 | local + JWT `/app` |
| Client ID | Iv23liMjI5irMXcYXuot | local + JWT `client_id` |
| Callback OAuth D9 | http://127.0.0.1:3200/api/integrations/github/callback | local |
| Setup URL | http://127.0.0.1:3200/api/integrations/github/setup | route Studio vérifiée |
| Redirect on update | activé | déclaré Morris / ChatGPT, NON OBSERVÉ directement ici |
| OAuth during installation | désactivé | déclaré, NON OBSERVÉ ici |
| Webhook | désactivé | déclaré, NON OBSERVÉ ici |
| App installable par d'autres comptes | déclaré | NON OBSERVÉ ici |
| Client Secret | présent en local | valeur non lue |
| Clé privée | présente, lisible, PEM valide, mode `0600`, propriétaire `morris` | contenu non lu ; distincte de DEV et de l'ancienne App |
| Fichier consommé | `/Users/morris/.config/sfia-studio-next/recette/.env.local` | observé via start script |

Permissions déclarées conformes au périmètre E4. Extension : aucune.

Variables historiques absentes de la configuration active : `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER`, `GITHUB_APP_ALLOWED_REPO`.

Repli : `/Users/morris/.config/sfia-studio-next/recette/.env.local.historical-github-app-5677465`, hors Git, mode `0600`. Ancienne App `5677465` non supprimée.
