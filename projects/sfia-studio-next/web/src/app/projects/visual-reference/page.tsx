import { notFound } from "next/navigation";
import { VisualReferenceFrame } from "@/components/figma/VisualReferenceFrame";
import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";

export default function VisualReferencePage() {
  const env = process.env;
  if (!visualReferenceAllowed(env)) notFound();
  return <VisualReferenceFrame />;
}
