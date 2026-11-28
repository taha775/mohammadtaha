import { AppStoreKeywordChecker } from "@/components/tools/app-store-keyword-checker";
import { createToolMetadata, ToolLayout } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("app-store-keyword-checker");
  if (!tool) throw new Error("App Store Keyword Checker tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function AppStoreKeywordCheckerPage() {
  return (
    <ToolLayout tool={tool}>
      <AppStoreKeywordChecker />
    </ToolLayout>
  );
}
