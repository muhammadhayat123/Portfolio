import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Muhammad — Software Engineer, Full-Stack Developer and AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/profile-cutout.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(circle at 20% 10%, #1e2a6b 0%, #06070d 55%), #06070d",
          color: "#eef1fb",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 9999, background: "rgba(43,181,168,0.25)", filter: "blur(80px)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 80px", flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", fontSize: 24, color: "#8e9bff", letterSpacing: 4, textTransform: "uppercase" }}>Portfolio</div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, letterSpacing: -4, marginTop: 12 }}>Muhammad</div>
          <div style={{ display: "flex", fontSize: 32, color: "#c9cfe6", marginTop: 8 }}>Full-Stack &amp; AI Software Engineer</div>
          <div style={{ display: "flex", gap: 12, marginTop: 40 }}>
            {["FastAPI", "Next.js", "AI Agents", "PostgreSQL"].map((t) => (
              <div key={t} style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, whiteSpace: "nowrap", lineHeight: 1, padding: "10px 22px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.06)", fontSize: 24 }}>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", paddingRight: 60 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={460} height={460} alt="" style={{ borderRadius: 40 }} />
        </div>
      </div>
    ),
    size,
  );
}
