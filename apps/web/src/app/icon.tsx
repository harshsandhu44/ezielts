import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// ponytail: --primary / --primary-foreground hardcoded — a generated PNG can't
// read CSS variables. Re-derive from globals.css if the brand colour changes.
const BRAND = "#1447e6";
const INTERIOR = "#ffffff";

export default async function Icon() {
  const font = await readFile(
    join(process.cwd(), "src/app/SpaceGrotesk-Bold.ttf"),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          boxSizing: "border-box",
          borderRadius: "50%",
          border: `5px solid ${BRAND}`,
          background: INTERIOR,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: BRAND,
          fontFamily: "Space Grotesk",
          fontSize: 34,
          lineHeight: 1,
        }}
      >
        E
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: font, weight: 700, style: "normal" },
      ],
    },
  );
}
