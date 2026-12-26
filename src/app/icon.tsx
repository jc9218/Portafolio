import { ImageResponse } from "next/og";
import { getSeasonalPalette } from "@/config/seasonal";

export const size = {
  width: 64,
  height: 64,
};

export const revalidate = 3600;
export const contentType = "image/png";

export default function AppIcon() {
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
          borderRadius: "14px",
          border: `3px solid ${palette.accent}`,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2px",
            fontSize: "24px",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: "#ffffff",
          }}
        >
          <span style={{ color: palette.accent, fontSize: "20px" }}>&lt;</span>
          <span>JL</span>
          <span style={{ color: palette.accent, fontSize: "20px" }}>&gt;</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
