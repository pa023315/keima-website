import type { ReactNode } from "react";

import { cjk, latin } from "@/lib/fonts";
import { createSiteMetadata } from "@/lib/site-metadata";

import "../globals.css";

export const metadata = createSiteMetadata("zh-TW");

export default function EntryLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-TW" className={`${latin.variable} ${cjk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
