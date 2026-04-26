import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ToolLayout from "@/components/ToolLayout";
import { getToolBySlug, toolsManifest } from "@/config/tools-manifest";

// Tool UI components
import JsonFormatterTool from "@/tools/JsonFormatterTool";
import ImageCompressorTool from "@/tools/ImageCompressorTool";
import PasswordGeneratorTool from "@/tools/PasswordGeneratorTool";
import WordCounterTool from "@/tools/WordCounterTool";
import LoremIpsumTool from "@/tools/LoremIpsumTool";
import TextCaseTool from "@/tools/TextCaseTool";
import Base64Tool from "@/tools/Base64Tool";
import DiffCheckerTool from "@/tools/DiffCheckerTool";
import QrCodeTool from "@/tools/QrCodeTool";
import ComingSoonTool from "@/tools/ComingSoonTool";

/* ── Static params for generation ─────────────────── */
export function generateStaticParams() {
  return toolsManifest.map((tool) => ({ slug: tool.slug }));
}

/* ── Dynamic metadata ─────────────────────────────── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool Not Found" };
  return {
    title: tool.name,
    description: tool.description,
  };
}

/* ── Tool resolver ────────────────────────────────── */
function resolveTool(slug: string) {
  switch (slug) {
    case "json-formatter":    return <JsonFormatterTool />;
    case "image-compressor":  return <ImageCompressorTool />;
    case "password-generator":return <PasswordGeneratorTool />;
    case "word-counter":      return <WordCounterTool />;
    case "lorem-ipsum":       return <LoremIpsumTool />;
    case "text-case":         return <TextCaseTool />;
    case "base64":            return <Base64Tool />;
    case "diff-checker":      return <DiffCheckerTool />;
    case "qr-code":           return <QrCodeTool />;
    default:                  return <ComingSoonTool />;
  }
}

/* ── Page ─────────────────────────────────────────── */
export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "var(--bg-base)" }}>
      <Navbar />
      <ToolLayout
        name={tool.name}
        description={tool.description}
        icon={tool.icon}
        color={tool.color}
        category={tool.category}
        categorySlug={tool.categorySlug}
      >
        {resolveTool(slug)}
      </ToolLayout>
    </div>
  );
}
