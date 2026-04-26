"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, Download, Trash2, ImageIcon, ArrowRight } from "lucide-react";

interface CompressedFile {
  original: File;
  originalSize: number;
  compressedBlob: Blob;
  compressedSize: number;
  previewUrl: string;
  originalUrl: string;
  name: string;
  savings: number;
}

export default function ImageCompressorTool() {
  const [files, setFiles] = useState<CompressedFile[]>([]);
  const [quality, setQuality] = useState(80);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const compressImage = useCallback(
    (file: File): Promise<CompressedFile> => {
      return new Promise((resolve) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d")!;
          ctx.drawImage(img, 0, 0);

          const mimeType =
            file.type === "image/png" ? "image/webp" : file.type;

          canvas.toBlob(
            (blob) => {
              const compressedBlob = blob!;
              const compressedUrl = URL.createObjectURL(compressedBlob);
              resolve({
                original: file,
                originalSize: file.size,
                compressedBlob,
                compressedSize: compressedBlob.size,
                previewUrl: compressedUrl,
                originalUrl: url,
                name: file.name,
                savings: Math.round(
                  ((file.size - compressedBlob.size) / file.size) * 100
                ),
              });
            },
            mimeType,
            quality / 100
          );
        };
        img.src = url;
      });
    },
    [quality]
  );

  const handleFiles = useCallback(
    async (fileList: FileList | File[]) => {
      setProcessing(true);
      const arr = Array.from(fileList).filter((f) =>
        f.type.startsWith("image/")
      );
      const results = await Promise.all(arr.map(compressImage));
      setFiles((prev) => [...prev, ...results]);
      setProcessing(false);
    },
    [compressImage]
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const download = (cf: CompressedFile) => {
    const a = document.createElement("a");
    a.href = cf.previewUrl;
    a.download = `compressed_${cf.name.replace(/\.\w+$/, ".webp")}`;
    a.click();
  };

  const downloadAll = () => files.forEach(download);

  const remove = (i: number) =>
    setFiles((prev) => prev.filter((_, idx) => idx !== i));

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-6">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-48">
          <label
            className="text-xs font-semibold whitespace-nowrap"
            style={{ color: "var(--text-secondary)" }}
          >
            Quality: <span style={{ color: "#a78bfa" }}>{quality}%</span>
          </label>
          <input
            id="quality-slider"
            type="range"
            min={10}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="flex-1"
            style={{ accentColor: "#7c3aed" }}
          />
        </div>
        {files.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              id="compress-clear-all"
              className="btn btn-ghost btn-sm"
              onClick={() => setFiles([])}
            >
              <Trash2 size={13} /> Clear All
            </button>
            <button
              id="compress-download-all"
              className="btn btn-primary btn-sm"
              onClick={downloadAll}
            >
              <Download size={13} /> Download All
            </button>
          </div>
        )}
      </div>

      {/* Drop zone */}
      <div
        id="compress-dropzone"
        className={`rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-4 py-16 cursor-pointer transition-colors duration-200 ${
          dragging ? "border-violet-500 bg-violet-500/5" : ""
        }`}
        style={{
          borderColor: dragging ? "#7c3aed" : "var(--border-muted)",
          background: dragging
            ? "rgba(124,58,237,0.05)"
            : "var(--bg-elevated)",
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          id="compress-file-input"
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
        />

        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)" }}
        >
          {processing ? (
            <div
              className="w-6 h-6 rounded-full border-2 border-t-transparent animate-spin-slow"
              style={{ borderColor: "#06b6d4" }}
            />
          ) : (
            <Upload size={24} color="#06b6d4" />
          )}
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            {processing ? "Processing…" : "Drop images here"}
          </p>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            PNG, JPG, WebP — click to browse or drag & drop
          </p>
        </div>
      </div>

      {/* Results */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
              {files.length} file{files.length !== 1 ? "s" : ""} compressed
            </h3>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>
              Avg saving:{" "}
              <span style={{ color: "#6ee7b7", fontWeight: 700 }}>
                {Math.round(files.reduce((s, f) => s + f.savings, 0) / files.length)}%
              </span>
            </div>
          </div>

          {files.map((cf, i) => (
            <div
              key={i}
              id={`compress-result-${i}`}
              className="card p-4 flex items-center gap-4"
            >
              {/* Preview thumbnail */}
              <div
                className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0"
                style={{ background: "var(--bg-elevated)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cf.previewUrl}
                  alt={cf.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-semibold truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  {cf.name}
                </p>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {formatSize(cf.originalSize)}
                  </span>
                  <ArrowRight size={10} style={{ color: "var(--text-muted)" }} />
                  <span className="text-xs font-semibold" style={{ color: "#6ee7b7" }}>
                    {formatSize(cf.compressedSize)}
                  </span>
                  <span
                    className="badge badge-emerald text-xs"
                    style={{ padding: "2px 8px" }}
                  >
                    -{cf.savings}%
                  </span>
                </div>

                {/* Progress bar */}
                <div
                  className="h-1.5 rounded-full mt-2"
                  style={{ background: "var(--bg-elevated)", overflow: "hidden" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${100 - cf.savings}%`,
                      background: "linear-gradient(90deg, #10b981, #06b6d4)",
                    }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  id={`download-${i}`}
                  onClick={() => download(cf)}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={13} />
                </button>
                <button
                  id={`remove-${i}`}
                  onClick={() => remove(i)}
                  className="btn btn-ghost btn-sm"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state hint */}
      {files.length === 0 && !processing && (
        <div
          className="text-center py-4 flex items-center justify-center gap-2 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <ImageIcon size={14} />
          Supports PNG, JPG, WebP · Runs 100% in your browser
        </div>
      )}
    </div>
  );
}
