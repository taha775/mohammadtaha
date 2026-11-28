import { GoogleReviewLinkGenerator } from "@/components/tools/google-review-link-generator";
import { createToolMetadata, ToolLayout } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("google-review-link-generator");
  if (!tool) throw new Error("Google Review Link Generator tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function GoogleReviewLinkGeneratorPage() {
  return (
    <ToolLayout tool={tool}>
      <GoogleReviewLinkGenerator />
    </ToolLayout>
  );
}
