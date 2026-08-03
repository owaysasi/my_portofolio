import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 55%, #22D3EE 100%)",
          borderRadius: "22%",
          color: "#ffffff",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "Arial, Helvetica, sans-serif",
          letterSpacing: -1,
        }}
      >
        OO
      </div>
    ),
    { ...size },
  );
}
