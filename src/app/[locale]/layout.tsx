import { notFound } from "next/navigation";
import Script from "next/script";
import type { ReactNode } from "react";

import { cjk, latin } from "@/lib/fonts";
import { isLocale, locales } from "@/lib/locales";
import { createSiteMetadata } from "@/lib/site-metadata";

import "../globals.css";

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<LocaleLayoutProps, "params">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return createSiteMetadata(locale);
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale} className={`${latin.variable} ${cjk.variable}`}>
      <body>
        {children}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-09SQ6EHG7B" />
        <Script id="keima-google-analytics">{`
          window.dataLayer = window.dataLayer || [];
          function gtag() { window.dataLayer.push(arguments); }
          gtag("js", new Date());
          gtag("config", "G-09SQ6EHG7B", {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
        `}</Script>
      </body>
    </html>
  );
}
