import rehypeExpressiveCode from "rehype-expressive-code";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import copy from "@iconify-icons/ph/copy";

// Phosphor copy icon for the copy button, matching the site's other icons.
const copySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${copy.width} ${copy.height}">${copy.body}</svg>`;

// Wrapped in a file because Turbopack only accepts MDX plugins by name,
// and these options include a function.
const options = {
  themes: ["vitesse-dark", "vitesse-light"],
  // next-themes puts `dark` or `light` on <html>; follow it, not the OS setting.
  themeCssSelector: (theme) => `.${theme.type}`,
  useDarkModeMediaQuery: false,
  plugins: [pluginLineNumbers()],
  defaultProps: { showLineNumbers: false },
  styleOverrides: {
    // `{4}` marks render red: in this blog they point at errors.
    textMarkers: { markHue: "25" },
    frames: { copyIcon: `url("data:image/svg+xml,${encodeURIComponent(copySvg)}")` },
  },
};

export default function rehypeCode() {
  return rehypeExpressiveCode.call(this, options);
}
