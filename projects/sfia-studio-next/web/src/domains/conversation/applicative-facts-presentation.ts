/**
 * Pilot-facing presentation of applicative facts.
 * Machine-readable facts stay in applicativeFactsForNora for Nora and reprises.
 * This helper does not rewrite a LIVE Nora reply.
 */

export type ApplicativeFactsInput = {
  document?: {
    act?: string | null;
    status?: string | null;
    documentId?: string | null;
    revisionId?: string | null;
    revisionNumber?: number | null;
    reason?: string | null;
    idempotentReplay?: boolean | null;
  } | null;
  pilotage?: Array<{
    attempted?: boolean;
    operation?: string | null;
    status?: string | null;
    reason?: string | null;
    reasonCode?: string | null;
    decisionId?: string | null;
    intentClarity?: string | null;
  } | null> | null;
  knowledge?: Array<{
    attempted?: boolean;
    status?: string | null;
    proposalKind?: string | null;
    reason?: string | null;
    ownerRef?: string | null;
  } | null> | null;
  publication?: {
    attempted?: boolean;
    outcome?: string | null;
    reason?: string | null;
    documentTitle?: string | null;
    revisionNumber?: number | null;
    repositoryFullName?: string | null;
    publicationBranch?: string | null;
    targetPath?: string | null;
    commitSha?: string | null;
    prNumber?: number | null;
    attemptId?: string | null;
    decisionId?: string | null;
  } | null;
  publicationRecognizedWithoutAttempt?: boolean;
  contract?: {
    recorded: boolean;
    contractId?: string | null;
    version?: number | null;
    status?: string | null;
    reason?: string | null;
    mandateNote?: string | null;
    fingerprint?: string | null;
  } | null;
  activityMissed?: number;
};

function métierStatus(status: string | null | undefined): string {
  const value = (status ?? "").toUpperCase();
  if (
    value === "AVAILABLE" ||
    value === "APPLIED" ||
    value === "CREATED" ||
    value === "UPDATED" ||
    value === "OK" ||
    value === "SUCCESS" ||
    value === "COMPLETED"
  ) {
    return "enregistré";
  }
  if (value === "PARTIAL") return "partiel";
  if (value === "REJECTED" || value === "FORBIDDEN" || value === "REFUSED_WRITE_DISABLED") return "refusé";
  if (value === "FAILED" || value === "DISPATCH_FAILED") return "échec";
  if (value === "NOT_EXECUTED" || value === "SKIPPED") return "non exécuté";
  if (value === "UNKNOWN") return "à confirmer";
  if (value === "PREPARED_AWAITING_AUTH" || value === "PREPARED") {
    return "préparé, en attente d'autorisation";
  }
  if (value === "DRAFT") return "brouillon";
  return value ? "état constaté" : "état non précisé";
}

function métierReason(reason: string | null | undefined): string | null {
  const text = (reason ?? "").trim();
  if (!text) return null;
  if (/^[A-Z][A-Z0-9_]{2,}(:|$)/.test(text)) return null;
  if (/\b(acq_|subj_|msg_|src_|dec_|doc_|tcmd_|prep_|proj_|efx_|ctr_)[a-z0-9-]+/i.test(text)) return null;
  return text.slice(0, 220);
}

export function pilotFacingApplicativeFacts(input: ApplicativeFactsInput): string {
  const lines: string[] = [];
  const doc = input.document;
  if (doc && (doc.status || doc.act)) {
    const act =
      doc.act === "REVISE" ? "révision documentaire" : doc.act === "CREATE" ? "création documentaire" : "document";
    lines.push(
      [
        `${act} : ${métierStatus(doc.status)}`,
        doc.revisionNumber != null ? `version ${doc.revisionNumber}` : null,
        métierReason(doc.reason),
        doc.idempotentReplay ? "reprise sans nouvel enregistrement" : null,
      ]
        .filter(Boolean)
        .join(" — "),
    );
  }
  for (const effect of input.pilotage ?? []) {
    if (!effect) continue;
    if (!effect.attempted && (effect.status ?? "").toUpperCase() !== "NOT_EXECUTED") continue;
    const operation =
      effect.operation === "RECORD_DECISION" || effect.operation === "REVISE_DECISION"
        ? "décision"
        : effect.operation === "OPEN_CYCLE" ||
            effect.operation === "CLOSE_CYCLE" ||
            effect.operation === "TRANSITION_CYCLE"
          ? "cycle"
          : effect.operation === "RETAIN_TRAJECTORY" || effect.operation === "PROPOSE_TRAJECTORY"
            ? "trajectoire"
            : "pilotage";
    lines.push([`${operation} : ${métierStatus(effect.status)}`, métierReason(effect.reason)].filter(Boolean).join(" — "));
  }
  for (const effect of input.knowledge ?? []) {
    if (!effect) continue;
    const kind = (effect.proposalKind ?? "").toUpperCase();
    const label =
      kind === "OPEN_POINT"
        ? "point ouvert"
        : kind === "SUBJECT"
          ? "sujet"
          : kind === "KNOWLEDGE_RELATION" || kind === "RELATION"
            ? "contradiction"
            : "connaissance";
    lines.push(
      [
        `${label} : ${métierStatus(effect.status)}`,
        métierReason(effect.reason),
        effect.attempted === false ? "non tenté" : null,
      ]
        .filter(Boolean)
        .join(" — "),
    );
  }
  const pub = input.publication;
  if (pub?.attempted) {
    lines.push(
      [
        `publication : ${métierStatus(pub.outcome)}`,
        pub.repositoryFullName ? `dépôt ${pub.repositoryFullName}` : null,
        pub.publicationBranch ? `branche ${pub.publicationBranch}` : null,
        pub.targetPath ? `chemin ${pub.targetPath}` : null,
        pub.prNumber != null ? `demande ${pub.prNumber}` : null,
        pub.revisionNumber != null ? `version ${pub.revisionNumber}` : null,
        pub.documentTitle ? `titre ${pub.documentTitle}` : null,
        métierReason(pub.reason),
      ]
        .filter(Boolean)
        .join(" — "),
    );
  } else if (input.publicationRecognizedWithoutAttempt) {
    lines.push("publication : non tentée");
  }
  if (input.contract) {
    lines.push(
      [
        input.contract.recorded ? "contrat enregistré" : "contrat non enregistré",
        input.contract.version != null ? `version ${input.contract.version}` : null,
        input.contract.status ? métierStatus(input.contract.status) : null,
        métierReason(input.contract.reason),
        input.contract.mandateNote?.trim() || null,
      ]
        .filter(Boolean)
        .join(" — "),
    );
  }
  if ((input.activityMissed ?? 0) > 0) {
    lines.push(`activité : inscription incomplète (${input.activityMissed})`);
  }
  return lines.join("\n");
}

export function pilotFacingApplicativeFactLine(line: string): string {
  const text = line.trim();
  if (!text) return "";
  if (text.startsWith("document ")) {
    const act = /(?:^|\s)act=(\S+)/.exec(text)?.[1];
    const status = /(?:^|\s)status=(\S+)/.exec(text)?.[1];
    const revision = /(?:^|\s)revisionNumber=(\S+)/.exec(text)?.[1];
    const reason = /(?:^|\s)reason=(.+)$/.exec(text)?.[1];
    return pilotFacingApplicativeFacts({
      document: {
        act,
        status,
        revisionNumber: revision ? Number(revision) : null,
        reason: reason ?? null,
        idempotentReplay: /\bidempotentReplay=true\b/.test(text),
      },
    });
  }
  if (text.startsWith("pilotage ")) {
    return pilotFacingApplicativeFacts({
      pilotage: [
        {
          attempted: !/\bstatus=NOT_EXECUTED\b/.test(text),
          operation: /(?:^|\s)operation=(\S+)/.exec(text)?.[1] ?? null,
          status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
          reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
        },
      ],
    });
  }
  if (text.startsWith("knowledge ")) {
    return pilotFacingApplicativeFacts({
      knowledge: [
        {
          attempted: !/\battempted=false\b/.test(text),
          proposalKind: /(?:^|\s)kind=(\S+)/.exec(text)?.[1] ?? null,
          status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
          reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
        },
      ],
    });
  }
  if (text.startsWith("publication ")) {
    if (/outcome=NOT_ATTEMPTED/.test(text)) {
      return pilotFacingApplicativeFacts({ publicationRecognizedWithoutAttempt: true });
    }
    const pr = /(?:^|\s)prNumber=(\S+)/.exec(text)?.[1];
    const revision = /(?:^|\s)revisionNumber=(\S+)/.exec(text)?.[1];
    return pilotFacingApplicativeFacts({
      publication: {
        attempted: true,
        outcome: /(?:^|\s)outcome=(\S+)/.exec(text)?.[1] ?? null,
        repositoryFullName: /(?:^|\s)repository=(\S+)/.exec(text)?.[1] ?? null,
        publicationBranch: /(?:^|\s)branch=(\S+)/.exec(text)?.[1] ?? null,
        targetPath: /(?:^|\s)path=(\S+)/.exec(text)?.[1] ?? null,
        prNumber: pr ? Number(pr) : null,
        revisionNumber: revision ? Number(revision) : null,
        documentTitle: /(?:^|\s)title=(.+?)(?:\s+reason=|$)/.exec(text)?.[1] ?? null,
        reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
      },
    });
  }
  if (text.startsWith("contract ")) {
    const version = /(?:^|\s)version=(\S+)/.exec(text)?.[1];
    return pilotFacingApplicativeFacts({
      contract: {
        recorded: /recorded=true/.test(text),
        version: version ? Number(version) : null,
        status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
        reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
        mandateNote: /(?:^|\s)mandateNote=(.+)$/.exec(text)?.[1] ?? null,
      },
    });
  }
  if (text.startsWith("activityInscription ")) {
    const count = /count=(\d+)/.exec(text)?.[1];
    return count ? `activité : inscription incomplète (${count})` : "activité : inscription incomplète";
  }
  return text;
}
