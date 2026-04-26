import {
  FileJson,
  Image as ImageIcon,
  QrCode,
  Link2,
  KeyRound,
  Type,
  RefreshCcw,
  FileText,
  ArrowRightLeft,
  Clock,
  Hash,
  Code2,
  Globe,
  Shield,
  Palette,
  FileCode,
  Layers,
  Timer,
  Database,
  Shuffle,
} from "lucide-react";
import { ElementType } from "react";

export interface ToolFeature {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  icon: ElementType;
  isClientOnly: boolean;
  isNew?: boolean;
  isPopular?: boolean;
  color: string; // CSS HSL or hex for icon accent
}

export interface ToolCategory {
  slug: string;
  name: string;
  emoji: string;
  color: string;
}

export const toolCategories: ToolCategory[] = [
  { slug: "developer",  name: "Developer Tools",    emoji: "🛠️",  color: "#6366f1" },
  { slug: "utilities",  name: "Basic Utilities",    emoji: "🧰",  color: "#06b6d4" },
  { slug: "security",   name: "Security & Privacy", emoji: "🔐",  color: "#10b981" },
  { slug: "design",     name: "Design & Creative",  emoji: "🎨",  color: "#f472b6" },
  { slug: "text",       name: "Text Tools",         emoji: "📝",  color: "#f59e0b" },
];

export const toolsManifest: ToolFeature[] = [
  /* ── Developer Tools ─────────────────────── */
  {
    id: "json-formatter",
    name: "JSON Formatter",
    slug: "json-formatter",
    category: "Developer Tools",
    categorySlug: "developer",
    description: "Format, validate, and beautify your JSON data instantly with syntax highlighting.",
    icon: FileJson,
    isClientOnly: true,
    isPopular: true,
    color: "#6366f1",
  },
  {
    id: "regex-tester",
    name: "Regex Tester",
    slug: "regex-tester",
    category: "Developer Tools",
    categorySlug: "developer",
    description: "Test and debug regular expressions with live match highlighting and group capture.",
    icon: Code2,
    isClientOnly: true,
    isNew: true,
    color: "#8b5cf6",
  },
  {
    id: "base64",
    name: "Base64 Encoder / Decoder",
    slug: "base64",
    category: "Developer Tools",
    categorySlug: "developer",
    description: "Encode plain text or decode Base64 strings instantly in your browser.",
    icon: FileCode,
    isClientOnly: true,
    color: "#a78bfa",
  },
  {
    id: "color-palette",
    name: "Color Palette Generator",
    slug: "color-palette",
    category: "Developer Tools",
    categorySlug: "developer",
    description: "Generate harmonious color palettes with HSL controls and export to CSS/Tailwind.",
    icon: Palette,
    isClientOnly: true,
    isNew: true,
    color: "#ec4899",
  },
  {
    id: "dns-lookup",
    name: "DNS Lookup",
    slug: "dns-lookup",
    category: "Developer Tools",
    categorySlug: "developer",
    description: "Query DNS records (A, MX, TXT, CNAME, NS) for any domain instantly.",
    icon: Globe,
    isClientOnly: false,
    color: "#0ea5e9",
  },

  /* ── Basic Utilities ──────────────────────── */
  {
    id: "image-compressor",
    name: "Image Compressor",
    slug: "image-compressor",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "Compress PNG, WebP, and JPG files without losing visible quality — all client-side.",
    icon: ImageIcon,
    isClientOnly: true,
    isPopular: true,
    color: "#06b6d4",
  },
  {
    id: "qr-code",
    name: "QR Code Generator",
    slug: "qr-code",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "Generate high-resolution QR codes for URLs, text, Wi-Fi, contacts, and more.",
    icon: QrCode,
    isClientOnly: true,
    isNew: true,
    color: "#14b8a6",
  },
  {
    id: "url-shortener",
    name: "URL Shortener",
    slug: "url-shortener",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "Create short, clean links from long URLs in one click.",
    icon: Link2,
    isClientOnly: true,
    color: "#3b82f6",
  },
  {
    id: "password-generator",
    name: "Password Generator",
    slug: "password-generator",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "Generate strong, random passwords with configurable length and character sets.",
    icon: KeyRound,
    isClientOnly: true,
    isPopular: true,
    color: "#10b981",
  },
  {
    id: "pomodoro",
    name: "Pomodoro Timer",
    slug: "pomodoro",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "A beautiful focus timer with work/break intervals and session tracking.",
    icon: Timer,
    isClientOnly: true,
    color: "#f97316",
  },
  {
    id: "unit-converter",
    name: "Unit Converter",
    slug: "unit-converter",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "Convert length, weight, temperature, area, speed, and more in one place.",
    icon: RefreshCcw,
    isClientOnly: true,
    color: "#8b5cf6",
  },
  {
    id: "random-generator",
    name: "Random Generator",
    slug: "random-generator",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "Generate random numbers, UUIDs, colors, lottery picks, and fake data.",
    icon: Shuffle,
    isClientOnly: true,
    color: "#f59e0b",
  },

  /* ── Security & Privacy ───────────────────── */
  {
    id: "password-checker",
    name: "Password Strength Checker",
    slug: "password-checker",
    category: "Security & Privacy",
    categorySlug: "security",
    description: "Analyze password strength with entropy, crack-time estimates, and improvement tips.",
    icon: Shield,
    isClientOnly: true,
    color: "#10b981",
  },

  /* ── Text Tools ───────────────────────────── */
  {
    id: "word-counter",
    name: "Word & Character Counter",
    slug: "word-counter",
    category: "Text Tools",
    categorySlug: "text",
    description: "Count words, characters, sentences, paragraphs, and reading time in real-time.",
    icon: Type,
    isClientOnly: true,
    color: "#f59e0b",
  },
  {
    id: "diff-checker",
    name: "Diff Checker",
    slug: "diff-checker",
    category: "Text Tools",
    categorySlug: "text",
    description: "Compare two blocks of text side-by-side with highlighted additions and deletions.",
    icon: ArrowRightLeft,
    isClientOnly: true,
    isNew: true,
    color: "#ec4899",
  },
  {
    id: "lorem-ipsum",
    name: "Lorem Ipsum Generator",
    slug: "lorem-ipsum",
    category: "Text Tools",
    categorySlug: "text",
    description: "Generate placeholder text by paragraph, sentence, or word count.",
    icon: FileText,
    isClientOnly: true,
    color: "#6366f1",
  },
  {
    id: "text-case",
    name: "Text Case Converter",
    slug: "text-case",
    category: "Text Tools",
    categorySlug: "text",
    description: "Transform text to UPPER, lower, Title, camelCase, snake_case, kebab-case, and more.",
    icon: Hash,
    isClientOnly: true,
    color: "#14b8a6",
  },
  {
    id: "timezone",
    name: "Time Zone Converter",
    slug: "timezone",
    category: "Text Tools",
    categorySlug: "text",
    description: "Convert times across all world time zones with daylight saving awareness.",
    icon: Clock,
    isClientOnly: true,
    color: "#0ea5e9",
  },
  {
    id: "fake-data",
    name: "Fake Data Generator",
    slug: "fake-data",
    category: "Basic Utilities",
    categorySlug: "utilities",
    description: "Generate realistic fake names, emails, addresses, and JSON data for testing.",
    icon: Database,
    isClientOnly: true,
    isNew: true,
    color: "#a78bfa",
  },
];

// Helper to get tool by slug
export const getToolBySlug = (slug: string) =>
  toolsManifest.find((tool) => tool.slug === slug);

// Helper to group tools by category
export const getToolsByCategory = () => {
  const grouped: Record<string, ToolFeature[]> = {};
  for (const tool of toolsManifest) {
    if (!grouped[tool.category]) grouped[tool.category] = [];
    grouped[tool.category].push(tool);
  }
  return grouped;
};