# Manifeste E4-CONFIG DEV — non secret

Date : 30/12/2026.
Lane : DEV.
Aucune valeur secrète.

| Champ | Valeur |
| --- | --- |
| Organisation propriétaire | Sfia-Studio |
| Nom / slug | sfia-studio-dev |
| App ID | 6460584 |
| Client ID | Iv23liXYkvr68U7B2mo9 |
| Visibilité | publique |
| Homepage | https://github.com/Sfia-Studio |
| Callback OAuth | http://127.0.0.1:3100/api/integrations/github/callback |
| Setup URL | non renseignée — besoin éventuel : `http://127.0.0.1:3100/api/integrations/github/setup` |
| Webhook | désactivé |
| OAuth during installation | désactivé |
| Installation réalisée | non |

Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule.

Prérequis opérateur restants :
- renseigner `GITHUB_APP_CLIENT_SECRET` de la nouvelle App ;
- fournir le chemin local de la clé privée de `sfia-studio-dev` dans `GITHUB_APP_PRIVATE_KEY_PATH` ;
- ne pas réutiliser la clé de l'App historique `5670639`.

Repli : conserver l'ancienne configuration DEV hors Git jusqu'à qualification REAL. RECETTE inchangée.
