"use client";

import { useState } from "react";
import { Copy, Check, ArrowRight } from "lucide-react";

export default function Base64Tool() {
  const [input, setInput]   = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode]     = useState<"encode" | "decode">("encode");
  const [error, setError]   = useState("");
  const [copied, setCopied] = useState(false);

  const process = () => {
    setError("");
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch {
      setError(
        mode === "encode"
          ? "Encoding failed. Make sure the input is valid text."
          : "Decoding failed. Input is not valid Base64."
      );
      setOutput("");
    }
  };

  const swap = () => {
    setInput(output);
    setOutput("");
    setMode((m) => (m === "encode" ? "decode" : "encode"));
    setError("");
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Mode toggle */}
      <div className="flex gap-2">
        {(["encode", "decode"] as const).map((m) => (
          <button
            key={m}
            id={`base64-mode-${m}`}
            className="btn btn-sm capitalize"
            style={{
              background: mode === m ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "var(--bg-elevated)",
              color: mode === m ? "#fff" : "var(--text-secondary)",
              border: `1px solid ${mode === m ? "rgba(124,58,237,0.4)" : "var(--border-muted)"}`,
            }}
            onClick={() => {
              setMode(m);
              setInput("");
              setOutput("");
              setError("");
            }}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          {mode === "encode" ? "Plain Text" : "Base64 String"}
        </label>
        <textarea
          id="base64-input"
          className="input textarea w-full"
          style={{ minHeight: 160, fontFamily: mode === "decode" ? "var(--font-mono)" : "inherit" }}
          placeholder={mode === "encode" ? "Enter text to encode…" : "Enter Base64 to decode…"}
          value={input}
          onChange={(e) => { setInput(e.target.value); setError(""); setOutput(""); }}
          spellCheck={false}
        />
      </div>

      {/* Action row */}
      <div className="flex gap-3">
        <button id="base64-process" className="btn btn-primary flex-1" onClick={process}>
          {mode === "encode" ? "Encode to Base64" : "Decode from Base64"}
          <ArrowRight size={16} />
        </button>
        {output && (
          <button id="base64-swap" className="btn btn-secondary btn-sm" onClick={swap}>
            Swap ⇅
          </button>
        )}
      </div>

      {/* Output */}
      {error && (
        <div className="card p-4 text-sm" style={{ color: "#f87171", background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.2)" }}>
          {error}
        </div>
      )}

      {output && !error && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              {mode === "encode" ? "Base64 Output" : "Decoded Text"}
            </label>
            <button id="base64-copy" className="btn btn-ghost btn-sm" onClick={copy}>
              {copied ? <><Check size={13} style={{ color: "#6ee7b7" }} /> Copied</> : <><Copy size={13} /> Copy</>}
            </button>
          </div>
          <div
            id="base64-output"
            className="card p-4 text-sm break-all"
            style={{ fontFamily: "var(--font-mono)", color: "#86efac", lineHeight: 2 }}
          >
            {output}
          </div>
        </div>
      )}
    </div>
  );
}
