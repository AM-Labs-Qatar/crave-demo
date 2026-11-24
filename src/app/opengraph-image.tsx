import { ImageResponse } from "next/og";

export const alt = "Crave Holding pickup menus for Float, Aseer Time, and BAG";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#14110f",
          color: "#f5f3f0",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6 }}>CRAVE HOLDING</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Pickup menus</div>
          <div style={{ fontSize: 34, marginTop: 18, color: "#f3e4c4" }}>Float · Aseer Time · BAG</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
