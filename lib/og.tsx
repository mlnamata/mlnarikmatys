import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE, SITE_URL } from "@/lib/content";
import LogoMark from "@/components/ui/LogoMark";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${PROFILE.name} — ${PROFILE.role}`;

const font = (file: string) => readFile(join(process.cwd(), "assets", "fonts", file));

/**
 * The share card: the name on the left, the M² mark on the right.
 * Landscape 1.91:1 so Facebook, LinkedIn and X show it uncropped.
 */
export async function renderOgImage(line: string) {
  const [medium, semibold] = await Promise.all([
    font("HostGrotesk-500.ttf"),
    font("HostGrotesk-600.ttf"),
  ]);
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
          background: "#F3F5F9",
          color: "#08090C",
          fontFamily: "Host Grotesk",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 148,
              fontWeight: 600,
              letterSpacing: -7,
              lineHeight: 1.05,
            }}
          >
            <span>Matyáš</span>
            <span>Mlnařík.</span>
          </div>
          <div style={{ fontSize: 34, marginTop: 36 }}>{line}</div>
          <div style={{ fontSize: 28, marginTop: 10, color: "#0057FF" }}>{host}</div>
        </div>
        <LogoMark tone="light" style={{ width: 400, height: 400 }} />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Host Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Host Grotesk", data: semibold, weight: 600, style: "normal" },
      ],
    }
  );
}
