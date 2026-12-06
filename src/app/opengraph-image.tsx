import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { seo, site } from "@/content/site";

export const dynamic = "force-static";
export const alt = seo.ogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded social card, rendered at build time. Cormorant Garamond is OFL-licensed (src/assets/fonts/OFL.txt).
export default async function OgImage() {
  const serif = await readFile(join(process.cwd(), "src/assets/fonts/CormorantGaramond-Medium.woff"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#141B19",
          color: "#F4F1E9",
          fontFamily: "Cormorant",
        }}
      >
        <div style={{ fontSize: 168, lineHeight: 1, letterSpacing: 2 }}>G981</div>
        <div style={{ fontSize: 30, letterSpacing: 22, marginTop: 18, paddingLeft: 22 }}>VENTURES</div>
        <div style={{ width: 48, height: 1, background: "#C5B99B", marginTop: 56 }} />
        <div style={{ fontSize: 40, fontStyle: "normal", marginTop: 44, color: "#C5B99B" }}>{site.motto}</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant", data: serif, weight: 500, style: "normal" }] },
  );
}
