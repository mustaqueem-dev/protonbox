"use client";

import { useState, useCallback } from "react";
import { Check, Copy, Trash2, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";

type Status = "idle" | "valid" | "error";

export default function JsonFormatterTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [indent, setIndent] = useState(2);
  const [copied, setCopied] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const format = useCallback(() => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indent);
      setOutput(formatted);
      setStatus("valid");
      setError("");
    } catch (e: unknown) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  }, [input, indent]);

  const minify = useCallback(() => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setStatus("valid");
      setError("");
    } catch (e: unknown) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  }, [input]);

  const copy = useCallback(async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [output]);

  const clear = () => {
    setInput("");
    setOutput("");
    setStatus("idle");
    setError("");
  };

  const lineCount = output ? output.split("\n").length : 0;

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label
            htmlFor="indent-select"
            className="text-xs font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            Indent
          </label>
          <select
            id="indent-select"
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="input px-3 py-1.5 text-xs w-20"
          >
            <option value={2}>2</option>
            <option value={4}>4</option>
            <option value={8}>8</option>
          </select>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button id="json-clear" onClick={clear} className="btn btn-ghost btn-sm">
            <Trash2 size={14} /> Clear
          </button>
          <button id="json-minify" onClick={minify} className="btn btn-secondary btn-sm">
            Minify
          </button>
          <button id="json-format" onClick={format} className="btn btn-primary btn-sm">
            Format
          </button>
        </div>
      </div>

      {/* Editor panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Input */}
        <div className="space-y-2">
          <label
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Input JSON
          </label>
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: "1px solid var(--border-muted)" }}
          >
            <div
              className="flex items-center justify-between px-3 py-2"
              style={{
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                {input.length} chars
              </span>
            </div>
            <textarea
              id="json-input"
              className="input textarea w-full rounded-none border-0"
              style={{
                minHeight: 320,
                resize: "vertical",
                background: "var(--bg-surface)",
                borderRadius: 0,
              }}
              placeholder={'{\n  "hello": "world"\n}'}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setStatus("idle");
                setError("");
              }}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") format();
              }}
              spellCheck={false}
            />
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Tip: Ctrl+Enter to format
          </p>
        </div>

        {/* Output */}
        <div className="space-y-2">
          <label
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Output
          </label>
          <div
            className="rounded-xl overflow-hidden"
            style={{
              border: `1px solid ${
                status === "valid"
                  ? "rgba(16,185,129,0.4)"
                  : status === "error"
                  ? "rgba(239,68,68,0.4)"
                  : "var(--border-muted)"
              }`,
            }}
          >
            <div
              className="flex items-center justify-between px-3 py-2"
              style={{
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                {status === "valid" && `${lineCount} lines`}
                {status === "error" && (
                  <span style={{ color: "#f87171" }} className="flex items-center gap-1">
                    <AlertCircle size={12} /> Error
                  </span>
                )}
              </span>
              <div className="flex items-center gap-2">
                <button
                  id="json-collapse-toggle"
                  className="btn btn-ghost btn-sm p-1"
                  onClick={() => setCollapsed((v) => !v)}
                  title="Toggle collapse"
                >
                  {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                </button>
                <button
                  id="json-copy"
                  className="btn btn-ghost btn-sm"
                  onClick={copy}
                  disabled={!output}
                >
                  {copied ? (
                    <>
                      <Check size={13} style={{ color: "#6ee7b7" }} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {status === "error" ? (
              <div
                className="p-4 font-mono text-xs"
                style={{ color: "#f87171", background: "rgba(239,68,68,0.05)", minHeight: 320 }}
              >
                <AlertCircle size={14} className="inline mr-2" />
                {error}
              </div>
            ) : (
              <textarea
                id="json-output"
                className="input textarea w-full rounded-none border-0"
                style={{
                  minHeight: collapsed ? 48 : 320,
                  resize: "none",
                  background: "var(--bg-surface)",
                  borderRadius: 0,
                  color: status === "valid" ? "#86efac" : "var(--text-secondary)",
                  fontFamily: "var(--font-mono)",
                }}
                value={output}
                readOnly
                placeholder="Formatted JSON will appear here…"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
