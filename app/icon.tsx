import { ImageResponse } from "next/og";
import LogoMark from "@/components/ui/LogoMark";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the m² tile, edge to edge on a transparent background. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <LogoMark style={{ width: 64, height: 64 }} />
      </div>
    ),
    size
  );
}
