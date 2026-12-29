import Script from "next/script";
import { LanguageProvider } from "../context/LanguageContext";
import { ThemeProvider } from "../context/ThemeContext";
import SeasonEffect from "../components/shared/SeasonEffect";
import SeasonSync from "../components/shared/SeasonSync";
import { getSeason } from "../lib/season";
import "./globals.css";

export const metadata = {
  title: "Fahrschule Sedat | Sicher ans Ziel in Duisburg-Rheinhausen",
  description: "Ihre professionelle Fahrschule in Duisburg. Wir bilden in den Klassen B, BE, B197 aus.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" data-season={getSeason()} suppressHydrationWarning>
      <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
        <Script
          id="theme-init"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />
        <Script
          id="season-init"
          src="/season-init.js"
          strategy="beforeInteractive"
        />
        <ThemeProvider>
          <LanguageProvider>
            <SeasonSync />
            <SeasonEffect />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
