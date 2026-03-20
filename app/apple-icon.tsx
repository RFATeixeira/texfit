import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 38,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(170deg, #112028, #050709)",
          color: "#22d3ee",
          fontSize: 72,
          fontWeight: 700,
          fontFamily: "sans-serif",
          letterSpacing: -3,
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
