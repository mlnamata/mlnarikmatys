import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE, SITE_URL } from "@/lib/content";
import LogoMark from "@/components/ui/LogoMark";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${PROFILE.name} — ${PROFILE.role}`;

const font = (file: string) => readFile(join(process.cwd(), "assets", "fonts", file));

/**
 * The share card: the name on the left, the M² cube on the right.
 * Landscape 1.91:1 so Facebook, LinkedIn and X show it uncropped.
 */
export async function renderOgImage(line: string) {
  const [anton, inter] = await Promise.all([font("Anton-Regular.ttf"), font("Inter-Medium.ttf")]);
  const host = new URL(SITE_URL).host.replace(/^www\./, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: "#08090C",
          color: "#F3F5F9",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Anton",
              fontSize: 158,
              lineHeight: 1.2,
              textTransform: "uppercase",
            }}
          >
            <span>Matyáš</span>
            <span>Mlnařík</span>
          </div>
          <div style={{ fontSize: 32, marginTop: 24 }}>{line}</div>
          <div style={{ fontSize: 28, marginTop: 10, color: "#00A3FF" }}>{host}</div>
        </div>
        <LogoMark style={{ width: 408, height: 442 }} />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Anton", data: anton, weight: 400, style: "normal" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
      ],
    }
  );
}
