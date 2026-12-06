import type { Metadata } from "next";
import { HoldingPage } from "@/components/HoldingPage";

export const metadata: Metadata = { robots: { index: false, follow: false }, alternates: { canonical: "/" } };

export default function Holding() {
  return <HoldingPage />;
}
