import Link from "next/link";
import Navbar from "@/components/Navbar";
import ToolCard from "@/components/ToolCard";
import { toolsManifest, toolCategories } from "@/config/tools-manifest";
import {
  ArrowRight,
  Zap,
  Shield,
  Globe,
  Sparkles,
} from "lucide-react";

const popularTools = toolsManifest.filter((t) => t.isPopular).slice(0, 6);
const newTools = toolsManifest.filter((t) => t.isNew).slice(0, 3);

const stats = [
  { value: "18+", label: "Live Tools" },
  { value: "200+", label: "Planned Tools" },
  { value: "100%", label: "Free Forever" },
  { value: "0", label: "Signups Needed" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* ── Hero ─────────────────────────────────── */}
        <section
          id="hero"
          className="relative overflow-hidden grid-bg flex items-center justify-center w-full"
          style={{
            background: "var(--bg-base)",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {/* Aurora blobs */}
          <div className="aurora" />

          <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-24 flex flex-col items-center text-center">
            {/* Pill badge */}
            <div
              id="hero-badge"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-up"
              style={{
                background: "rgba(124,58,237,0.12)",
                border: "1px solid rgba(124,58,237,0.25)",
                color: "#a78bfa",
                fontSize: "0.8rem",
                fontWeight: 600,
              }}
            >
              <Sparkles size={13} />
              200+ Tools · All Free · No Sign-up
              <Sparkles size={13} />
            </div>

            {/* Headline */}
            <h1
              id="hero-headline"
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 animate-fade-up delay-100 w-full"
              style={{ letterSpacing: "-0.03em", lineHeight: 1.1 }}
            >
              Your Ultimate
              <br />
              <span className="gradient-text">Utility Universe</span>
            </h1>

            <p
              id="hero-description"
              className="text-lg sm:text-xl max-w-2xl mb-10 animate-fade-up delay-200"
              style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}
            >
              One place for every tool you need — developer utilities, image
              tools, text converters, security scanners, and more. Blazing fast,
              100% free, runs in your browser.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center animate-fade-up delay-300">
              <Link
                href="/tools"
                id="hero-cta-primary"
                className="btn btn-primary btn-lg"
              >
                Explore All Tools
                <ArrowRight size={18} />
              </Link>
              <Link
                href="#categories"
                id="hero-cta-secondary"
                className="btn btn-secondary btn-lg"
              >
                Browse Categories
              </Link>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full max-w-2xl mt-20 animate-fade-up delay-400"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-3xl font-extrabold gradient-text"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-medium mt-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Feature Highlights ───────────────────── */}
        <section
          id="features"
          className="py-20"
          style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border-subtle)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Zap,
                  color: "#f59e0b",
                  title: "Instant & Client-Side",
                  desc: "Most tools run entirely in your browser. Zero server round-trips, zero wait.",
                },
                {
                  icon: Shield,
                  color: "#10b981",
                  title: "Privacy First",
                  desc: "Your data never leaves your device. No tracking, no analytics on inputs.",
                },
                {
                  icon: Globe,
                  color: "#06b6d4",
                  title: "Open Source",
                  desc: "Every tool is open source and auditable. Community-driven and always improving.",
                },
              ].map(({ icon: Icon, color, title, desc }) => (
                <div key={title} className="card p-6 flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${color}18`,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    <Icon size={20} color={color} />
                  </div>
                  <div>
                    <h3
                      className="text-sm font-bold mb-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Popular Tools ────────────────────────── */}
        <section id="popular-tools" className="py-20" style={{ background: "var(--bg-base)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="badge badge-cyan mb-3">🔥 Most Used</div>
                <h2 className="text-2xl sm:text-3xl font-bold">Popular Tools</h2>
                <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                  The tools people love most
                </p>
              </div>
              <Link href="/tools" className="btn btn-ghost btn-sm hidden sm:flex">
                View All <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {popularTools.map((tool, i) => (
                <ToolCard key={tool.id} {...tool} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Categories ───────────────────────────── */}
        <section
          id="categories"
          className="py-20"
          style={{
            background: "var(--bg-surface)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <div className="badge badge-violet mb-3">Browse by Category</div>
              <h2 className="text-2xl sm:text-3xl font-bold">Every Tool Has a Home</h2>
              <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
                Organized so you can find exactly what you need, fast.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
              {toolCategories.map((cat) => {
                const count = toolsManifest.filter(
                  (t) => t.categorySlug === cat.slug
                ).length;
                return (
                  <Link
                    key={cat.slug}
                    href={`/tools?category=${cat.slug}`}
                    id={`category-${cat.slug}`}
                    className="card p-4 text-center group hover:scale-105 transition-transform duration-200 flex flex-col items-center justify-center"
                    style={{ cursor: "pointer", minHeight: 110 }}
                  >
                    <div className="text-2xl mb-2">{cat.emoji}</div>
                    <div
                      className="text-xs font-bold mb-1 leading-tight"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {cat.name}
                    </div>
                    <div
                      className="text-xs font-semibold"
                      style={{ color: cat.color }}
                    >
                      {count} tool{count !== 1 ? "s" : ""}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── New Tools ────────────────────────────── */}
        <section id="new-tools" className="py-20" style={{ background: "var(--bg-base)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="badge badge-violet mb-3">
                  <Sparkles size={10} /> Just Launched
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">New Tools</h2>
                <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                  Fresh additions to the toolbox
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {newTools.map((tool, i) => (
                <ToolCard key={tool.id} {...tool} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ───────────────────────────── */}
        <section
          id="cta-banner"
          className="py-24 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0f0420 0%, #0a0f1e 100%)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,58,237,0.12), transparent)",
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              200+ tools on the roadmap.
              <br />
              <span className="gradient-text">The universe keeps expanding.</span>
            </h2>
            <p
              className="text-base mb-8"
              style={{ color: "var(--text-secondary)" }}
            >
              Every tool from the complete Micro SaaS Universe list is being
              built into ProtonBox — one at a time, crafted with care.
            </p>
            <Link href="/tools" id="cta-explore-btn" className="btn btn-primary btn-lg">
              Explore the Toolbox
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="footer"
        className="py-8"
        style={{
          background: "var(--bg-surface)",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold gradient-text">ProtonBox</span>
            <span
              className="text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              © 2025 · All tools free forever
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/tools"
              className="text-xs transition-colors hover:text-white"
              style={{ color: "var(--text-muted)" }}
            >
              Tools
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs transition-colors hover:text-white"
              style={{ color: "var(--text-muted)" }}
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
