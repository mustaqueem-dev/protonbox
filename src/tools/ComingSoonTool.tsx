import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";

export default function ComingSoonTool() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6"
        style={{
          background: "rgba(124,58,237,0.12)",
          border: "1px solid rgba(124,58,237,0.25)",
        }}
      >
        <Clock size={36} color="#a78bfa" strokeWidth={1.5} />
      </div>

      <h2
        className="text-2xl font-bold mb-3"
        style={{ color: "var(--text-primary)" }}
      >
        Coming Soon
      </h2>
      <p
        className="text-sm max-w-sm mb-8 leading-relaxed"
        style={{ color: "var(--text-secondary)" }}
      >
        This tool is part of our 200+ tool roadmap and is currently being
        crafted. Check back soon!
      </p>

      <Link href="/tools" className="btn btn-secondary btn-sm">
        <ArrowLeft size={14} />
        Browse available tools
      </Link>
    </div>
  );
}
