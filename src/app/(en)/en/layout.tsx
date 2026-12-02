import type { ReactNode } from "react";
import { Document } from "@/components/Document/Document";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
