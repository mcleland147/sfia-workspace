# Review Pack — complément de preuves PostgreSQL, arrêt confidentialité

Cycle 12, même cycle. Observabilité / RUN readiness. Profil Standard. Lecture seule.

Date : 15/12/2026, 08:25 Europe/Paris.

Verdict :

STRUCTURED EVIDENCE DELIVERY PARTIAL — EXPLICIT GAPS IDENTIFIED.

Le fichier JSON élémentaire n'a pas été publié.

## Git

Worktree projet inchangé : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`.
Distant : `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`, un commit documentaire devant le worktree. Non tiré.
Main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
Aucun commit projet. Aucun push projet.

## Arrêt

`gh repo view mcleland147/sfia-workspace` répond `isPrivate: false`, visibilité `PUBLIC`.

Le complément autorisait deux fichiers sur `sfia/review-handoff` seulement si la confidentialité était garantie, et demandait l'arrêt si le dépôt n'est pas privé. Les observations élémentaires, même pseudonymisées, ne sont pas publiées sur un dépôt public.

Aucune requête d'export n'a été écrite dans Git. Le serveur DEV n'a pas été redémarré.

## Ce qui reste vrai sans nouvel export

Les partitions déjà publiées dans le handoff `1b3b58fd` se réconcilient.

RECETTE période A, 558 observations : 521 `nora.generate_reply`, 31 `public_web.isolated_search`, 5 `audio.composer_dictation`, 1 `embeddings.derived_query`.
RECETTE période B, 737 : 732 réponses et 5 dictées.
DEV : 305 réponses en A, 162 réponses et 3 dictées en B.

Le schéma 032 n'a pas de rôle comptable. Le contrôle des compagnons HTTP non additifs sur RECETTE n'est pas refait ici, faute de publication de lignes.

## B2, lecture du code seulement

`allocation.proposal` est écrit seulement si `reply.qualification.proposedCognitiveModel` est non nul, dans `run-nora-cognitive-turn.ts`. L'échec d'écriture est avalé. `mergeInvestigationFromReply` efface la proposition quand une qualification réelle ne la répète pas, et la conserve si la qualification est indisponible. `allocation.refusal` n'est écrit que pour `RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION`.

Le décompte de phases déjà fait sur DEV pour ce pilote, depuis le 1er décembre, contenait 6 `allocation.admission` et aucune phase `allocation.proposal` ni `allocation.refusal`. L'absence de l'événement ne prouve pas qu'aucune proposition n'a été formulée : le producteur ne persiste pas une proposition vide, et un échec d'écriture ne laisse pas de ligne.

162 observations de réponse ne sont pas 162 générations. Ce dénombrement distinct n'est pas republié dans ce complément.

## Instruction

Avant de répondre à Morris, lire ce handoff. Ne pas traiter le handoff `1b3b58fd` comme s'il contenait les observations élémentaires. Ne pas demander la publication de ces lignes tant que le dépôt est public, sauf décision explicite de Morris qui lève cet arrêt. Aucun GO de construction. B2 reste ouvert.
