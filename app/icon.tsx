import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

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
          background: "radial-gradient(circle at top, rgba(6,182,212,0.3), #050709 55%)",
          color: "#22d3ee",
          fontSize: 168,
          fontWeight: 700,
          fontFamily: "sans-serif",
          letterSpacing: -8,
        }}
      >
        TF
      </div>
    ),
    {
      ...size,
    }
  );
}
