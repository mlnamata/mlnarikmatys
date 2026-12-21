import { ImageResponse } from "next/og";
import LogoMark from "@/components/ui/LogoMark";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the M² mark on the night tile. */
export default function Icon() {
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
          borderRadius: 14,
        }}
      >
        <LogoMark style={{ width: 58, height: 48 }} />
      </div>
    ),
    size
  );
}
