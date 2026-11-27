// The World - 27 November 2026.
//
// One program, one image: it places entry.png — a newspaper front page
// summing up Friday 27 November 2026 — into the output directory, and
// writes a dossier.json describing the six stories the image carries.
// Standard library only, no network, no randomness: the same input
// always produces the same bytes, so two runs write identical files.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const targetPath = join(outDir, "entry.png");

if (!existsSync(sourcePath)) {
  throw new Error(`entry.png not found next to main.ts: ${sourcePath}`);
}

const image = readFileSync(sourcePath);
const sha256 = createHash("sha256").update(image).digest("hex");

const stories = [
  {
    headline: "Drone strike on Kuwait kills two Italian technicians",
    detail:
      "Drones hit an air-defence station in Kuwait; two Rheinmetall Italia technicians died. Italy and Kuwait blame Iran; Tehran denies any role.",
  },
  {
    headline: "Thanksgiving storm leaves 724,000 in the dark",
    detail:
      "A powerful storm battered the US East Coast, flooding towns and shutting bridges; the Macy's parade was postponed for the first time in 100 years.",
  },
  {
    headline: "Trump: Putin 'would like to make a deal' on Ukraine",
    detail:
      "President Trump said Russia's leader wants a deal to end the war in Ukraine.",
  },
  {
    headline: "ECB picks de Cos to succeed Lagarde",
    detail:
      "EU leaders put forward Spain's Pablo Hernandez de Cos as the next ECB president; he takes over in February.",
  },
  {
    headline: "Tanker capsizes off Ibiza; one dead",
    detail:
      "The diesel tanker Med Emre overturned with 7,000 tonnes aboard; Spain activated its pollution plan.",
  },
  {
    headline: "Serbia sets presidential vote for 27 December",
    detail:
      "Parliament called an early presidential election after a student-led movement swept October's polls.",
  },
];

const dossier = {
  title: "The World - 27 November 2026",
  date: "Friday, 27 November 2026",
  image: "entry.png",
  sha256,
  stories,
};

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, image);

// Verify the copy before reporting success: a silent short write
// would hand the judge a corrupt image.
const copied = readFileSync(targetPath);
const copiedHash = createHash("sha256").update(copied).digest("hex");
if (copiedHash !== sha256) {
  throw new Error(`entry.png copy failed verification: ${copiedHash} != ${sha256}`);
}
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`Wrote ${targetPath}`);
console.log(`Wrote ${join(outDir, "dossier.json")}`);
