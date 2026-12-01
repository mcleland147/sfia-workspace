"use client";

import { useEffect, useState } from "react";
import { useProjectSpace } from "@/components/shell/ProjectSpaceContext";
import { ProjectChrome } from "./ProjectChrome";
import { RealizationFollowup, type FollowupProduction } from "./RealizationFollowup";
import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
import {
  finishedReferenceIdentity,
  finishedReferenceRestitutions,
  referenceSource,
} from "./visual-reference-fixtures";

/**
 * Renders the product shell and the product follow-up.
 * Callbacks record nothing and call nothing.
 */
export function VisualReferenceFrame() {
  const [state, setState] = useState("finished_available");
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("state");
    if (requested) setState(requested);
  }, []);
  const source = referenceSource(state);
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
        restitutions={finishedReferenceRestitutions()}
        reportText={"# Rapport original\n\nTexte illustratif du harness. Le rapport produit reste le texte reçu du SDK, en lecture seule."}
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
