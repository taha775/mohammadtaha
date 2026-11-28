import { LocalBusinessSchemaGenerator } from "@/components/tools/localbusiness-schema-generator";
import { createToolMetadata, ToolLayout } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("localbusiness-schema-generator");
  if (!tool) throw new Error("LocalBusiness Schema Generator tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function LocalBusinessSchemaGeneratorPage() {
  return (
    <ToolLayout tool={tool}>
      <LocalBusinessSchemaGenerator />
    </ToolLayout>
  );
}
