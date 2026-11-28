import { ExifDataRemover } from "@/components/tools/exif-data-remover";
import { ToolLayout, createToolMetadata } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("exif-data-remover");
  if (!tool) throw new Error("EXIF Data Remover tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function ExifDataRemoverPage() {
  return (
    <ToolLayout tool={tool}>
      <ExifDataRemover />
    </ToolLayout>
  );
}
