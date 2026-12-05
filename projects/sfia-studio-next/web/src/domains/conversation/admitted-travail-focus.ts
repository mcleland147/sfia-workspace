/**
 * Which already-admitted result owns the Travail viewer.
 * Presentation only. The services have already admitted the effects.
 * A document admitted on the same turn keeps the viewer.
 * A contract alone opens the contract viewer.
 * A viewer the pilot closed stays closed.
 */
export function admittedTravailFocus(input: {
  contractAdmitted: boolean;
  documentAdmitted: boolean;
  pilotClosedViewer: boolean;
}): "document" | "contract" | "unchanged" {
  if (input.pilotClosedViewer) return "unchanged";
  if (input.documentAdmitted) return "document";
  if (input.contractAdmitted) return "contract";
  return "unchanged";
}
