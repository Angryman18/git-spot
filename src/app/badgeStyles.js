import { DEFAULT_STYLE, STYLES, generateSVG } from "@/lib/badge";

// previews come from the real generator with a sample count, so they never drift
export const SAMPLE_STYLES = STYLES.map(({ id, name, size, font }) => ({
  id,
  name,
  size,
  font,
  src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(generateSVG(12847, id))}`,
}));

export { DEFAULT_STYLE };

export const badgeUrl = (base, username, style) =>
  `${base}/api/${username}${style && style !== DEFAULT_STYLE ? `?style=${style}` : ""}`;
