import type { Metadata } from "next";
import { FullSite } from "@/components/FullSite";

// Always-available preview of the full site for review while "/" shows the holding page.
export const metadata: Metadata = { robots: { index: false, follow: false }, alternates: { canonical: "/" } };

export default function Preview() {
  return <FullSite />;
}
