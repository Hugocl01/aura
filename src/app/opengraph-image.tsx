/** Imagen Open Graph / Twitter (1200×630) generada en el edge con `next/og`. */
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          background: "linear-gradient(160deg, #4b6cb7 0%, #182848 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            border: "10px solid rgba(255,255,255,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "white" }} />
        </div>
        <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2 }}>Aura</div>
        <div style={{ fontSize: 28, opacity: 0.75, letterSpacing: 2, textTransform: "uppercase" }}>
          El tiempo en tu ubicación, al instante
        </div>
      </div>
    ),
    size,
  );
}
