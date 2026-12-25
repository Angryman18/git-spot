<p align="center">
  <img src="public/gitspot-wordmark.svg" alt="GitSpot" width="260" />
</p>

<p align="center">
  A live profile-view counter for your GitHub README.<br />
  20 badge styles · one line of Markdown · no sign-up
</p>

<p align="center">
  <img src="docs/previews/banner.svg" alt="GitSpot banner badge showing 12,847 profile views" width="520" />
</p>

## Quick start

The easiest way is to use the website:

1. Visit **[gitspot.engine-app.com](https://gitspot.engine-app.com)**.
2. Enter your GitHub username.
3. Choose a style from the gallery.
4. Copy the Markdown or HTML snippet it gives you and paste it into your profile README.

### Markdown

If you'd rather write it by hand, this is the recommended snippet:

```md
![Profile Views](https://gitspot.engine-app.com/api/<GITHUB_USERNAME>)
```

Add `?style=<name>` to use any other style:

```md
![Profile Views](https://gitspot.engine-app.com/api/<GITHUB_USERNAME>?style=neon)
```

Paste it into the `README.md` of your profile repository, the public repository named exactly like your username. It shows at the top of your GitHub profile.

### HTML

Use HTML when you want more control over layout, for example to center the badge:

```html
<p align="center">
  <img src="https://gitspot.engine-app.com/api/<GITHUB_USERNAME>?style=terminal" alt="Profile Views" />
</p>
```

## Styles

Every style is a self-contained SVG. GitHub shows README images in a sandbox that cannot load web fonts, so each one uses fonts that ship with the operating system, and Pixel and LCD draw their digits from shapes. All styles share the same counter, so you can switch at any time without losing your count. An unknown style name falls back to the default card.

The previews below use a sample count of 12,847.

<table>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/aurora.svg" alt="Aurora badge" /><br />
      <b>Aurora</b> (default)<br />
      <code>no parameter</code> · 240 × 110 · System sans
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/flat.svg" alt="Flat badge" /><br />
      <b>Flat</b><br />
      <code>?style=flat</code> · ~100 × 20 · Verdana
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/pill.svg" alt="Pill badge" /><br />
      <b>Pill</b><br />
      <code>?style=pill</code> · ~150 × 36 · Rounded
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/minimal.svg" alt="Minimal badge" /><br />
      <b>Minimal</b><br />
      <code>?style=minimal</code> · 200 × 64 · Light sans
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/terminal.svg" alt="Terminal badge" /><br />
      <b>Terminal</b><br />
      <code>?style=terminal</code> · 320 × 96 · Monospace
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/editorial.svg" alt="Editorial badge" /><br />
      <b>Editorial</b><br />
      <code>?style=editorial</code> · 260 × 130 · Georgia serif
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/neon.svg" alt="Neon badge" /><br />
      <b>Neon</b><br />
      <code>?style=neon</code> · 300 × 110 · Arial Black
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/odometer.svg" alt="Odometer badge" /><br />
      <b>Odometer</b><br />
      <code>?style=odometer</code> · ~240 × 86 · Monospace
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/ring.svg" alt="Ring badge" /><br />
      <b>Ring</b><br />
      <code>?style=ring</code> · 150 × 150 · Rounded
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/banner.svg" alt="Banner badge" /><br />
      <b>Banner</b><br />
      <code>?style=banner</code> · 520 × 160 · System sans
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/glass.svg" alt="Glass badge" /><br />
      <b>Glass</b><br />
      <code>?style=glass</code> · 260 × 110 · System sans
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/retro.svg" alt="Retro badge" /><br />
      <b>Retro</b><br />
      <code>?style=retro</code> · 300 × 120 · Arial Black italic
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/pixel.svg" alt="Pixel badge" /><br />
      <b>Pixel</b><br />
      <code>?style=pixel</code> · ~150 × 96 · Bitmap (drawn)
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/receipt.svg" alt="Receipt badge" /><br />
      <b>Receipt</b><br />
      <code>?style=receipt</code> · 210 × 176 · Monospace
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/stamp.svg" alt="Stamp badge" /><br />
      <b>Stamp</b><br />
      <code>?style=stamp</code> · 160 × 190 · Georgia serif
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/ticket.svg" alt="Ticket badge" /><br />
      <b>Ticket</b><br />
      <code>?style=ticket</code> · 340 × 110 · Slab serif
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/blueprint.svg" alt="Blueprint badge" /><br />
      <b>Blueprint</b><br />
      <code>?style=blueprint</code> · 300 × 120 · Mono outline
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/brutal.svg" alt="Brutal badge" /><br />
      <b>Brutal</b><br />
      <code>?style=brutal</code> · 266 × 106 · Arial Black
    </td>
  </tr>
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/previews/lcd.svg" alt="LCD badge" /><br />
      <b>LCD</b><br />
      <code>?style=lcd</code> · ~200 × 112 · 7-segment (drawn)
    </td>
    <td align="center" valign="bottom">
      <img src="docs/previews/graph.svg" alt="Graph badge" /><br />
      <b>Graph</b><br />
      <code>?style=graph</code> · 300 × 100 · System sans
    </td>
  </tr>
</table>

## How counting works

- **GET `/api/<username>`** returns the badge. Add `?style=<name>` to pick a style.
- Only requests from GitHub's image proxy (`github-camo` User-Agent) add a view. Opening the badge URL in a browser shows the current count without changing it.
- GitHub usernames are case-insensitive, so `Octocat` and `octocat` share one counter.
- A name without a counter is checked against the GitHub API before it gets one, and the answer is cached. Unknown names get a 404 instead of a badge.
- Errors are logged and never reset a count.

## Adding or changing a style

The designs live in `src/lib/badge.js`: each style is a function that returns an SVG string, listed in `STYLES`. After changing one, regenerate the README previews:

```bash
npm run previews
```

This writes one sample SVG per style to `docs/previews/`.

## Credits

Crafted by [Shyam Mahanta](https://github.com/Angryman18).
