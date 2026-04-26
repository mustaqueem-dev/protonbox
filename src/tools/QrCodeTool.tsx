"use client";

import { useState, useRef, useEffect } from "react";
import { Download, Copy, Check } from "lucide-react";

const QR_COLORS = ["#7c3aed", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#000000"];

export default function QrCodeTool() {
  const [text, setText]   = useState("https://protonbox.dev");
  const [size, setSize]   = useState(256);
  const [color, setColor] = useState("#7c3aed");
  const [bg, setBg]       = useState("#ffffff");
  const [copied, setCopied] = useState(false);
  const canvasRef           = useRef<HTMLCanvasElement>(null);
  const [qrLoaded, setQrLoaded] = useState(false);

  // Dynamically import qrcode library
  useEffect(() => {
    import("qrcode").then(() => setQrLoaded(true)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!qrLoaded || !text.trim() || !canvasRef.current) return;
    import("qrcode").then((QRCode) => {
      QRCode.toCanvas(canvasRef.current!, text, {
        width: size,
        color: { dark: color, light: bg },
        margin: 2,
        errorCorrectionLevel: "H",
      });
    });
  }, [text, size, color, bg, qrLoaded]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "qrcode.png";
    a.click();
  };

  const copyDataUrl = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              Content
            </label>
            <textarea
              id="qr-input"
              className="input textarea"
              style={{ minHeight: 100 }}
              placeholder="URL, text, Wi-Fi password, contact info…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                Size
              </label>
              <span className="text-xs font-bold gradient-text">{size}px</span>
            </div>
            <input
              id="qr-size"
              type="range"
              min={128}
              max={512}
              step={32}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full"
              style={{ accentColor: "#7c3aed" }}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              QR Color
            </label>
            <div className="flex flex-wrap gap-2">
              {QR_COLORS.map((c) => (
                <button
                  key={c}
                  id={`qr-color-${c.replace("#", "")}`}
                  className="w-9 h-9 rounded-xl transition-transform hover:scale-110"
                  style={{
                    background: c,
                    border: color === c ? "2px solid white" : "2px solid transparent",
                    boxShadow: color === c ? `0 0 0 2px ${c}` : "none",
                  }}
                  onClick={() => setColor(c)}
                />
              ))}
              <input
                id="qr-color-custom"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-9 h-9 rounded-xl cursor-pointer border-0 p-0.5"
                style={{ background: "var(--bg-elevated)" }}
                title="Custom color"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              Background
            </label>
            <div className="flex items-center gap-3">
              <input
                id="qr-bg"
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer"
              />
              <div className="flex gap-2">
                {["#ffffff", "#000000", "#0f1117"].map((c) => (
                  <button
                    key={c}
                    id={`qr-bg-${c.replace("#", "")}`}
                    className="w-8 h-8 rounded-lg border-2"
                    style={{
                      background: c,
                      borderColor: bg === c ? "#7c3aed" : "var(--border-muted)",
                    }}
                    onClick={() => setBg(c)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="flex flex-col items-center gap-5">
          <div
            className="card p-4 flex items-center justify-center"
            style={{ minWidth: 280, minHeight: 280 }}
          >
            {!qrLoaded ? (
              <div className="text-sm" style={{ color: "var(--text-muted)" }}>
                Loading QR engine…
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                id="qr-canvas"
                className="rounded-xl max-w-full"
                style={{ imageRendering: "pixelated" }}
              />
            )}
          </div>

          <div className="flex gap-3">
            <button id="qr-download" onClick={download} className="btn btn-primary">
              <Download size={16} /> Download PNG
            </button>
            <button id="qr-copy-img" onClick={copyDataUrl} className="btn btn-secondary btn-sm">
              {copied ? <Check size={14} style={{ color: "#6ee7b7" }} /> : <Copy size={14} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
