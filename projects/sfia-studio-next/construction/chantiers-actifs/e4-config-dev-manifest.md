# Manifeste E4-CONFIG DEV — non secret

Date : 30/12/2026.
Lane : DEV.
Aucune valeur secrète.

| Champ | Valeur | Qualification |
| --- | --- | --- |
| Organisation propriétaire | Sfia-Studio | JWT `/app` observé |
| Nom / slug | sfia-studio-dev | JWT `/app` observé |
| App ID | 6460584 | local + JWT `/app` |
| Client ID | Iv23liXYkvr68U7B2mo9 | local + démarrage OAuth DEV |
| Visibilité | publique | déclarée Morris ; champ `public` JWT NON OBSERVÉ |
| Homepage | https://github.com/Sfia-Studio | déclarée |
| Callback OAuth D9 | http://127.0.0.1:3100/api/integrations/github/callback | local + redirect OAuth |
| Setup URL | http://127.0.0.1:3100/api/integrations/github/setup | déclarée Morris ; route Studio vérifiée |
| Redirect on update | activé | déclaré par Morris ; comportement de retour validé en recette humaine |
| Webhook | désactivé | déclaré, NON OBSERVÉ sur GitHub.com |
| OAuth during installation | configuration existante conservée | déclaré antérieurement désactivé, NON OBSERVÉ dans ce cycle |
| Installation Morris | réalisée | recette humaine déclarée ; installation `199302770` observée en base DEV |
| Installation second compte | déclarée | recette humaine ; persistance locale NON OBSERVÉE |
| Client Secret | présent en local | valeur non lue dans ce manifeste |
| Clé privée | présente, lisible, PEM valide, mode `0600`, propriétaire `morris` | contenu non lu dans ce manifeste |

Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule. Extension : aucune.

Aucune dépendance nominale à `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` ou `GITHUB_APP_ALLOWED_REPO`. Ces variables restent absentes de `.env.local` DEV. `installationPinned=false`.

Repli : `.env.local.historical-github-app` et dump `.tmp-sfia-review/sfia_next_dev-before-037.dump`, hors Git. RECETTE basculée ensuite vers `sfia-studio-recette` ; voir `e4-config-recette-manifest.md`.
