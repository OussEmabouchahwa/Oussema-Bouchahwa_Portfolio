import type { ReactNode } from "react";
import { Document } from "@/components/Document/Document";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr");

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return <Document locale="fr">{children}</Document>;
}
