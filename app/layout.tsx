import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-617234c8.vercel.app"),
  title: "Comprendre les Cellules Canc?reuses ? Pr?sentation ?ducative",
  description:
    "Une ressource p?dagogique claire et interactive pour comprendre les cellules canc?reuses, leurs caract?ristiques, le d?pistage et les traitements.",
  keywords: [
    "cancer",
    "cellules canc?reuses",
    "?ducation",
    "biologie",
    "pr?vention",
    "traitements du cancer"
  ],
  openGraph: {
    title: "Comprendre les Cellules Canc?reuses ? Pr?sentation ?ducative",
    description:
      "Une ressource p?dagogique claire et interactive pour comprendre les cellules canc?reuses.",
    url: "https://agentic-617234c8.vercel.app",
    siteName: "Comprendre les Cellules Canc?reuses",
    type: "website",
    locale: "fr_FR"
  },
  twitter: {
    card: "summary_large_image",
    title: "Comprendre les Cellules Canc?reuses ? Pr?sentation ?ducative",
    description:
      "Ressource p?dagogique claire sur les cellules canc?reuses, le d?pistage et les traitements."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}

