"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

type CaseType = "upper" | "lower" | "title" | "sentence" | "camel" | "pascal" | "snake" | "kebab" | "constant";

const cases: { id: CaseType; label: string; example: string }[] = [
  { id: "upper",    label: "UPPER CASE",   example: "HELLO WORLD" },
  { id: "lower",    label: "lower case",   example: "hello world" },
  { id: "title",    label: "Title Case",   example: "Hello World" },
  { id: "sentence", label: "Sentence case",example: "Hello world" },
  { id: "camel",    label: "camelCase",    example: "helloWorld" },
  { id: "pascal",   label: "PascalCase",   example: "HelloWorld" },
  { id: "snake",    label: "snake_case",   example: "hello_world" },
  { id: "kebab",    label: "kebab-case",   example: "hello-world" },
  { id: "constant", label: "CONSTANT_CASE",example: "HELLO_WORLD" },
];

function convertCase(text: string, type: CaseType): string {
  const words = text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ");

  switch (type) {
    case "upper":    return text.toUpperCase();
    case "lower":    return text.toLowerCase();
    case "title":    return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
    case "sentence": return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    case "camel":    return words.map((w, i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
    case "pascal":   return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
    case "snake":    return words.map((w) => w.toLowerCase()).join("_");
    case "kebab":    return words.map((w) => w.toLowerCase()).join("-");
    case "constant": return words.map((w) => w.toUpperCase()).join("_");
    default: return text;
  }
}

export default function TextCaseTool() {
  const [input, setInput]       = useState("");
  const [activeCase, setActive] = useState<CaseType>("title");
  const [copied, setCopied]     = useState(false);

  const output = input ? convertCase(input, activeCase) : "";

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Case selector */}
      <div className="flex flex-wrap gap-2">
        {cases.map((c) => (
          <button
            key={c.id}
            id={`case-${c.id}`}
            className="btn btn-sm font-mono"
            style={{
              background: activeCase === c.id ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "var(--bg-elevated)",
              color: activeCase === c.id ? "#fff" : "var(--text-secondary)",
              border: `1px solid ${activeCase === c.id ? "rgba(124,58,237,0.4)" : "var(--border-muted)"}`,
            }}
            onClick={() => setActive(c.id)}
            title={c.example}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Input / Output panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Input Text
          </label>
          <textarea
            id="text-case-input"
            className="input textarea w-full"
            style={{ minHeight: 240 }}
            placeholder="Type or paste text here…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Output — {cases.find((c) => c.id === activeCase)?.label}
            </label>
            <button id="case-copy" className="btn btn-ghost btn-sm" onClick={copy} disabled={!output}>
              {copied ? <Check size={13} style={{ color: "#6ee7b7" }} /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div
            id="text-case-output"
            className="card p-4 min-h-60 text-sm leading-relaxed"
            style={{
              color: output ? "var(--text-primary)" : "var(--text-muted)",
              fontFamily: "var(--font-mono)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
            }}
          >
            {output || "Your converted text will appear here…"}
          </div>
        </div>
      </div>
    </div>
  );
}
