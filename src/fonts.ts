import { continueRender, delayRender, staticFile } from "remotion";

/**
 * Google Fonts "Noto Serif Tamil" + "Plus Jakarta Sans", bundled locally in
 * public/fonts (from @fontsource, SIL OFL) so renders never depend on the network.
 */
export const TAMIL = "Noto Serif Tamil";
export const SANS = "Plus Jakarta Sans";

const TAMIL_RANGE = "U+0964-0965,U+0B82-0BFA,U+200C-200D,U+20B9,U+25CC";
const LATIN_RANGE =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";

type Face = { family: string; file: string; weight: string; range: string };

const faces: Face[] = [
  ...["400", "600", "700", "800"].flatMap((w) => [
    { family: TAMIL, file: `noto-serif-tamil-tamil-${w}-normal.woff2`, weight: w, range: TAMIL_RANGE },
    { family: TAMIL, file: `noto-serif-tamil-latin-${w}-normal.woff2`, weight: w, range: LATIN_RANGE },
  ]),
  ...["400", "500", "600", "700"].map((w) => ({
    family: SANS,
    file: `plus-jakarta-sans-latin-${w}-normal.woff2`,
    weight: w,
    range: LATIN_RANGE,
  })),
];

if (typeof document !== "undefined") {
  const handle = delayRender("Loading local fonts");
  Promise.all(
    faces.map(async (f) => {
      const face = new FontFace(f.family, `url(${staticFile(`fonts/${f.file}`)}) format("woff2")`, {
        weight: f.weight,
        style: "normal",
        unicodeRange: f.range,
      });
      await face.load();
      document.fonts.add(face);
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
}
