import { ImageResponse } from "next/og";
import LogoMark from "@/components/ui/LogoMark";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

/** Favicon: the mark on black, so its white square also shows in light tab bars. */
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
          borderRadius: 20,
        }}
      >
        <LogoMark style={{ width: 72, height: 72 }} />
      </div>
    ),
    size
  );
}
