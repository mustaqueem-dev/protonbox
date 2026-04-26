"use client";

import { useState, useMemo } from "react";

function stats(text: string) {
  const chars   = text.length;
  const noSpace = text.replace(/\s/g, "").length;
  const words   = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines   = text.split("\n").length;
  const sents   = text.split(/[.!?]+/).filter((s) => s.trim()).length;
  const paras   = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const readMin = Math.ceil(words / 200);
  return { chars, noSpace, words, lines, sents, paras, readMin };
}

export default function WordCounterTool() {
  const [text, setText] = useState("");
  const s = useMemo(() => stats(text), [text]);

  const metrics = [
    { label: "Words",          value: s.words,   color: "#a78bfa" },
    { label: "Characters",     value: s.chars,   color: "#38bdf8" },
    { label: "No Spaces",      value: s.noSpace, color: "#6ee7b7" },
    { label: "Sentences",      value: s.sents,   color: "#f9a8d4" },
    { label: "Paragraphs",     value: s.paras,   color: "#fdba74" },
    { label: "Lines",          value: s.lines,   color: "#67e8f9" },
    { label: "Reading Time",   value: `${s.readMin} min`, color: "#fcd34d" },
  ];

  return (
    <div className="space-y-5">
      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="card p-4 text-center"
          >
            <div
              className="text-2xl font-extrabold"
              style={{ color: m.color, letterSpacing: "-0.02em" }}
            >
              {m.value}
            </div>
            <div
              className="text-xs mt-1 font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* Editor */}
      <div className="card overflow-hidden">
        <div
          className="flex items-center justify-between px-4 py-2.5"
          style={{
            background: "var(--bg-elevated)",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Your Text
          </span>
          {text && (
            <button
              id="word-counter-clear"
              className="text-xs btn btn-ghost btn-sm py-0.5"
              onClick={() => setText("")}
            >
              Clear
            </button>
          )}
        </div>
        <textarea
          id="word-counter-input"
          className="input textarea w-full rounded-none border-0"
          style={{
            minHeight: 360,
            background: "var(--bg-surface)",
            borderRadius: 0,
            fontSize: "0.9rem",
            lineHeight: 1.8,
          }}
          placeholder="Paste or type your text here to analyse it instantly…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />
      </div>
    </div>
  );
}
