import { Suspense } from "react";
import { FinOpsWorkDetailPanel } from "@/components/finops/FinOpsWorkDetailPanel";

export default async function FinOpsWorkDetailPage({
  params,
}: {
  params: Promise<{ workId: string }>;
}) {
  const { workId } = await params;
  return (
    <Suspense fallback={null}>
      <FinOpsWorkDetailPanel workId={workId} />
    </Suspense>
  );
}