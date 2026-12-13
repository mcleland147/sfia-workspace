"use client";

import { useEffect, useState } from "react";
import { useProjectSpace } from "@/components/shell/ProjectSpaceContext";
import { ProjectChrome } from "./ProjectChrome";
import { RealizationFollowup, type FollowupProduction } from "./RealizationFollowup";
import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
import { NoraConversation } from "./NoraConversation";
import { RealizationContextPanel } from "./RealizationContextPanel";
import { CursorRealizationSurface } from "./CursorRealizationSurface";
import {
  finishedReferenceIdentity,
  referenceRestitutions,
  referenceSource,
  resultsReferencePreview,
} from "./visual-reference-fixtures";

/**
 * Renders the product shell and the product follow-up.
 * Callbacks record nothing and call nothing.
 */
export function VisualReferenceFrame(props: {
  initialFrame?: string;
  initialIncomplete?: boolean;
  initialVolume?: boolean;
}) {
  const [state, setState] = useState(props.initialFrame || "finished_available");
  const [frame, setFrame] = useState(props.initialFrame || "12.17");
  const [incomplete, setIncomplete] = useState(Boolean(props.initialIncomplete));
  const [volume, setVolume] = useState(Boolean(props.initialVolume));
  const [draft, setDraft] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("frame") || params.get("state");
    if (requested) {
      setFrame(requested);
      setState(requested);
    }
    if (params.get("case") === "incomplete") setIncomplete(true);
    if (params.get("volume") === "1") setVolume(true);
  }, []);
  const source = referenceSource(state);
  const restitutions = referenceRestitutions(state);
  const reportConsultable = restitutions.some((item) => item.key === "report" && item.consultable);
  const view = projectRealizationFollowup(source);
  const identity = finishedReferenceIdentity;
  const { setInfo } = useProjectSpace();
  useEffect(() => {
    setInfo({
      projectId: "visual-reference",
      projectName: identity.projectName,
      subtitle: "Espace projet actif",
      available: true,
      blockNavigation: false,
    });
    return () => setInfo(null);
  }, [identity.projectName, setInfo]);
  const [panel, setPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
  const ignore = () => undefined;
  const ignoreAction = (_action: FollowupAction) => undefined;
  const ignoreProduction = (_item: FollowupProduction) => undefined;
  const resultsFrame = ["12.08", "12.08b", "12.11", "12.12", "12.13"].includes(frame);
  if (frame === "12.09") {
    return (
      <ProjectChrome
        projectId="visual-reference"
        projectName={identity.projectName}
        surface="travail"
        loadState="ready"
        travailLayout="split"
        travailHero={{
          kicker: "ESPACE PROJET  /  REPRENDRE AVEC NORA",
          title: "Reprendre avec Nora",
          sub: "Depuis un bilan, revenir au fil avec une référence jointe au message, sans déclenchement automatique.",
        }}
      >
        <NoraConversation
          messages={[
            { id: "m1", role: "assistant", content: "Le bilan joint est un exemple. Je ne lance ni analyse ni réalisation.", status: "complete" },
          ]}
          draft={draft}
          busy={false}
          onDraft={setDraft}
          onSend={ignore}
          embeddedInStage
          layoutMode="split"
          dossierAttachment={{
            attemptId: "res-007",
            contractId: "EX-007",
            dossierVersion: 1,
            verdictD8: "Qualification partielle",
          }}
          onRemoveDossierAttachment={ignore}
          aside={
            <RealizationContextPanel
              projectName={identity.projectName}
              attachment={{
                attemptId: "res-007",
                contractId: "EX-007",
                contractVersion: 2,
                interventionId: "INT-01 · Fiabiliser les validations",
                dossierVersion: 1,
                verdictD8: "Qualification partielle",
                availability: "authorized",
              }}
            />
          }
        />
      </ProjectChrome>
    );
  }
  if (resultsFrame) {
    return (
      <ProjectChrome projectId="visual-reference" projectName={identity.projectName} surface="publication" loadState="ready">
        <CursorRealizationSurface
          projectId="visual-reference"
          projectName={identity.projectName}
          mode="results"
          referencePreview={resultsReferencePreview(frame, incomplete)}
        />
      </ProjectChrome>
    );
  }
  return (
    <ProjectChrome
      projectId="visual-reference"
      projectName={identity.projectName}
      surface="execution"
      loadState="ready"
      executionHero={{
        kicker: "ESPACE PROJET / SUIVI DE LA RÉALISATION",
        title: view.title,
        sub: view.description,
      }}
    >
      <RealizationFollowup
        projectName={identity.projectName}
        interventionCode={identity.interventionCode}
        interventionTitle={identity.interventionTitle}
        mission="Rendre le composant d'éligibilité autonome, dans le périmètre autorisé."
        gitScope={{
          required: true,
          gitEffect: "mutate",
          repositoryFullName: identity.repository,
          baseRef: "main",
          workBranch: identity.branch,
          branchChoice: "delegated",
          publicationOps: ["create_branch", "commit", "push"],
        }}
        contractTitle={identity.contractTitle}
        contractKey={identity.contractKey}
        contractVersion={identity.contractVersion}
        modeLabel={identity.modeLabel}
        repository={identity.repository}
        authorizedRepository={identity.authorizedRepository}
        branch={identity.branch}
        baseSha={identity.baseSha}
        workSha={null}
        handoffSha={null}
        source={source}
        observations={source.observations ?? []}
        restitutions={restitutions}
        reportText={reportConsultable ? (volume ? `# Rapport original\n\n${"Paragraphe de qualification, sans donnée métier. ".repeat(120)}` : "# Rapport original\n\nTexte illustratif du harness. Le rapport produit reste le texte reçu du SDK, en lecture seule.") : null}
        reportReceivedAt={null}
        reportFingerprint={null}
        handoffText={null}
        productions={[]}
        interpretation={null}
        technical={{
          attemptId: identity.attemptId,
          agentId: null,
          runId: null,
          decisionId: null,
          contractFingerprint: null,
          transmissionFingerprint: null,
          fingerprint: null,
        }}
        busy={false}
        panel={panel}
        productionReading={null}
        onPanel={setPanel}
        onReadProduction={ignoreProduction}
        onAction={ignoreAction}
        onContract={ignore}
        onWork={ignore}
        onRegistry={ignore}
        onResults={ignore}
      />
    </ProjectChrome>
  );
}
