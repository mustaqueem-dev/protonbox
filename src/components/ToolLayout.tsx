import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { type ElementType } from "react";

interface ToolLayoutProps {
  name: string;
  description: string;
  icon: ElementType;
  color: string;
  category: string;
  categorySlug: string;
  children: React.ReactNode;
}

export default function ToolLayout({
  name,
  description,
  icon: Icon,
  color,
  category,
  categorySlug,
  children,
}: ToolLayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg-base)" }}>
      {/* Header */}
      <div
        className="border-b relative overflow-hidden"
        style={{
          borderColor: "var(--border-subtle)",
          background: "var(--bg-surface)",
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 100% at 50% 0%, ${color}12 0%, transparent 70%)`,
          }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Link
              href="/"
              id="tool-back-home"
              className="flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-white"
              style={{ color: "var(--text-muted)" }}
            >
              <ArrowLeft size={14} />
              Home
            </Link>
            <span style={{ color: "var(--text-muted)" }}>/</span>
            <Link
              href="/tools"
              id="tool-back-tools"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: "var(--text-muted)" }}
            >
              Tools
            </Link>
            <span style={{ color: "var(--text-muted)" }}>/</span>
            <span
              className="text-xs font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {name}
            </span>
          </div>

          {/* Title row */}
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: `${color}20`,
                border: `1px solid ${color}35`,
                boxShadow: `0 0 24px ${color}25`,
              }}
            >
              <Icon size={26} color={color} strokeWidth={1.8} />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="badge badge-violet text-xs"
                  style={{
                    background: `${color}18`,
                    color: color,
                    borderColor: `${color}30`,
                  }}
                >
                  {category}
                </span>
              </div>
              <h1
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {name}
              </h1>
              <p
                className="text-sm mt-1 max-w-xl"
                style={{ color: "var(--text-secondary)" }}
              >
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tool content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">{children}</div>
    </div>
  );
}
