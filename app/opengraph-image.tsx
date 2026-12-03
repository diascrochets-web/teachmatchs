import { ImageResponse } from "next/og";

export const alt = "TeachMatchs — find teaching jobs and schools across Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "84px", color: "white", background: "linear-gradient(135deg, #061c3b 0%, #064b83 62%, #1683c4 100%)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: 29, fontWeight: 700, letterSpacing: "-1px" }}>
        <div style={{ width: 54, height: 54, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff", color: "#064b83", fontSize: 29 }}>T</div>
        TeachMatchs
      </div>
      <div style={{ marginTop: 72, fontSize: 72, lineHeight: 1.05, fontWeight: 700, letterSpacing: "-3px", maxWidth: 940 }}>Find your next classroom.</div>
      <div style={{ marginTop: 26, fontSize: 30, color: "#d6eaff" }}>Teaching jobs and verified schools across Nigeria</div>
    </div>,
    size,
  );
}
