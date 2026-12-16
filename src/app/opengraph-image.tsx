import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px",
          backgroundColor: "#0B0D11",
          color: "#F3F4F6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              border: "1px solid #323949",
              backgroundColor: "#151922",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#34D399",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            SK
          </div>
          <span style={{ fontSize: "24px", color: "#A8B7C9" }}>
            VELANTURE · Digital Development Studio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: "1000px",
            }}
          >
            Your vision. The right technology. Built with purpose.
          </div>
          <div style={{ fontSize: "24px", color: "#4263EB" }}>
            Websites · Full-Stack Applications · APIs · Cloud &amp; Databases
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
