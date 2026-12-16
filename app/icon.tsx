import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the M² mark, drawn as paths so it needs no font. */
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
          borderRadius: 16,
        }}
      >
        <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
          {/* Block M, cut like the Anton headlines. */}
          <path
            d="M5 33V11h6l5 11 5-11h6v22h-5V20.5l-3.4 8h-5.2l-3.4-8V33z"
            fill="#F3F5F9"
          />
          {/* The exponent, in brand neon. */}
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
