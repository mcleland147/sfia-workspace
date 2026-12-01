import { notFound } from "next/navigation";
import { VisualReferenceFrame } from "@/components/figma/VisualReferenceFrame";
import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";

export const dynamic = "force-dynamic";

export default async function VisualReferencePage({
  searchParams,
}: {
  searchParams: Promise<{ frame?: string; state?: string; case?: string; volume?: string }>;
}) {
  const env = process.env;
  if (!visualReferenceAllowed(env)) notFound();
  const params = await searchParams;
  return (
    <VisualReferenceFrame
      initialFrame={params.frame || params.state || "12.17"}
      initialIncomplete={params.case === "incomplete"}
      initialVolume={params.volume === "1"}
    />
  );
}
