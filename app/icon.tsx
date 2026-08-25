import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the signature's initial, drawn as a pen stroke so it needs no font. */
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
          background: "#00a3ff",
          borderRadius: 16,
        }}
      >
        <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
          <path
            d="M7 29c1-9 3-15 5-15s2 8 2.5 14c1-8 3-14 5-14s2.5 7 3 14c1-8 3-14 5.5-14 3 0 4 9 6.5 12"
            stroke="#08090C"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 33c7 2 15 2 24-.5"
            stroke="#08090C"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </div>
    ),
    size
  );
}
