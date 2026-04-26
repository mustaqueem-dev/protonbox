"use client";

import Link from "next/link";
import { useState } from "react";
import { Box, Menu, X, Zap } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      id="navbar"
      className="sticky top-0 z-50 glass-strong"
      style={{ borderBottom: "1px solid var(--border-subtle)" }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          id="navbar-logo"
          className="flex items-center gap-2.5 group"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center relative"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              boxShadow: "0 0 16px rgba(124,58,237,0.5)",
            }}
          >
            <Box size={16} color="#fff" strokeWidth={2.5} />
          </div>
          <span
            className="text-lg font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Proton
            <span className="gradient-text">Box</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/" id="nav-home" className="btn btn-ghost btn-sm">
            Home
          </Link>
          <Link href="/tools" id="nav-tools" className="btn btn-ghost btn-sm">
            All Tools
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            id="nav-github"
            className="btn btn-ghost btn-sm"
          >
            GitHub
          </a>
        </div>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{
              background: "rgba(124,58,237,0.12)",
              color: "#a78bfa",
              border: "1px solid rgba(124,58,237,0.2)",
            }}
          >
            <Zap size={12} />
            18 Tools
          </div>
          <Link href="/tools" id="nav-cta" className="btn btn-primary btn-sm">
            Browse Tools
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          id="navbar-mobile-toggle"
          className="md:hidden btn btn-ghost btn-sm p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="navbar-mobile-menu"
          className="md:hidden px-4 pb-4 flex flex-col gap-2 animate-fade-up"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <Link
            href="/"
            className="btn btn-ghost"
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/tools"
            className="btn btn-ghost"
            onClick={() => setMobileOpen(false)}
          >
            All Tools
          </Link>
          <Link
            href="/tools"
            className="btn btn-primary"
            onClick={() => setMobileOpen(false)}
          >
            Browse Tools
          </Link>
        </div>
      )}
    </header>
  );
}
