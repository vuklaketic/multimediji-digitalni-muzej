import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/space-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "RETROTEKA — Digitalni muzej računarske kulture",
  description: "Računari, igre i uređaji koji su promenili svakodnevicu. Digitalna zbirka retro tehnologije.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr">
      <body>{children}</body>
    </html>
  );
}
