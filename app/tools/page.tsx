"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import ToolCard from "@/components/ToolCard";
import { toolsManifest, toolCategories } from "@/config/tools-manifest";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function ToolsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    return toolsManifest.filter((tool) => {
      const matchSearch =
        !search ||
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        activeCategory === "all" || tool.categorySlug === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  const groupedByCategory = useMemo(() => {
    if (activeCategory !== "all" || search) return null;
    const groups: Record<string, typeof toolsManifest> = {};
    for (const tool of toolsManifest) {
      if (!groups[tool.category]) groups[tool.category] = [];
      groups[tool.category].push(tool);
    }
    return groups;
  }, [activeCategory, search]);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "var(--bg-base)" }}>
      <Navbar />

      {/* Page header */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(124,58,237,0.08), transparent)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="badge badge-violet mb-4">All Tools</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
            The ProtonBox Toolbox
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {toolsManifest.length} tools live · 200+ in development
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full">
        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: "var(--text-muted)" }}
            />
            <input
              id="tools-search"
              type="text"
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
            />
            {search && (
              <button
                id="tools-search-clear"
                onClick={() => setSearch("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "var(--text-muted)" }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filter icon */}
          <div
            className="flex items-center gap-2 px-4 rounded-xl border"
            style={{
              background: "var(--bg-elevated)",
              borderColor: "var(--border-muted)",
              color: "var(--text-secondary)",
            }}
          >
            <SlidersHorizontal size={16} />
            <span className="text-sm font-medium hidden sm:block">Filter</span>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8 no-scrollbar">
          <button
            id="filter-all"
            className={`btn btn-sm ${activeCategory === "all" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setActiveCategory("all")}
          >
            All ({toolsManifest.length})
          </button>
          {toolCategories.map((cat) => {
            const count = toolsManifest.filter(
              (t) => t.categorySlug === cat.slug
            ).length;
            return (
              <button
                key={cat.slug}
                id={`filter-${cat.slug}`}
                className={`btn btn-sm ${activeCategory === cat.slug ? "btn-primary" : "btn-ghost"}`}
                onClick={() => setActiveCategory(cat.slug)}
              >
                {cat.emoji} {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Results */}
        {search || activeCategory !== "all" ? (
          /* Flat grid when searching/filtering */
          <div>
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  No tools found
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Try a different search or category
                </p>
                <button
                  id="tools-reset"
                  className="btn btn-secondary btn-sm mt-4"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("all");
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
                {filtered.map((tool, i) => (
                  <ToolCard key={tool.id} {...tool} index={i} />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Grouped by category (default view) */
          <div className="space-y-14">
            {groupedByCategory &&
              Object.entries(groupedByCategory).map(([catName, tools]) => {
                const catMeta = toolCategories.find(
                  (c) => c.name === catName
                );
                return (
                  <section key={catName} id={`section-${catMeta?.slug}`}>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-2xl">{catMeta?.emoji}</span>
                      <div>
                        <h2
                          className="text-lg font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {catName}
                        </h2>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {tools.length} tool{tools.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
                      {tools.map((tool, i) => (
                        <ToolCard key={tool.id} {...tool} index={i} />
                      ))}
                    </div>
                  </section>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
