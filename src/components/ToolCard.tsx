import Link from "next/link";
import { type ElementType } from "react";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";

interface ToolCardProps {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: ElementType;
  color: string;
  isNew?: boolean;
  isPopular?: boolean;
  category: string;
  index?: number;
}

export default function ToolCard({
  id,
  name,
  slug,
  description,
  icon: Icon,
  color,
  isNew,
  isPopular,
  category,
  index = 0,
}: ToolCardProps) {
  const delayClass = [
    "",
    "delay-100",
    "delay-200",
    "delay-300",
    "delay-400",
    "delay-500",
  ][Math.min(index % 6, 5)];

  return (
    <Link
      href={`/tools/${slug}`}
      id={`tool-card-${id}`}
      className={`card card-shine group flex flex-col h-full p-5 animate-fade-up opacity-0 ${delayClass}`}
      style={{ animationFillMode: "forwards", minWidth: 0 }}
    >
      {/* Icon + badges row */}
      <div className="flex items-start justify-between mb-4 gap-2">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `${color}20`,
            border: `1px solid ${color}35`,
          }}
        >
          <Icon size={20} color={color} strokeWidth={1.8} />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap justify-end flex-shrink-0">
          {isNew && (
            <span className="badge badge-violet flex items-center gap-1">
              <Sparkles size={9} />
              New
            </span>
          )}
          {isPopular && (
            <span className="badge badge-cyan flex items-center gap-1">
              <TrendingUp size={9} />
              Popular
            </span>
          )}
        </div>
      </div>

      {/* Content — grows to fill card */}
      <div className="flex-1 min-w-0 space-y-1.5 overflow-hidden">
        <h3
          className="text-sm font-semibold leading-snug transition-colors group-hover:text-violet-400"
          style={{ color: "var(--text-primary)", wordBreak: "break-word" }}
        >
          {name}
        </h3>
        <p
          className="text-xs leading-relaxed truncate-2"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
        </p>
      </div>

      {/* Footer — always at bottom */}
      <div
        className="flex items-center justify-between mt-4 pt-3 flex-shrink-0"
        style={{ borderTop: "1px solid var(--border-subtle)" }}
      >
        <span
          className="text-xs font-medium truncate mr-2"
          style={{ color: "var(--text-muted)" }}
        >
          {category}
        </span>
        <span
          className="flex items-center gap-1 text-xs font-semibold flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
          style={{ color }}
        >
          Open <ArrowRight size={12} />
        </span>
      </div>
    </Link>
  );
}
