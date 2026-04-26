import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ProtonBox — Developer Utility Tools",
    template: "%s | ProtonBox",
  },
  description:
    "A blazing-fast collection of 200+ developer and productivity micro-tools. All free, all instant, no signup required.",
  keywords: [
    "developer tools",
    "utility tools",
    "JSON formatter",
    "image compressor",
    "online tools",
    "free tools",
  ],
  openGraph: {
    title: "ProtonBox — Developer Utility Tools",
    description: "200+ free developer and productivity tools, all in one place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

