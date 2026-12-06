import { site } from "@/content/site";
import { FullSite } from "@/components/FullSite";
import { HoldingPage } from "@/components/HoldingPage";

/** NEXT_PUBLIC_SITE_MODE decides what "/" shows: the holding page (default) or the full site. */
export default function Home() {
  return site.mode === "site" ? <FullSite /> : <HoldingPage />;
}
