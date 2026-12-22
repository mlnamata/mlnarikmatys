import { ImageResponse } from "next/og";
import LogoMark from "@/components/ui/LogoMark";
import { MARK_GRADIENT } from "@/lib/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Home-screen icon for iOS: the gradient fills the whole square because iOS
 * rounds the corners itself; only the glyph is drawn on top.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: `linear-gradient(135deg, ${MARK_GRADIENT[0]} 0%, ${MARK_GRADIENT[1]} 55%, ${MARK_GRADIENT[2]} 100%)`,
        }}
      >
        <LogoMark tile={false} style={{ width: 180, height: 180 }} />
      </div>
    ),
    size
  );
}
