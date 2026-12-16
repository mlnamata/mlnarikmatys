import { ImageResponse } from "next/og";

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
        <svg width="140" height="140" viewBox="0 0 40 40" fill="none">
          <path d="M5 33V11h6l5 11 5-11h6v22h-5V20.5l-3.4 8h-5.2l-3.4-8V33z" fill="#F3F5F9" />
          <path
            d="M28.6 9.6c.5-2 2-3.1 3.8-3.1 2 0 3.5 1.3 3.5 3.1 0 1.4-.7 2.4-2 3.6l-4.9 4.3h7.2"
            stroke="#00A3FF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size
  );
}
