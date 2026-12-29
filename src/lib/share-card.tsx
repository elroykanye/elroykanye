import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "./site";

// Fontsource 5.3.2, Latin WOFF. Keep the OFL notices alongside the fonts.
const fontDir = join(process.cwd(), "src/lib/share-fonts");
const ink = "#171814";
const clay = "#ad4d2a";
const mono = { fontFamily: "Plex", fontSize: 25, letterSpacing: 2 };

export async function shareCard(title: string, section: string, detail: string) {
  const [heading, label] = await Promise.all([
    readFile(join(fontDir, "manrope.woff")),
    readFile(join(fontDir, "ibm-plex-mono.woff")),
  ]);
  const fontSize = title.length <= 24 ? 102 : title.length <= 55 ? 78 : title.length <= 82 ? 67 : 55;

  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      backgroundColor: "#f2ebdd", color: ink, padding: "56px 72px",
      fontFamily: "Manrope", justifyContent: "space-between",
    }}>
      <div style={{ display: "flex", alignItems: "center", ...mono }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 64, height: 64, backgroundColor: ink, color: "#c8df37", marginRight: 22,
          fontSize: 30, letterSpacing: 0,
        }}>EK</div>
        <span>{siteConfig.name.toUpperCase()}</span>
        <span style={{ marginLeft: "auto", letterSpacing: 0, color: "#655f54" }}>{new URL(siteConfig.url).hostname}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ ...mono, color: clay, marginBottom: 20 }}>{section.toUpperCase()}</div>
        <div style={{ fontWeight: 700, fontSize, lineHeight: 1.12, letterSpacing: -2.5 }}>{title}</div>
      </div>
      <div style={{
        display: "flex", alignItems: "center", borderTop: "2px solid #b4ab9b",
        paddingTop: 22, ...mono, letterSpacing: 0, color: "#214e3d",
      }}>
        <span>{detail}</span>
        <div style={{ display: "flex", marginLeft: "auto" }}>
          {["#214e3d", clay, "#c8df37"].map(color => (
            <div key={color} style={{ width: 38, height: 18, backgroundColor: color }} />
          ))}
        </div>
      </div>
    </div>,
    {
      width: 1200, height: 630,
      fonts: [
        { name: "Manrope", data: heading, weight: 700 },
        { name: "Plex", data: label, weight: 400 },
      ],
    },
  );
}
