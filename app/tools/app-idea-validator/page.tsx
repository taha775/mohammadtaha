import { AppIdeaValidator } from "@/components/tools/app-idea-validator";
import { createToolMetadata, ToolLayout } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("app-idea-validator");
  if (!tool) throw new Error("App Idea Validator tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function AppIdeaValidatorPage() {
  return (
    <ToolLayout tool={tool}>
      <AppIdeaValidator />
    </ToolLayout>
  );
}
