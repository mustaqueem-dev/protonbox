"use client";

import { useState, useCallback } from "react";
import { Copy, Check, RefreshCw, Eye, EyeOff } from "lucide-react";

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS   = "0123456789";
const SYMBOLS   = "!@#$%^&*()-_=+[]{}|;:,.<>?";

function measureStrength(pwd: string) {
  let score = 0;
  if (pwd.length >= 8)  score++;
  if (pwd.length >= 14) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^a-zA-Z0-9]/.test(pwd)) score++;
  if (score <= 2) return { label: "Weak",   color: "#ef4444", pct: 20 };
  if (score <= 4) return { label: "Fair",   color: "#f59e0b", pct: 50 };
  if (score <= 5) return { label: "Strong", color: "#10b981", pct: 80 };
  return            { label: "Very Strong", color: "#06b6d4", pct: 100 };
}

export default function PasswordGeneratorTool() {
  const [length, setLength]       = useState(16);
  const [useLower, setUseLower]   = useState(true);
  const [useUpper, setUseUpper]   = useState(true);
  const [useNums, setUseNums]     = useState(true);
  const [useSyms, setUseSyms]     = useState(true);
  const [password, setPassword]   = useState("");
  const [copied, setCopied]       = useState(false);
  const [visible, setVisible]     = useState(true);
  const [batch, setBatch]         = useState<string[]>([]);

  const generate = useCallback(() => {
    let charset = "";
    if (useLower) charset += LOWERCASE;
    if (useUpper) charset += UPPERCASE;
    if (useNums)  charset += NUMBERS;
    if (useSyms)  charset += SYMBOLS;
    if (!charset) charset = LOWERCASE;

    const arr = new Uint8Array(length);
    crypto.getRandomValues(arr);
    const pwd = Array.from(arr)
      .map((b) => charset[b % charset.length])
      .join("");
    setPassword(pwd);
  }, [length, useLower, useUpper, useNums, useSyms]);

  const generateBatch = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < 5; i++) {
      let charset = "";
      if (useLower) charset += LOWERCASE;
      if (useUpper) charset += UPPERCASE;
      if (useNums)  charset += NUMBERS;
      if (useSyms)  charset += SYMBOLS;
      if (!charset) charset = LOWERCASE;
      const arr = new Uint8Array(length);
      crypto.getRandomValues(arr);
      results.push(Array.from(arr).map((b) => charset[b % charset.length]).join(""));
    }
    setBatch(results);
  }, [length, useLower, useUpper, useNums, useSyms]);

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const strength = password ? measureStrength(password) : null;

  const ToggleOption = ({
    id, label, value, onChange,
  }: {
    id: string; label: string; value: boolean; onChange: (v: boolean) => void;
  }) => (
    <button
      id={id}
      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border ${
        value ? "border-violet-500/40" : ""
      }`}
      style={{
        background: value ? "rgba(124,58,237,0.15)" : "var(--bg-elevated)",
        color: value ? "#a78bfa" : "var(--text-secondary)",
        borderColor: value ? "rgba(124,58,237,0.35)" : "var(--border-muted)",
      }}
      onClick={() => onChange(!value)}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Settings card */}
      <div className="card p-6 space-y-5">
        {/* Length slider */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              Length
            </label>
            <span
              className="text-2xl font-extrabold gradient-text"
              style={{ letterSpacing: "-0.02em" }}
            >
              {length}
            </span>
          </div>
          <input
            id="pwd-length"
            type="range"
            min={4}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: "#7c3aed" }}
          />
          <div className="flex justify-between text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            <span>4</span>
            <span>64</span>
          </div>
        </div>

        {/* Character set toggles */}
        <div>
          <label className="text-sm font-semibold block mb-3" style={{ color: "var(--text-primary)" }}>
            Character Sets
          </label>
          <div className="flex flex-wrap gap-2">
            <ToggleOption id="toggle-lower" label="a–z lowercase" value={useLower} onChange={setUseLower} />
            <ToggleOption id="toggle-upper" label="A–Z uppercase" value={useUpper} onChange={setUseUpper} />
            <ToggleOption id="toggle-nums"  label="0–9 numbers"  value={useNums}  onChange={setUseNums}  />
            <ToggleOption id="toggle-syms"  label="!@# symbols"  value={useSyms}  onChange={setUseSyms}  />
          </div>
        </div>
      </div>

      {/* Generate button */}
      <button
        id="pwd-generate"
        className="btn btn-primary btn-lg w-full"
        onClick={generate}
      >
        <RefreshCw size={18} />
        Generate Password
      </button>

      {/* Result */}
      {password && (
        <div className="card p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div
              id="pwd-output"
              className="flex-1 font-mono text-base tracking-wider overflow-x-auto no-scrollbar py-2"
              style={{
                color: "var(--text-primary)",
                filter: visible ? "none" : "blur(8px)",
                transition: "filter 0.2s",
                userSelect: visible ? "text" : "none",
              }}
            >
              {password}
            </div>
            <button
              id="pwd-visibility"
              className="btn btn-ghost btn-sm p-2"
              onClick={() => setVisible((v) => !v)}
            >
              {visible ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
            <button
              id="pwd-copy"
              className="btn btn-secondary btn-sm"
              onClick={() => copy(password)}
            >
              {copied ? (
                <Check size={15} style={{ color: "#6ee7b7" }} />
              ) : (
                <Copy size={15} />
              )}
            </button>
          </div>

          {/* Strength meter */}
          {strength && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Strength
                </span>
                <span className="text-xs font-bold" style={{ color: strength.color }}>
                  {strength.label}
                </span>
              </div>
              <div
                className="h-2 rounded-full overflow-hidden"
                style={{ background: "var(--bg-elevated)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${strength.pct}%`,
                    background: strength.color,
                    boxShadow: `0 0 8px ${strength.color}80`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Batch generate */}
      <div className="space-y-3">
        <button
          id="pwd-batch"
          className="btn btn-secondary btn-sm w-full"
          onClick={generateBatch}
        >
          Generate 5 at once
        </button>
        {batch.length > 0 && (
          <div className="card p-4 space-y-2">
            {batch.map((p, i) => (
              <div key={i} className="flex items-center gap-3">
                <code
                  className="flex-1 text-xs font-mono truncate"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {p}
                </code>
                <button
                  id={`batch-copy-${i}`}
                  className="btn btn-ghost btn-sm p-1.5"
                  onClick={() => copy(p)}
                >
                  <Copy size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
