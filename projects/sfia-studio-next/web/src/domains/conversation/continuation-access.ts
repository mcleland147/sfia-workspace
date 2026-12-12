/**
 * The post-persistence reply may read the recorded contract.
 * It must not receive the tool that records another version.
 */
export function continuationConsultationAccess(input: {
  projectId?: string | null;
  allowRecord: boolean;
}): { readContract: boolean; recordContract: boolean } {
  const project = Boolean(input.projectId?.trim());
  return {
    readContract: project,
    recordContract: project && input.allowRecord,
  };
}
