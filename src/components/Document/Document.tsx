import type { ReactNode } from "react";
import type { Locale } from "@/content/i18n";
import { geistMono, geistSans } from "@/lib/fonts";
import { personJsonLd } from "@/lib/metadata";
import "@/app/globals.css";

type DocumentProps = { locale: Locale; children: ReactNode };

/** The <html> shell shared by the French and English root layouts. */
export function Document({ locale, children }: DocumentProps) {
  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
      </body>
    </html>
  );
}
