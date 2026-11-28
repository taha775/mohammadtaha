import { GoogleMapsEmbedGenerator } from "@/components/tools/google-maps-embed-generator";
import { createToolMetadata, ToolLayout } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("google-maps-embed-generator");
  if (!tool) throw new Error("Google Maps Embed Generator tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function GoogleMapsEmbedGeneratorPage() {
  return (
    <ToolLayout tool={tool}>
      <GoogleMapsEmbedGenerator />
    </ToolLayout>
  );
}
