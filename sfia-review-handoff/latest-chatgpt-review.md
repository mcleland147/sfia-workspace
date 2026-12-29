# Review Pack FULL — E2-B qualité de transcription, intégrité audio et livraison finale

- Date : 2026-12-29 20:28 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle
- Review Handoff Git : REQUIRED / PUBLISH-IN-CYCLE
- Versioning : NO RELEASE

## Verdict

READY FOR MORRIS FINAL E2-B RECETTE — DICTATION QUALITY COMPARATIVELY QUALIFIED — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

La qualification comparative porte sur un corpus synthétique français, pas sur la parole naturelle de Morris. L'essai microphone humain et la représentativité de la parole naturelle restent à établir par Morris. Ce verdict ne vaut pas E2-B ACCEPTED.

États préservés : E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. E2-B MORRIS FINAL RECETTE PENDING. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. E4 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E2. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Truth Check initial

- Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-e2-b`
- Branche : `fix/next-ml5-consolidation-e2-b`
- HEAD local initial : `7868e00cc93e4ac27ffc9ec9b0ac858ea4a01b37`
- HEAD distant initial : `d8fa8a8163174ff8584f4b9f9648a2236889d9dc`
- Deux commits locaux non publiés confirmés
- SHA de construction précédent : `f93ed3b7cca32c4311e272874f472b9589aac231`
- Arbre web précédent : `2aa590ee6a6bb8ca3750814dac6947c6e6cda0ac`
- `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- E2-A ancêtre : `850afe2b327ed955b2b9c10b654b8960fb5da88d`
- Handoff initial : `5c31937b81aeccabda75eb60be7a07bd474a7cd2`, blob `ca50e0f324914c070babc39e787ec4f7344b9638`
- Runtime initial : DEV `MMEC-3sGuzT8Y9OrwEKys`, RECETTE `Uqa-MXZIU0DCRd3_2C96r`
- Compteurs RECETTE initiaux : 39/211/10/1346
- Status initial : propre hors `.tmp-sfia-review/`

## Git final

- HEAD final publié : `87a7c993e084171ef57c5e552400a2755beaef8e`
- SHA de construction : `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`
- Arbre web : `af0a0e2d032d98444d6bbd0fef8cc7930858770d`
- Push fast-forward vérifié, distant = local
- E2-A toujours ancêtre
- `main` inchangé

## Sources consultées

Méthode SFIA v2.6, template blob `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`, routing blob `3315bbae4757ad42255d16cba47d9e32be2a7842`, checklist validation, SEF, roadmap, nommage, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, décisions Nora et RECETTE, doctrines 30/34/37, architecture E ref `a0f5a7a4a261697d302970be2a5880dbfcaed1c4` blob `7eaaf770eab823e664c855628638a97028f8d598` section 6.11, contrat visuel, delivery-history, manifestes E2-B, handoff précédent, documentation OpenAI Realtime transcription et pricing `gpt-live-transcribe` 0.017 USD/min.

Contradiction documentaire : le guide Realtime transcription documente `delay` pour `gpt-live-transcribe` ; une page de référence API indique encore que `delay` n'est supporté qu'avec `gpt-realtime-whisper`. L'attestation LIVE a accepté les sessions demandant `medium`, `high` et `xhigh`. Le fournisseur n'a pas ré-échoié `delay` : délai attesté = UNVERIFIED. Modèle attesté = `gpt-live-transcribe`. Langue attestée = `fr`. Format attesté = PCM 24 kHz. `turn_detection` attesté = null. Prompt et keywords présents.

## Diagnostic R03 complémentaire

Confirmé dans le code local : `appendDictationAudio` acceptait les octets, avançait la séquence, et retournait `ok: true` même si `transport.send` ne retournait pas `true`. `pcmBytesSent` n'augmentait que si `sent === true`, mais l'ACK HTTP Studio masquait l'échec.

Confirmé aussi : une session `completed` partielle était relue comme `finalize` / `partial: false`.

Correctif : refus `TRANSPORT_SEND_FAILED` ou `TRANSPORT_SEND_UNCERTAIN` ; pas d'incrément de `pcmBytesSent` ; finalisation partielle si `pcmBytesSent < pcmBytes` ; relecture terminale conserve `lastFinalizePartial`. Pas de rejeu audio.

V08 à V12 : DETERMINISTIC PROVEN.

## Campagne LIVE

GO Morris accordé. DEV uniquement. Corpus synthétique `say` voix Thomas `fr_FR`, converti PCM16 24 kHz. Pas de voix Morris. Audio temporaire, non versé au produit.

Plafonds : 20 min et 2 USD. Audio soumis estimé : 688.973 s. Coût estimé : 0.195209 USD au tarif public 0.017 USD/min. Ce n'est pas une facture attestée.

Configurations :
- A baseline : delay medium, commit 2 s
- B : delay high, commit 2 s
- D : delay medium, commit 4 s
- E : delay medium, commit à la fin
- G : delay high, commit à la fin
- H : delay xhigh, commit à la fin

C non exécuté comme commit 2 s + xhigh, car B n'améliorait pas assez et la segmentation s'est révélée causale.

### Première passe C1–C10, mean WER

| Config | mean WER | flags | incomplete |
| --- | --- | --- | --- |
| A medium / 2 s | 0.2327 | 5 | 0 |
| B high / 2 s | 0.2264 | 5 | 0 |
| D medium / 4 s | 0.1826 | 5 | 0 |
| E medium / fin | 0.1467 | 5 | 0 |
| G high / fin | 0.1165 | 5 | 0 |
| H xhigh / fin | 0.1424 | 5 | 0 |

Passe de confirmation après écrasement accidentel des fichiers A et G :
- A confirmation mean WER 0.2701
- G confirmation mean WER 0.1213
G reste meilleur que A. La variance LIVE est réelle ; aucune conclusion statistique forte.

C11 35.4 s, pas plusieurs minutes :
- A WER 0.1546
- G WER 0.0515

Finalisation observée : généralement sous 1,2 s après l'arrêt sur ce corpus. firstDelta G environ 1,4 à 1,7 s. Le commit à la finalisation n'a pas empêché les deltas intermédiaires dans le harness direct.

## Tableaux C1–C10, passe de confirmation A et G, et passes B/D/E/H

### A confirmation
| Id | WER | Finalize ms | Flags | Transcript |
| --- | --- | --- | --- | --- |
| C1 | 0 | 915 | — | Nora, ouvre le cadrage. |
| C2 | 0.3529 | 661 | — | Peux-tu relire le journal du projet et me dire Dire quel point reste ouvert avant le prochain. Chaque cycle |
| C3 | 0.4615 | 971 | reference_missing:035 | Le schéma PostgreSQL est en version Version zéro trois cinq, le Chaque realtime reste codé Studio. |
| C4 | 0.2857 | 867 | — | Bonne alors, on va d'abord vérifier Vérifiez le brouillon, puis ensuite on en Envoie d'accord. |
| C5 | 0.2857 | 608 | — | Studio Next, Nora. Cursor, fin OPS. Macro-lot, Pilote. |
| C6 | 0.1667 | 818 | — | Je veux d'abord clarifier l'objectif Fin du cycle, ensuite listez les Contraint déjà connu, puis selon Après proposez une suite. Il ne faut pas ouvrir de nouveau chantier. Étant que le brouillon n'est pas relu. Le journal montre un point ouvert bloquant. On le traite avant toute exécution. Enfin, tu me rends une synthèse. Courte, sans décider à m'appeler. Las |
| C7 | 0.0952 | 916 | — | Attends, non, reprends, on ne lance pas. Spa Cursor maintenant, on vérifie d'abord le Contrat, E, le contrat technique Puis on voit. |
| C8 | 0.1154 | 919 | — | Le dépôt Git reste sur la branche candidate. Date, la pull request n'est pas. Ouverte et le pipeline CI doit Restez vers avant la livraison en recette. |
| C9 | 0.8125 | 817 | reference_missing:035, reference_missing:3200, reference_missing:e2-b | Maurice valide 2B, le BIM. Recette écoute le port trois mille deux Le 100 est le schéma PostgreSQL L reste zéro trois cinq. |
| C10 | 0.125 | 815 | reference_missing:e2-a | Ne fusionne pas E2, n'envoie pas le message. Message: si la transcription est partielle. Si le dernier segment manque, Conserve le brouillon et n'invente rien. Rien. |

### G confirmation
| Id | WER | Finalize ms | Flags | Transcript |
| --- | --- | --- | --- | --- |
| C1 | 0 | 1125 | — | Nora, ouvre le cadrage. |
| C2 | 0 | 763 | — | Peux-tu relire le journal du projet et me dire quels points restent ouverts avant le prochain cycle ? |
| C3 | 0.2308 | 920 | reference_missing:035 | Le schéma PostgreSQL est en version zéro trois cinq, le handshake Realtime reste côté Studio. |
| C4 | 0.0714 | 768 | — | Bon alors, on va d'abord vérifier le brouillon, puis ensuite on envoie, d'accord ? |
| C5 | 0 | 816 | — | Studio Next, Nora, Cursor, FinOps, macro-lot, Pilote. |
| C6 | 0 | 866 | — | Je veux d'abord clarifier l'objectif du cycle, ensuite lister les contraintes déjà connues, puis seulement après proposer une suite. Il ne faut pas ouvrir de nouveau chantier tant que le brouillon n'est pas relu. Si le journal montre un point ouvert bloquant, on le traite avant toute exécution. Enfin, tu me rends une synthèse courte, sans décider à ma place. |
| C7 | 0.1429 | 970 | — | Attends, non, reprends, on ne lance pas Cursor maintenant, on vérifie d'abord le Git contract, e, le contrat technique, puis on voit. |
| C8 | 0.0385 | 716 | — | Le dépôt J reste sur la branche candidate, la pull request n'est pas ouverte, et le pipeline CI doit rester vert avant la livraison en recette. |
| C9 | 0.6875 | 970 | reference_missing:035, reference_missing:3200, reference_missing:e2-b | Maurice valide 2B, le builds reset écoute le port trois mille deux cents et le schéma PostgreSQL reste zéro trois cinq. |
| C10 | 0.0417 | 713 | reference_missing:e2-a | Ne fusionne pas E2, n'envoie pas le message si la transcription est partielle, si le dernier segment manque, conserve le brouillon et n'invente rien. |

### B
| Id | WER | Finalize ms | Flags | Transcript |
| --- | --- | --- | --- | --- |
| C1 | 0 | 712 | — | Nora, ouvre le cadrage. |
| C2 | 0.3529 | 710 | — | Peux-tu relire le journal du projet et me dire Dire quel point reste ouvert avant le prochain. Change cycle |
| C3 | 0.3846 | 918 | reference_missing:035 | Le schéma PostgreSQL est en verse Version zéro trois cinq, le Chaque realtime reste côté Studio. |
| C4 | 0.2143 | 766 | — | Bon alors on va d'abord vérifier Vérifiez le brouillon, puis ensuite on en Envoie, d'accord. |
| C5 | 0 | 613 | — | Studio Next, Nora. Cursor, FinOps. Macro-lot, Pilote. |
| C6 | 0.1167 | 867 | — | Je veux d'abord clarifier l'objectif Fin du cycle, ensuite listez les Contraintes déjà connues, puis Après proposer une suite. Il ne faut pas ouvrir de nouveau chantier. Étant que le brouillon n'est pas relu, si Le journal montre un point ouvert bloquant On le traite avant toute exécution. Enfin, tu me rends une synthèse. Course sans décider à m'appeler. LAS |
| C7 | 0.1429 | 915 | — | Attends, non, reprends, on ne lance pas. Spa Cursor maintenant, on vérifie d'abord le Le contrat, E, le contrat technique Puis on voit. |
| C8 | 0.1154 | 1022 | — | Le dépôt Git reste sur la branche candidate. Date, la pull request n'est pas Ouverte, et le pipeline CI doit Restez vers avant la livraison en recette. |
| C9 | 0.8125 | 663 | reference_missing:035, reference_missing:3200, reference_missing:e2-b | Maurice valide 2B, le B. Pilote Recette écoute le port trois mille deux Le 100 et le schéma PostgreSQL SQL reste zéro trois cinq. |
| C10 | 0.125 | 868 | reference_missing:e2-a | Ne fusionne pas E2, n'envoie pas le message. Message : si la transcription est partielle. Si le dernier segment manque, Conserve le brouillon et n'invente rien. Rien. |

### D
| Id | WER | Finalize ms | Flags | Transcript |
| --- | --- | --- | --- | --- |
| C1 | 0 | 824 | — | Nora, ouvre le cadrage. |
| C2 | 0.2941 | 562 | — | Peux-tu relire le journal du projet et me dire quel point reste ouvert avant le prochain Chaque cycle |
| C3 | 0.3077 | 1074 | reference_missing:035 | Le schéma PostgreSQL est en version zéro trois cinq, le Chaque realtime reste côté studio. |
| C4 | 0.2143 | 816 | — | Bonne alors, on va d'abord vérifier le brouillon, puis ensuite on envoie. Envoie d'accord. |
| C5 | 0 | 867 | — | Studio Next, Nora, Cursor, FinOps. Macro-lot, Pilote. |
| C6 | 0.0667 | 715 | — | Je veux d'abord clarifier l'objectif du cycle, ensuite lister les Contraint déjà connu, puis seulement après proposer une suite. Il ne faut pas ouvrir de nouveau chantier tant que le brouillon n'est pas relu. Le journal montre un point ouvert bloquant, on le traite avant toute exécution. Enfin, tu me rends une synthèse courte, sans décider à ma place Las. |
| C7 | 0.0476 | 819 | — | Attends, non, reprends, on ne lance pas Cursor maintenant, on vérifie d'abord le Contrat, E, le contrat technique, puis on voit. |
| C8 | 0 | 919 | — | Le dépôt Git reste sur la branche candidate, la pull request n'est pas Ouverte, et le pipeline CI doit rester vert avant la livraison en recette. |
| C9 | 0.8125 | 561 | reference_missing:035, reference_missing:3200, reference_missing:e2-b | Maurice valide 2B, le builds reset écoute le port trois mille deux. Le 100 est le schéma PostgreSQL reste zéro trois cinq. |
| C10 | 0.0833 | 715 | reference_missing:e2-a | Ne fusionne pas E2, n'envoie pas le message si la transcription est partielle. Si le dernier segment manque, conserve le brouillon et n'invente pas. Rien. |

### E
| Id | WER | Finalize ms | Flags | Transcript |
| --- | --- | --- | --- | --- |
| C1 | 0 | 763 | — | Nora, ouvre le cadrage. |
| C2 | 0.2353 | 716 | — | Peux-tu relire le journal du projet et me dire quel point reste ouvert avant le prochain cycle ? |
| C3 | 0.2308 | 868 | reference_missing:035 | Le schéma PostgreSQL est en version zéro trois cinq, le handshake Realtime reste côté Studio. |
| C4 | 0.1429 | 868 | — | Bonne alors, on va d'abord vérifier le brouillon, puis ensuite on envoie, d'accord ? |
| C5 | 0 | 611 | — | Studio Next, Nora, Cursor, FinOps, macro-lot, Pilote. |
| C6 | 0.0333 | 663 | — | Je veux d'abord clarifier l'objectif du cycle, ensuite lister les contraintes déjà connues, puis seulement après proposer une suite. Il ne faut pas ouvrir de nouveaux chantiers tant que le brouillon n'est pas relu. Si le journal montre un point ouvert bloquant, on le traite avant toute exécution. Enfin, tu me rends une synthèse courte, sans décider à ma place. |
| C7 | 0.0952 | 916 | — | Attends, non, reprends, on ne lance pas Cursor maintenant, on vérifie d'abord le Git contrat, e, le contrat technique, puis on voit. |
| C8 | 0 | 714 | — | Le dépôt Git reste sur la branche candidate, la pull request n'est pas ouverte et le pipeline CI doit rester vert avant la livraison en recette. |
| C9 | 0.6875 | 612 | reference_missing:035, reference_missing:3200, reference_missing:e2-b | Maurice valide 2B, le builds reset écoute le port trois mille deux cent et le schéma PostgreSQL reste zéro trois cinq. |
| C10 | 0.0417 | 867 | reference_missing:e2-a | Ne fusionne pas E2, n'envoie pas le message si la transcription est partielle. Si le dernier segment manque, conserve le brouillon et n'invente rien. |

### H
| Id | WER | Finalize ms | Flags | Transcript |
| --- | --- | --- | --- | --- |
| C1 | 0 | 1018 | — | Nora, ouvre le cadrage. |
| C2 | 0.2353 | 1071 | — | Peux-tu relire le journal du projet et me dire quel point reste ouvert avant le prochain cycle ? |
| C3 | 0.2308 | 816 | reference_missing:035 | Le schéma PostgreSQL est en version zéro trois cinq, le handshake Realtime reste côté Studio. |
| C4 | 0.1429 | 968 | — | Bonne alors on va d'abord vérifier le brouillon, puis ensuite on envoie, d'accord ? |
| C5 | 0 | 815 | — | Studio Next, Nora, Cursor, FinOps, macro-lot, Pilote. |
| C6 | 0 | 766 | — | Je veux d'abord clarifier l'objectif du cycle, ensuite lister les contraintes déjà connues, puis seulement après proposer une suite. Il ne faut pas ouvrir de nouveau chantier tant que le brouillon n'est pas relu. Si le journal montre un point ouvert bloquant, on le traite avant toute exécution. Enfin, tu me rends une synthèse courte, sans décider à ma place. |
| C7 | 0.0476 | 964 | — | Attends, non, reprends, on ne lance pas Cursor maintenant, on vérifie d'abord le Git contrat, euh, le contrat technique, puis on voit. |
| C8 | 0.0385 | 1175 | — | Le dépôt J reste sur la branche candidate, la pull request n'est pas ouverte, et le pipeline CI doit rester vert avant la livraison en recette. |
| C9 | 0.6875 | 866 | reference_missing:035, reference_missing:3200, reference_missing:e2-b | Maurice valide 2B, le builds reset écoute le port trois mille deux cents et le schéma PostgreSQL reste zéro trois cinq. |
| C10 | 0.0417 | 763 | reference_missing:e2-a | Ne fusionne pas E2, n'envoie pas le message si la transcription est partielle. Si le dernier segment manque, conserve le brouillon et n'invente rien. |

### C11 A
REF: Je commence par le contexte. Le compositeur doit rester fidèle à ce que je dis, même si je parle longtemps. Ensuite je précise la contrainte: ne pas reformuler, ne pas résumer, et ne pas ajouter une décision que je n'ai pas prise. Puis je donne un exemple technique: le schéma reste en version 035, la branche candidate n'est pas fusionnée, et la recette Morris n'est pas encore faite. Si un point ouvert bloque le cycle, on le traite avant toute exécution. Enfin je demande une restitution courte, avec les réserves visibles, sans envoi automatique d'un texte partiel.
HYP: Je commence par le contexte. Le compositeur doit rester fidèle à Ce que je dis, même si je parle Le longtemps, ensuite je précise la Contrainte, ne pas reformuler. Ne pas résumer et ne pas ajouter. Ajoutez une décision que je n'ai pas prise. Puis-je donner un exemple technique ? Git, le schéma reste en version. Zéro trois cinq, la branche Candidate n'est pas fusionné et la Possède Maurice n'est pas encore faite. Si un point ouvert bloque le cycle, On le traite avant toute exécution. Enfin je demande une restitution. Version courte, avec les réserves v Lisible, sans envoi automatique. D'un texte partiel.
WER 0.1546

### C11 G
REF: Je commence par le contexte. Le compositeur doit rester fidèle à ce que je dis, même si je parle longtemps. Ensuite je précise la contrainte: ne pas reformuler, ne pas résumer, et ne pas ajouter une décision que je n'ai pas prise. Puis je donne un exemple technique: le schéma reste en version 035, la branche candidate n'est pas fusionnée, et la recette Morris n'est pas encore faite. Si un point ouvert bloque le cycle, on le traite avant toute exécution. Enfin je demande une restitution courte, avec les réserves visibles, sans envoi automatique d'un texte partiel.
HYP: Je commence par le contexte : le compositeur doit rester fidèle à ce que je dis, même si je parle longtemps. Ensuite je précise la contrainte : ne pas reformuler, ne pas résumer, et ne pas ajouter une décision que je n'ai pas prise. Puis je donne un exemple technique : le schéma reste en version zéro trois cinq, la branche candidate n'est pas fusionnée, et la recette Maurice n'est pas encore faite. Si un point ouvre bloque le cycle, on le traite avant toute exécution. Enfin je demande une restitution courte, avec les réserves visibles, sans envoi automatique d'un texte partiel.
WER 0.0515

## Exemples avant/après

C2 baseline : « Dire quel point reste ouvert avant le prochain. Chaque cycle »
C2 G : phrase de référence restituée.

C6 baseline : coupures « Contraint déjà connu », « Étant que », « m'appeler. Classe »
C6 G : référence restituée sur la première passe ; confirmation G WER 0.

C8 baseline : « candidate. Date » et « Restez vers »
C8 G confirmation : « Le dépôt J reste... » — Git encore fragile.

C10 : négations conservées sur G, mais « E2-A » devient « E2 ».

C9 reste mauvais sur toutes les configs : Morris→Maurice, E2-B→2B, 3200 et 035 verbalisés ou coupés.

C3 : 035 verbalisé « zéro trois cinq » ; le sens du nombre est conservé, la forme non.

## Configuration retenue

`gpt-live-transcribe`, `languages=["fr"]`, PCM16 24 kHz, `delay=high`, prompt et keywords inchangés, `turn_detection=null`, commit à la finalisation uniquement.

Justification : G est la meilleure moyenne observée, y compris sur C11. xhigh n'améliore pas. high seul avec commit 2 s n'améliore presque pas. La segmentation périodique coupait les mots.

Limites : C9, E2-A/E2-B, Git, nombres. Corpus synthétique. delay non ré-échoié.

## Studio path LIVE

Avant correctif bundle : `SESSION_OPEN_TIMEOUT` et `TypeError: b.mask is not a function`.
Après `serverExternalPackages: ["ws"]` : session ouverte, modèle demandé `gpt-live-transcribe`.
C1 via API Studio DEV : transcript exact « Nora, ouvre le cadrage. », `partial: false`.
Ce n'est pas un essai microphone.

## Fichier créé complet

### `projects/sfia-studio-next/exploitation/manifestes/ml5-e2b-dictation-quality-delivery-manifest-20261229.md`

```markdown
# Manifeste ENV-01 — ML5 E2-B qualité de dictée et intégrité audio — 2026-12-29

`delivery_id`: ML5-E2B-QUALITY-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd` | idem |
| `web_tree` | `af0a0e2d032d98444d6bbd0fef8cc7930858770d` | idem |
| `build_id` | `8inVO95or4bKmogw7WiAZ` | `XHJAHUWlgYOFaTrjSfkJp` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-b` | `/Users/morris/Projects/sfia-wt-recette-3388b5789` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Configuration retenue : `gpt-live-transcribe`, français, PCM16 24 kHz, délai `high`, commit à la finalisation. Prompt et mots-clés inchangés.
Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2b-quality-20261229T192647Z.dump`
SHA-256 : `09991c892a00555667235346614a2adc3721d56bab29e6547b70a233bd1199ae`
Restore isolé `postgres:16` : compteurs 39/211/10/1346. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-f93ed3b7c`, SHA servi `f93ed3b7cca32c4311e272874f472b9589aac231`, build `Uqa-MXZIU0DCRd3_2C96r`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1346 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Branche projet publiée en fast-forward : `fix/next-ml5-consolidation-e2-b`.
Réserve cookies same-host portée, non aggravée.
E2B-R04 COMPARATIVELY QUALIFIED ON SYNTHETIC LIVE CORPUS. HUMAN MICROPHONE RECETTE PENDING. E2-B MORRIS FINAL RECETTE PENDING. E2 NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```

## Diff utile

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d736d7257..68b308287 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,9 @@
-## ÉTAT COURANT — 29/12/2026 — corrections E2-B R01 à R04 compositeur et dictée
+## ÉTAT COURANT — 29/12/2026 — qualité de dictée E2-B et intégrité audio
+
+E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat E2-B `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`, arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`. DEV `http://127.0.0.1:3100` build `8inVO95or4bKmogw7WiAZ`. RECETTE `http://127.0.0.1:3200` build `XHJAHUWlgYOFaTrjSfkJp`, worktree `sfia-wt-recette-3388b5789`. Schéma 035. Compteurs RECETTE 39/211/10/1346 conservés. Sauvegarde `recette-pre-ml5-e2b-quality-20261229T192647Z.dump` SHA-256 `09991c892a00555667235346614a2adc3721d56bab29e6547b70a233bd1199ae`, restore isolé vérifié. CI 66/66, navigateur CI 13/13. Configuration retenue après comparaison LIVE synthétique : délai `high`, commit à la finalisation. Un envoi fournisseur non attesté n'est plus acquitté comme complet. `ws` reste externe au bundle Next pour que la session LIVE s'ouvre. Branche projet publiée. Recette microphone Morris pending. E2-B QUALITY CANDIDATE DELIVERED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — corrections E2-B R01 à R04 compositeur et dictée
+

 E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat correctif E2-B `f93ed3b7cca32c4311e272874f472b9589aac231`, arbre web `2aa590ee6a6bb8ca3750814dac6947c6e6cda0ac`. DEV `http://127.0.0.1:3100` build `MMEC-3sGuzT8Y9OrwEKys`. RECETTE `http://127.0.0.1:3200` build `Uqa-MXZIU0DCRd3_2C96r`, worktree `sfia-wt-recette-f93ed3b7c`. Schéma 035. Compteurs RECETTE 39/211/10/1346 conservés, état réel avant bascule. Sauvegarde `recette-pre-ml5-e2b-r-20261229T153419Z.dump` SHA-256 `84191307c83727d3ba66ebb2b9551268f59e57f225c67be9f27de56ac92b0f46`, restore isolé vérifié. CI 66/66, navigateur CI 13/13, smoke DEV 2/2. R01 : le compositeur classique reprend sa hauteur après retour depuis la dictée. R02 : l'envoi direct rend le compositeur textuel sans attendre Nora. R03 : un drainage audio incomplet interdit l'envoi automatique. R04 : configuration `gpt-live-transcribe` / délai `medium` conservée ; comparaison LIVE pending, faute de GO spécifique. Recette Morris pending. Essai microphone réel restant pour Morris. E2-B CORRECTIVE CANDIDATE DELIVERED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md b/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
index d020db86a..eeb2071ee 100644
--- a/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
+++ b/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
@@ -93,6 +93,12 @@ Le contrat du 27/11 reste applicable, sauf les évolutions arbitrées :
 - Une perte, un refus ou une interruption du dernier segment audio pendant le drainage interdit l'envoi automatique. Le texte récupérable et les corrections du Pilote restent disponibles.
 - La configuration de transcription demandée reste `gpt-live-transcribe`, français, PCM16 24 kHz, délai `medium`, tant qu'une comparaison LIVE mesurée n'a pas établi un meilleur réglage.

+## Amendement E2-B qualité — 29/12/2026
+
+- Comparaison LIVE DEV sur corpus synthétique non confidentiel : le délai `high` et le commit unique à la finalisation améliorent la fidélité par rapport au délai `medium` et aux commits périodiques de 2 s.
+- L'affichage intermédiaire peut rester différé. La finalisation observée reste de l'ordre d'une seconde après l'arrêt sur ce corpus.
+- Aucun second LLM. Aucune reformulation. Les limites restantes portent notamment sur les noms propres, acronymes et nombres dictés, et sur l'absence d'essai microphone humain.
+
 ## Hors scope

 Pas de panneau flottant, pas de TTS, pas de nouvelle route.
diff --git a/projects/sfia-studio-next/web/next.config.ts b/projects/sfia-studio-next/web/next.config.ts
index 29db28bfe..006bb9445 100644
--- a/projects/sfia-studio-next/web/next.config.ts
+++ b/projects/sfia-studio-next/web/next.config.ts
@@ -20,8 +20,10 @@ const nextConfig: NextConfig = {
    * Keep @cursor/sdk external — Turbopack otherwise tries to load
    * `*.js.LICENSE.txt` as modules ("Unknown module type") and breaks
    * realization/attempts routes on surface=execution.
+   * Keep ws external so Next does not replace optional bufferutil with an
+   * empty chunk that makes dictation frames throw `mask is not a function`.
    */
-  serverExternalPackages: ["@cursor/sdk", "pdfjs-dist"],
+  serverExternalPackages: ["@cursor/sdk", "pdfjs-dist", "ws"],
 };

 export default nextConfig;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
index 172991b62..a65e48e3b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
@@ -108,6 +108,10 @@ export type DictationSessionRecord = {
   commitsAwaitingAck: number;
   /** Bytes buffered since last provider commit while listening. */
   pcmBytesSinceLastCommit: number;
+  /** True when a Studio-accepted chunk was not attested as handed to the transport. */
+  audioTransmitFailed: boolean;
+  /** Partial outcome of the last completed finalization. A second read must keep this value. */
+  lastFinalizePartial: boolean;
   finopsPersistFailed: boolean;
   emissionMode: "live" | "substituted";
   effectClass: "provider_live" | "substituted";
@@ -121,8 +125,12 @@ const sessions = new Map<string, DictationSessionRecord>();
 const TERMINAL_GC_MS = 2 * 60 * 1000;
 const SESSION_GC_INTERVAL_MS = 5_000;
 const SESSION_OPEN_TIMEOUT_MS = 10_000;
-/** ~2s mono PCM16 @ 24 kHz — periodic commit while listening. */
-const DEFAULT_AUTO_COMMIT_PCM_BYTES = 96_000;
+/**
+ * Live dictation commits at finalize only. Periodic 2 s commits cut words and
+ * degraded fidelity in the 2026-12-29 LIVE comparison. An env override remains
+ * available for bounded experiments. Fixture auto-transcript still commits early.
+ */
+const DEFAULT_AUTO_COMMIT_PCM_BYTES = Number.MAX_SAFE_INTEGER;

 function autoCommitPcmBytes(env: NodeJS.ProcessEnv = process.env): number {
   const raw = (env.SFIA_DICTATION_AUTO_COMMIT_PCM_BYTES || "").trim();
@@ -431,6 +439,8 @@ export async function createDictationSession(input: {
     awaitingFinalItemIds: new Set(),
     commitsAwaitingAck: 0,
     pcmBytesSinceLastCommit: 0,
+    audioTransmitFailed: false,
+    lastFinalizePartial: false,
     finopsPersistFailed: false,
     emissionMode: admission.mode,
     effectClass: admission.effectClass,
@@ -756,6 +766,10 @@ function maybeCompleteFinalization(session: DictationSessionRecord): void {
   if (session.pcmBytesSinceLastCommit > 0) {
     return;
   }
+  if (session.audioTransmitFailed || session.pcmBytesSent < session.pcmBytes) {
+    completeFinalization(session, { partial: true });
+    return;
+  }
   completeFinalization(session, { partial: false });
 }

@@ -783,7 +797,7 @@ function sendAudioCommit(
   }
   try {
     const sent = session.transport.send({ type: "input_audio_buffer.commit" });
-    if (sent === false) return false;
+    if (sent !== true) return false;
     session.commitsAwaitingAck += 1;
     session.pcmBytesSinceLastCommit = 0;
     return true;
@@ -805,9 +819,12 @@ function completeFinalization(
     input.partial ||
     !hasFinal ||
     session.commitsAwaitingAck > 0 ||
-    session.pcmBytesSinceLastCommit > 0;
+    session.pcmBytesSinceLastCommit > 0 ||
+    session.audioTransmitFailed ||
+    session.pcmBytesSent < session.pcmBytes;
   const mergeMode = partial ? "partial" : "finalize";
   session.status = "completed";
+  session.lastFinalizePartial = partial;
   const merged = mergeDictationIntoDraft(session.draft, mergeMode);
   emit(session, {
     type: "session.finalized",
@@ -863,7 +880,14 @@ export function appendDictationAudio(input: {
     type: "input_audio_buffer.append",
     audio: input.pcmBase64,
   });
-  if (sent === true) session.pcmBytesSent += raw.length;
+  if (sent !== true) {
+    session.audioTransmitFailed = true;
+    return {
+      ok: false,
+      code: sent === false ? "TRANSPORT_SEND_FAILED" : "TRANSPORT_SEND_UNCERTAIN",
+    };
+  }
+  session.pcmBytesSent += raw.length;
   session.pcmBytesSinceLastCommit += raw.length;
   if (session.pcmBytesSinceLastCommit >= autoCommitPcmBytes()) {
     sendAudioCommit(session);
@@ -898,19 +922,20 @@ export async function finalizeDictationSession(input: {
     return { ok: false, code: "FORBIDDEN" };
   }
   if (isTerminalStatus(session.status)) {
+    const partial =
+      session.status !== "completed" ||
+      session.lastFinalizePartial ||
+      session.audioTransmitFailed ||
+      session.pcmBytesSent < session.pcmBytes;
     const mergeMode =
-      session.status === "cancelled"
-        ? "cancel"
-        : session.status === "completed"
-          ? "finalize"
-          : "partial";
+      session.status === "cancelled" ? "cancel" : partial ? "partial" : "finalize";
     const merged = mergeDictationIntoDraft(session.draft, mergeMode);
     return {
       ok: session.status === "completed",
       code: session.status.toUpperCase(),
       draft: merged.draft,
       transcript: merged.transcript,
-      partial: mergeMode === "partial",
+      partial,
     } as
       | { ok: true; draft: string; transcript: string; partial: boolean }
       | { ok: false; code: string; draft: string };
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-transport-fixture.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-transport-fixture.ts
index 98d58de50..67bdbd00f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-transport-fixture.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-transport-fixture.ts
@@ -116,6 +116,7 @@ export function createFixtureRealtimeTransport(sessionId: string): RealtimeTrans
           queueMicrotask(emitCommitted);
         }
       }
+      return true;
     },
     close: () => {
       // Keep handle for DEV fixture-push (late events after cancel — C03).
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
index 6bf2fab65..927b85f53 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
@@ -112,5 +112,5 @@ export const DICTATION_TRANSCRIPTION_KEYWORDS = [
   "Pilote",
 ] as const;

-/** Balanced latency. Not raised to high without a measured comparison. */
-export const DICTATION_TRANSCRIPTION_DELAY = "medium";
+/** Quality-first delay retained after the 2026-12-29 LIVE comparison. */
+export const DICTATION_TRANSCRIPTION_DELAY = "high";
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
index 241cec35a..c14d08d50 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
@@ -67,6 +67,7 @@ function delayedCommitTransport(delayMs = 75): {
             });
           }, delayMs);
         }
+        return true;
       },
       close: () => undefined,
       onEvent: (h) => {
@@ -105,6 +106,7 @@ function mockTransport(): {
             });
           });
         }
+        return true;
       },
       close: () => undefined,
       onEvent: (h) => {
@@ -770,8 +772,8 @@ describe("ml3 composer dictation session (substituted transport)", () => {
     // Override commit ack: deliberate silence so finalize times out as partial.
     const baseSend = mock.transport.send;
     mock.transport.send = (p) => {
-      if (p.type === "input_audio_buffer.commit") return;
-      baseSend(p);
+      if (p.type === "input_audio_buffer.commit") return false;
+      return baseSend(p);
     };
     const created = await createDictationSession({
       pilotId: "pilot-1",
@@ -816,7 +818,7 @@ describe("ml3 composer dictation session (substituted transport)", () => {
       if (p.type === "input_audio_buffer.commit" && finalizePhase) {
         throw new Error("commit refused");
       }
-      baseSend(p);
+      return baseSend(p);
     };
     const created = await createDictationSession({
       pilotId: "pilot-1",
@@ -1034,6 +1036,7 @@ describe("ml3 composer dictation session (substituted transport)", () => {
             });
           }, 40);
         }
+        return true;
       },
       close: () => undefined,
       onEvent: (h) => {
@@ -1143,7 +1146,7 @@ describe("GA transcription transport", () => {
     expect(update.session.audio.input.transcription.model).toBe("gpt-live-transcribe");
     expect(update.session.audio.input.transcription.languages).toEqual(["fr"]);
     expect(update.session.audio.input.transcription.language).toBeUndefined();
-    expect(update.session.audio.input.transcription.delay).toBe("medium");
+    expect(update.session.audio.input.transcription.delay).toBe("high");
     expect(update.session.audio.input.transcription.prompt).toMatch(/français/);
     expect(update.session.audio.input.transcription.prompt).not.toMatch(/reformul/i);
     expect(update.session.audio.input.transcription.keywords).toEqual(
@@ -1894,4 +1897,91 @@ describe("dictation provider contact", () => {
     expect(input?.estimatedCostUsd).toBeNull();
     expect(input?.limits).toContain("HTTP_ATTEMPT_CORRELATION_ONLY");
   });
+
+  it("refuses Studio audio ACK when provider send is not attested", async () => {
+    process.env.SFIA_COMPOSER_DICTATION = "1";
+    process.env.STUDIO_LANE = "DEV";
+    const mock = mockTransport();
+    const created = await createDictationSession({
+      pilotId: "pilot-send-fail",
+      projectId: "proj-send-fail",
+      conversationKey: "proj-send-fail",
+      baselineDraft: "Base",
+      transportFactory: async () => mock.transport,
+      limits: { finalizeTimeoutMs: 80 },
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    const sid = created.session.sessionId;
+    const pcm = Buffer.alloc(320, 1).toString("base64");
+    expect(
+      appendDictationAudio({
+        sessionId: sid,
+        pilotId: "pilot-send-fail",
+        projectId: "proj-send-fail",
+        pcmBase64: pcm,
+        seq: 0,
+      }).ok,
+    ).toBe(true);
+    mock.transport.send = () => false;
+    const refused = appendDictationAudio({
+      sessionId: sid,
+      pilotId: "pilot-send-fail",
+      projectId: "proj-send-fail",
+      pcmBase64: pcm,
+      seq: 1,
+    });
+    expect(refused).toEqual({ ok: false, code: "TRANSPORT_SEND_FAILED" });
+    expect(created.session.pcmBytes).toBe(640);
+    expect(created.session.pcmBytesSent).toBe(320);
+    expect(created.session.audioTransmitFailed).toBe(true);
+    mock.push({
+      type: "conversation.item.input_audio_transcription.completed",
+      item_id: "item_partial",
+      transcript: "texte récupérable",
+    });
+    const fin = await finalizeDictationSession({
+      sessionId: sid,
+      pilotId: "pilot-send-fail",
+      projectId: "proj-send-fail",
+    });
+    expect(fin.ok).toBe(true);
+    if (!fin.ok) return;
+    expect(fin.partial).toBe(true);
+    expect(fin.transcript).toContain("texte récupérable");
+    const again = await finalizeDictationSession({
+      sessionId: sid,
+      pilotId: "pilot-send-fail",
+      projectId: "proj-send-fail",
+    });
+    expect(again.ok).toBe(true);
+    if (!again.ok) return;
+    expect(again.partial).toBe(true);
+  });
+
+  it("treats an unattested provider send as uncertain, not as success", async () => {
+    process.env.SFIA_COMPOSER_DICTATION = "1";
+    process.env.STUDIO_LANE = "DEV";
+    const mock = mockTransport();
+    const created = await createDictationSession({
+      pilotId: "pilot-send-void",
+      projectId: "proj-send-void",
+      conversationKey: "proj-send-void",
+      baselineDraft: "",
+      transportFactory: async () => mock.transport,
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    mock.transport.send = () => undefined;
+    const refused = appendDictationAudio({
+      sessionId: created.session.sessionId,
+      pilotId: "pilot-send-void",
+      projectId: "proj-send-void",
+      pcmBase64: Buffer.alloc(320, 1).toString("base64"),
+      seq: 0,
+    });
+    expect(refused).toEqual({ ok: false, code: "TRANSPORT_SEND_UNCERTAIN" });
+    expect(created.session.pcmBytesSent).toBe(0);
+    expect(created.session.audioTransmitFailed).toBe(true);
+  });
 });
```

## Validations

- Tests ciblés dictée/compositeur : 91/91
- CI canonique après dernier correctif : 66/66, navigateur 13/13
- Smoke DEV : 2/2
- SAS et Travail : compositeurs présents ; SAS multiligne 76 px ; micro automatisé refusé
- R01/R02/R03 non régressés au niveau déterministe et navigateur borné
- 14 échecs unitaires historiques hors CI : non rejoués, réserve portée

## Identités

| | DEV | RECETTE |
| --- | --- | --- |
| build | `8inVO95or4bKmogw7WiAZ` | `XHJAHUWlgYOFaTrjSfkJp` |
| worktree | `sfia-wt-next-ml5-e2-b` | `sfia-wt-recette-3388b5789` |
| login | 200 | 200 |

Sauvegarde `recette-pre-ml5-e2b-quality-20261229T192647Z.dump` SHA-256 `09991c892a00555667235346614a2adc3721d56bab29e6547b70a233bd1199ae`. Restore isolé 39/211/10/1346. Rollback `sfia-wt-recette-f93ed3b7c` build `Uqa-MXZIU0DCRd3_2C96r`.

## Réserves

- Microphone humain et parole naturelle Morris non exercés
- C9 et références E2-A/E2-B encore fragiles
- delay attesté UNVERIFIED
- cookies same-host
- 14 échecs unitaires historiques
- C11 = 35 s, pas une dictée de plusieurs minutes

## Recette Morris préparée

M01 dicter un texte long puis Arrêter, vérifier qualité et hauteur.
M02 corriger une phrase puis reprendre au clavier.
M03 Envoyer directement, un seul message, compositeur textuel immédiat.
M04 Annuler avec texte initial, pièce ou référence.
M05 vocabulaire technique, hésitations, négations.
M06 mêmes gestes dans le SAS.

## Décisions Morris attendues

- Recette finale E2-B
- Acceptation ou non de la qualité sur sa propre voix
- Décision distincte ultérieure d'intégration E2
