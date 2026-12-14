# Review Pack — incident dictée

Cycle 8. RUN. Critical. SEF v0.2. SFIA v2.6. Review Pack FULL. Mono-cycle.

Verdicts :

DICTATION ROOT CAUSE IDENTIFIED — DEV.
DICTATION DEV RESTORED — configuration only, REAL session not opened.
DICTATION RECETTE REMEDIATION GATE PENDING.
DICTATION REAL QUALIFICATION PENDING.

TRA-01 ensemble 2 remains MORRIS FINAL ACCEPTANCE WITH RESERVES.
Ensemble 3 NOT STARTED. NO RELEASE. NOT ADOPTED.

## Git and runtimes

Project branch `feat/next-observability-finops` at `955cb8c5471a42f41d900ac74d3305cb6f63df2d`, clean aside from the review pack. No code commit.

DEV source unchanged `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`. Web tree `691368e4728b14e5d319baf629447d33107bfd6b`. BUILD `EVg2G8B15XPmywuvspghK`. Restart reused that build. http://127.0.0.1:3100, qualify pid 6899, listener 6938. Schema 033. Version 0.0.0-dev.

RECETTE untouched. Worktree `/Users/morris/Projects/sfia-wt-next-recette-reliability-20261214`, detached HEAD `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD `3gfTFBfm5MbMCKmnkIlks`, port 3200, pid 39419. No `.env.local` in that web directory. No restart.

## DEV

`composerDictationEnabled()` is true only when `SFIA_COMPOSER_DICTATION` is `1`. The DEV `.env.local` had the lane, an OpenAI key, and the expected fingerprint, and did not have the dictation flag. The capability route returns `enabled: false`. The project page then disables the microphone. A failed capability request would leave the initial `true`; the gray button means the API answered false.

Correction, operational only: `SFIA_COMPOSER_DICTATION=1` added to the DEV env file. Same published source restarted. In the served thread, the button `Dicter un message` is no longer disabled. It was not clicked. No provider session was opened.

Rollback: remove that line and restart the same build.

## RECETTE

The message « Connexion dictée expirée — réessayez ou utilisez le clavier » is the client text for `SESSION_OPEN_TIMEOUT` or `REALTIME_OPEN_TIMEOUT`. The open path waits 10 seconds for `session.updated` after sending the transcription update. `session.created` does not count. A timer stuck at 00:00 matches an expiry before listening starts.

No RECETTE log with that code was found. The provider payload, model refusal, or socket failure is not proven. No RECETTE change was made. A repair needs a separate gate. Do not promote the TRA-01 branch to fix dictation.

## Consumption observation

The existing writer records `audio.composer_dictation`, granularity `SERVICE_SESSION`, scope `dict:<sessionId>`, pilot, project or preparation, PCM bytes, audio duration, requested model, applied model only when the provider event carries it, and LIVE versus SUBSTITUTED. It runs when a session ends, including expiry. It was not exercised. The historical 0.017 USD/min estimate was not rechecked and is not a billed amount.

## Oracles

D1 DETERMINISTIC plus BROWSER: the button is enabled after the flag. A real microphone capture was not started.
D2–D5 LIVE NOT EXERCISED. The timeout contract is in code. RECETTE cause beyond that timeout is unknown.
D6–D7 unchanged in code: transcription stays in the composer until the pilot sends.
D8 NOT EXERCISED.
D9 DEV and RECETTE processes remained on their own ports. RECETTE was not restarted.
D10 The activity history control was still present. No activity code changed.

## Instruction

Read this handoff and the two runtimes. DEV source is still `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`. The only change is the non-secret flag on the DEV process. Do not treat the enabled button as a completed real dictation. Do not authorize a RECETTE change from this pack.
