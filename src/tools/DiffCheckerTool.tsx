"use client";

import { useState, useMemo } from "react";
import { Copy, Check } from "lucide-react";

interface DiffLine {
  type: "added" | "removed" | "equal";
  value: string;
}

function computeDiff(a: string, b: string): DiffLine[] {
  const aLines = a.split("\n");
  const bLines = b.split("\n");
  const result: DiffLine[] = [];

  // Simple LCS-based diff (Myers-light)
  const m = aLines.length, n = bLines.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = aLines[i-1] === bLines[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);

  let i = m, j = n;
  const ops: DiffLine[] = [];
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && aLines[i-1] === bLines[j-1]) {
      ops.push({ type: "equal", value: aLines[i-1] });
      i--; j--;
    } else if (j > 0 && (i === 0 || dp[i][j-1] >= dp[i-1][j])) {
      ops.push({ type: "added", value: bLines[j-1] });
      j--;
    } else {
      ops.push({ type: "removed", value: aLines[i-1] });
      i--;
    }
  }
  return ops.reverse();
}

export default function DiffCheckerTool() {
  const [left, setLeft]   = useState("");
  const [right, setRight] = useState("");
  const [diff, setDiff]   = useState<DiffLine[] | null>(null);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    if (!diff) return null;
    return {
      added:   diff.filter((d) => d.type === "added").length,
      removed: diff.filter((d) => d.type === "removed").length,
      equal:   diff.filter((d) => d.type === "equal").length,
    };
  }, [diff]);

  const run = () => setDiff(computeDiff(left, right));

  const copyDiff = async () => {
    if (!diff) return;
    const text = diff.map((l) => `${l.type === "added" ? "+" : l.type === "removed" ? "-" : " "} ${l.value}`).join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineStyle = (type: DiffLine["type"]) => {
    if (type === "added")   return { background: "rgba(16,185,129,0.08)", color: "#6ee7b7", borderLeft: "3px solid #10b981" };
    if (type === "removed") return { background: "rgba(239,68,68,0.08)", color: "#fca5a5", borderLeft: "3px solid #ef4444" };
    return { color: "var(--text-secondary)", borderLeft: "3px solid transparent" };
  };

  return (
    <div className="space-y-5">
      {/* Input panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {[
          { id: "diff-left",  label: "Original",  value: left,  onChange: setLeft  },
          { id: "diff-right", label: "Modified",  value: right, onChange: setRight },
        ].map(({ id, label, value, onChange }) => (
          <div key={id} className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              {label}
            </label>
            <textarea
              id={id}
              className="input textarea w-full"
              style={{ minHeight: 240, fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
              placeholder={`Paste ${label.toLowerCase()} text here…`}
              value={value}
              onChange={(e) => { onChange(e.target.value); setDiff(null); }}
              spellCheck={false}
            />
          </div>
        ))}
      </div>

      {/* Run button */}
      <button id="diff-run" className="btn btn-primary w-full" onClick={run}>
        Compare Texts
      </button>

      {/* Stats */}
      {stats && (
        <div className="flex flex-wrap gap-3">
          <div className="badge badge-emerald text-sm px-3 py-1">+{stats.added} added</div>
          <div className="badge badge-pink text-sm px-3 py-1">−{stats.removed} removed</div>
          <div className="badge text-sm px-3 py-1" style={{ background: "var(--bg-elevated)", color: "var(--text-muted)", border: "1px solid var(--border-muted)" }}>
            {stats.equal} unchanged
          </div>
          <button id="diff-copy" className="btn btn-ghost btn-sm ml-auto" onClick={copyDiff}>
            {copied ? <><Check size={13} style={{ color: "#6ee7b7" }} /> Copied</> : <><Copy size={13} /> Copy Diff</>}
          </button>
        </div>
      )}

      {/* Diff output */}
      {diff && (
        <div
          className="card overflow-hidden"
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
        >
          <div
            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider"
            style={{ background: "var(--bg-elevated)", borderBottom: "1px solid var(--border-subtle)", color: "var(--text-muted)" }}
          >
            Diff Result
          </div>
          <div id="diff-result" style={{ maxHeight: 480, overflowY: "auto" }}>
            {diff.map((line, i) => (
              <div
                key={i}
                className="flex items-start px-4 py-0.5"
                style={lineStyle(line.type)}
              >
                <span className="w-5 flex-shrink-0 select-none opacity-50 mr-2">
                  {line.type === "added" ? "+" : line.type === "removed" ? "−" : " "}
                </span>
                <span className="flex-1 whitespace-pre-wrap break-all">{line.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
