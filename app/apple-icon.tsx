import { ImageResponse } from "next/og";
import LogoMark from "@/components/ui/LogoMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iOS: the M² mark, full bleed (iOS rounds the corners). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08090C",
        }}
      >
        <LogoMark style={{ width: 132, height: 110 }} />
      </div>
    ),
    size
  );
}
