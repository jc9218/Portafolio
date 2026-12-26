import { ImageResponse } from "next/og";
import { getSeasonalPalette } from "@/config/seasonal";

export const size = {
  width: 180,
  height: 180,
};

export const revalidate = 3600;
export const contentType = "image/png";

export default function AppleIcon() {
  const palette = getSeasonalPalette();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: palette.background,
          borderRadius: "36px",
          border: `4px solid ${palette.accent}`,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "68px",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: "#ffffff",
          }}
        >
          <span style={{ color: palette.accent, fontSize: "52px" }}>&lt;</span>
          <span>JL</span>
          <span style={{ color: palette.accent, fontSize: "52px" }}>&gt;</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
