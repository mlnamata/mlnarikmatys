import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PHOTO, PROFILE, SITE_URL } from "@/lib/content";
import LogoMark from "@/components/ui/LogoMark";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${PROFILE.name} — ${PROFILE.role}`;

const read = (...p: string[]) => readFile(join(process.cwd(), ...p));

/**
 * The share card: M², the name and the role on the left; the portrait sits
 * behind on the right, dimmed and in black and white, so it supports the name
 * instead of leading. Landscape 1.91:1 so Facebook, LinkedIn and X show it uncropped.
 */
export async function renderOgImage(eyebrow: string) {
  const [anton, inter, photo] = await Promise.all([
    read("assets", "fonts", "Anton-Regular.ttf"),
    read("assets", "fonts", "Inter-Medium.ttf"),
    read("public", PHOTO.src),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const host = new URL(SITE_URL).host.replace(/^www\./, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#08090C",
          color: "#F3F5F9",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
          }}
        >
          <LogoMark style={{ width: 84, height: 84 }} />

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 22,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "#8E95A3",
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Anton",
                fontSize: 104,
                lineHeight: 1.18,
                textTransform: "uppercase",
                marginTop: 14,
              }}
            >
              <span>Matyáš</span>
              <span style={{ color: "#00A3FF" }}>Mlnařík</span>
            </div>
            <div style={{ fontSize: 30, color: "#F3F5F9", marginTop: 22 }}>{PROFILE.role}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", fontSize: 22, color: "#8E95A3" }}>
            <div style={{ width: 48, height: 3, background: "#00A3FF", marginRight: 16 }} />
            {host}
          </div>
        </div>

        <div style={{ display: "flex", width: 450, height: "100%", position: "relative" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt=""
            width={450}
            height={630}
            style={{ width: 450, height: 630, objectFit: "cover", opacity: 0.22, filter: "grayscale(1)" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, #08090C 0%, rgba(8,9,12,0.4) 45%, rgba(0,163,255,0.08) 100%)",
            }}
          />
        </div>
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
