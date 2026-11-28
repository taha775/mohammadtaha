import { GoogleReviewQrCodeGenerator } from "@/components/tools/google-review-qr-code-generator";
import { createToolMetadata, ToolLayout } from "@/components/tool-layout";
import { getTool } from "@/content/tools";

function loadTool() {
  const tool = getTool("google-review-qr-code-generator");
  if (!tool) throw new Error("Google Review QR Code Generator tool definition is missing.");
  return tool;
}

const tool = loadTool();
export const metadata = createToolMetadata(tool);

export default function GoogleReviewQrCodeGeneratorPage() {
  return (
    <ToolLayout tool={tool}>
      <GoogleReviewQrCodeGenerator />
    </ToolLayout>
  );
}
