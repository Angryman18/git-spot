import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { generateSVG } from "@/lib/badge";

export const alt = "GitSpot: GitHub Profile View Widget";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COUNT = 12847;
const SCALE = 0.95; // all three badges share one scale so they keep their real proportions

// The renderer can't draw <text> inside an embedded SVG, so each badge's labels are laid
// over it: [text, x, baseline y, size, weight, letter-spacing, colour, anchor] in badge units.
const BADGES = [
  {
    style: "banner",
    font: "Geist",
    labels: [
      ["PROFILE VIEWS", 60, 41, 12, 700, 3, "#a5b4fc"],
      ["LIVE", 454, 40.5, 11, 700, 1.5, "#6ee7b7"],
      [COUNT.toLocaleString("en-US"), 30, 112, 68, 700, -1.5, "#f8fafc"],
    ],
  },
  { style: "pixel", font: "Geist", labels: [] }, // drawn entirely from rects
  {
    style: "ticket",
    font: "Roboto Slab",
    labels: [
      ["ADMIT EVERYONE", 22, 30, 10, 700, 3, "#7c2d12"],
      [COUNT.toLocaleString("en-US"), 22, 78, 40, 700, 0, "#431407"],
      ["PROFILE VIEWS · ALL SEATS", 22, 96, 9, 400, 2, "#7c2d12"],
      ["NO.", 295, 40, 9, 400, 2, "#fed7aa", "middle"],
      ["001", 295, 66, 20, 700, 0, "#fff7ed", "middle"],
      ["GITHUB", 295, 86, 8, 400, 2, "#fed7aa", "middle"],
    ],
  },
];

// Google Fonts TTF; falls back to the default font if the fetch fails
async function loadFont(family, weight) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&display=swap`,
        { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1)" } }, // old UA gets a TTF url
      )
    ).text();
    const url = css.match(
      /src: url\((.+?)\) format\('(?:truetype|opentype)'\)/,
    )?.[1];
    if (!url) return null;
    const data = await (await fetch(url)).arrayBuffer();
    return { name: family, data, style: "normal", weight };
  } catch {
    return null;
  }
}

const toSrc = (svg) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

function Badge({ style, font, labels }) {
  const svg = generateSVG(COUNT, style);
  const [, w, h] = svg.match(/width="(\d+)" height="(\d+)"/).map(Number);
  const s = SCALE;

  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: w * s,
        height: h * s,
      }}
    >
      <img src={toSrc(svg)} width={w * s} height={h * s} alt="" />
      {labels.map(([text, x, y, size, weight, ls, color, anchor]) => (
        <span
          key={text}
          style={{
            position: "absolute",
            top: (y - size * 0.93) * s,
            ...(anchor === "middle"
              ? { left: (x - 60) * s, width: 120 * s, justifyContent: "center" }
              : { left: x * s }),
            display: "flex",
            fontFamily: font,
            fontSize: size * s,
            fontWeight: weight,
            letterSpacing: ls * s,
            lineHeight: 1,
            color,
          }}
        >
          {text}
        </span>
      ))}
    </div>
  );
}

export default async function Image() {
  const [logo, ...fonts] = await Promise.all([
    readFile(join(process.cwd(), "src/app/icon.svg"), "utf8"),
    loadFont("Geist", 400),
    loadFont("Geist", 700),
    loadFont("Roboto Slab", 400),
    loadFont("Roboto Slab", 700),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "44px 60px 48px",
        background: "#05060b",
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(232,121,249,0.28), transparent 45%), radial-gradient(circle at 10% 90%, rgba(56,189,248,0.25), transparent 50%)",
        color: "#eef1f8",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <img src={toSrc(logo)} width={56} height={56} alt="" />
        <span
          style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em" }}
        >
          GitSpot
        </span>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 72,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}
      >
        <span>GitHub&nbsp;</span>
        <span
          style={{
            backgroundImage:
              "linear-gradient(100deg, #38bdf8 0%, #818cf8 45%, #e879f9 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Profile View Widget
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {BADGES.map((b) => (
          <Badge key={b.style} {...b} />
        ))}
      </div>

      <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em" }}>
        Choose from 20 more templates
      </span>
    </div>,
    { ...size, fonts: fonts.filter(Boolean) },
  );
}
