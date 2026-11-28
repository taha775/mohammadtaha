import { GeotagImageOnline } from "@/components/tools/geotag-image-online";
import { ToolLayout, createToolMetadata } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("geotag-image-online");
  if (!tool) throw new Error("GeoTag Image Online tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function GeotagImageOnlinePage() {
  return (
    <ToolLayout tool={tool}>
      <GeotagImageOnline />
    </ToolLayout>
  );
}
