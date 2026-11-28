import { GbpUtmLinkBuilder } from "@/components/tools/gbp-utm-link-builder";
import { createToolMetadata, ToolLayout } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("gbp-utm-link-builder");
  if (!tool) throw new Error("GBP UTM Link Builder tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function GbpUtmLinkBuilderPage() {
  return (
    <ToolLayout tool={tool}>
      <GbpUtmLinkBuilder />
    </ToolLayout>
  );
}
