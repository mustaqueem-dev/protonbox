"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const LOREM_WORDS = `lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum`.split(" ");

function generateWords(n: number) {
  const arr: string[] = [];
  for (let i = 0; i < n; i++) arr.push(LOREM_WORDS[i % LOREM_WORDS.length]);
  arr[0] = arr[0].charAt(0).toUpperCase() + arr[0].slice(1);
  return arr.join(" ");
}

function generateSentences(n: number) {
  const sentences: string[] = [];
  for (let i = 0; i < n; i++) {
    const wCount = 8 + Math.floor(Math.random() * 10);
    const words: string[] = [];
    for (let j = 0; j < wCount; j++)
      words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    sentences.push(words.join(" ") + ".");
  }
  return sentences.join(" ");
}

function generateParagraphs(n: number) {
  const paras: string[] = [];
  for (let i = 0; i < n; i++) {
    const sCount = 3 + Math.floor(Math.random() * 3);
    paras.push(generateSentences(sCount));
  }
  return paras.join("\n\n");
}

export default function LoremIpsumTool() {
  const [mode, setMode]     = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [count, setCount]   = useState(3);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    let result = "";
    if (mode === "paragraphs") result = generateParagraphs(count);
    else if (mode === "sentences") result = generateSentences(count);
    else result = generateWords(count);
    setOutput(result);
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const modes = [
    { id: "paragraphs", label: "Paragraphs", max: 10 },
    { id: "sentences",  label: "Sentences",  max: 30 },
    { id: "words",      label: "Words",      max: 500 },
  ] as const;

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Mode selector */}
      <div className="card p-5 space-y-5">
        <div>
          <label className="text-sm font-semibold block mb-3" style={{ color: "var(--text-primary)" }}>
            Generate by
          </label>
          <div className="flex gap-2 flex-wrap">
            {modes.map((m) => (
              <button
                key={m.id}
                id={`lorem-mode-${m.id}`}
                className="btn btn-sm"
                style={{
                  background: mode === m.id ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "var(--bg-elevated)",
                  color: mode === m.id ? "#fff" : "var(--text-secondary)",
                  border: `1px solid ${mode === m.id ? "rgba(124,58,237,0.4)" : "var(--border-muted)"}`,
                }}
                onClick={() => {
                  setMode(m.id);
                  setCount(m.id === "words" ? 50 : 3);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              Count
            </label>
            <span className="text-xl font-extrabold gradient-text">{count}</span>
          </div>
          <input
            id="lorem-count"
            type="range"
            min={1}
            max={modes.find((m) => m.id === mode)?.max ?? 10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: "#7c3aed" }}
          />
        </div>

        <button id="lorem-generate" className="btn btn-primary w-full" onClick={generate}>
          Generate Lorem Ipsum
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="card overflow-hidden">
          <div
            className="flex items-center justify-between px-4 py-2.5"
            style={{
              background: "var(--bg-elevated)",
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Output
            </span>
            <button id="lorem-copy" onClick={copy} className="btn btn-ghost btn-sm">
              {copied ? (
                <><Check size={13} style={{ color: "#6ee7b7" }} /> Copied</>
              ) : (
                <><Copy size={13} /> Copy</>
              )}
            </button>
          </div>
          <div
            className="p-5 text-sm leading-loose whitespace-pre-wrap"
            style={{ color: "var(--text-secondary)", maxHeight: 400, overflowY: "auto" }}
          >
            {output}
          </div>
        </div>
      )}
    </div>
  );
}
