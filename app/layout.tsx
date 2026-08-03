import type { Metadata, Viewport } from "next";
import "./globals.css";

const repositoryName = "_dev_Netflix_FullStackEngineer";
const publicBase =
  process.env.NODE_ENV === "production" ? `/${repositoryName}` : "";

export const metadata: Metadata = {
  metadataBase: new URL("https://dsp25scm14k.github.io"),
  title: "Dev Kumar — Full Stack Software Engineer",
  description:
    "Dev Kumar builds responsive product experiences and the secure, observable, low-latency systems behind them.",
  openGraph: {
    title: "Dev Kumar — One experience. Every layer.",
    description:
      "Full stack product engineering across React, TypeScript, GraphQL, Java, .NET, security, data, and observability.",
    type: "website",
    url: `https://dsp25scm14k.github.io/${repositoryName}/`,
    images: [
      {
        url: `${publicBase}/system-flow.png`,
        width: 1536,
        height: 1024,
        alt: "Abstract full stack product system",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Kumar — One experience. Every layer.",
    description:
      "Full stack product engineering across interface, service, trust, data, and operations.",
    images: [`${publicBase}/system-flow.png`],
  },
  icons: {
    icon: `${publicBase}/favicon.svg`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
