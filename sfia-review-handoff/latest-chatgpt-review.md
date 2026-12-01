# SFIA v2.6 — Review Pack FULL

Date : 1er décembre 2026
GO : Morris explicite, finalisation du cycle A
Décisions : D1 Inter locale, D2 shell partagé, D3 largeur desktop 246 CSS px, D4 qualification puis consultation Chantiers360
Profil : Critical
Branche : `sfia/next-ml5-integrated-delivery-20261123`

## 1. Verdict

SHARED VISUAL FOUNDATIONS VERIFIED — READY FOR MORRIS DEV REVIEW.

A0, A1, A2, A3 et A4 sont satisfaits. Le contrôle post-publication de Chantiers360 est satisfait.

## 2. Git

Base `0e9179b7a26c6ecda6a2b252ccd250a6c8db9178`, tree `b974fc1c6613f2dac35c8fd3498db7adb57fcebe`.
Publication `63ee33fcca1349894501edb82e57fe359b163a58`, tree `e3ae4c0617691e4cfb7c3c9fc4c8f9968339ec9d`.
Distant vérifié : `origin/sfia/next-ml5-integrated-delivery-20261123` est `63ee33fc`. Fast-forward depuis `0e9179b7`.
Main `997897fd7cf914771e7d08e8030dc7123fab7d25`. La roadmap de main reste en retrait de ce candidat.
Handoff précédent `db4de793fd00fd0e0e0b70919318f523a5b678ad`, blob `651d8d9677ca8a46d105abd9eab2986246c564c5`.
Les travaux D1/D2 locaux ont été repris, pas recommencés. Aucun reset.

## 3. A0 — Captures

Le contrôle ajouté est `src/lib/visual-capture-integrity.ts`, appelé par `scripts/visual-capture-check.ts`. Il vérifie le viewport 1680 × 970, le DPR 1, les dimensions PNG et refuse une copie de plus de 90 % des 523 colonnes de gauche. Deux captures successives, animations arrêtées, sont identiques.

Preuve qualification, inspection, SHA-256 `fcec8dcb35f5cef5cf4bb07ee39f8b106b7e51d01d8a8b8f1dcf5e1ec6439451`, ratio de copie 0,253. Les deux fichiers sont identiques.

## 4. A1 — Inter

Inter 4.1, tag `v4.1`, SIL OFL 1.1, `next/font/local` au layout racine. Le fichier distant publié contient bien `localFont`.
Fichiers SHA-256 :
- `InterVariable.woff2` `693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3`, blob Git `5a8d3e72ad7ffb62af3b146e1b1f54ab5813a212`
- `InterVariable-Italic.woff2` `e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a`, blob Git `b3530f3f5269165314114a9e1c2f129e20fddcbd`
- `OFL.txt` `262481e844521b326f5ecd053e59b98c8b2da78c8ee1bdbb6e8174305e54935a`, blob Git `9b2ca37b3ffc77391d8b2ebef4a974ef32bf46ea`

Sur le runtime DEV, le titre est rendu par `Inter Variable`, police custom, et les seules requêtes vont vers `127.0.0.1:3100`. La version binaire utilisée par Figma reste non établie.

## 5. A2 — Shell et D3

D3, validée par Morris le 1er décembre 2026, remplace les largeurs F1 de 240 et 244 px. Les quatre variantes desktop mesurent 246 CSS px. La sélection des variantes n'est pas modifiée. Les libellés « Documents Nora » et « Sources Git » sont conservés.

Contrat L2 du shell, frame 12.17 `1554:1893`, fichier `itgvCulInEnFY6DvgIegvP` :

| Élément | Nœud | Rectangle natif | Runtime | Propriétaire |
| --- | --- | --- | --- | --- |
| Rail | `1554:1894` | 0,0 246×970 | 0,0 246×970 `#0c101a` | `studio-rail.ts`, `.studio-rail` |
| Bandeau | `1554:1896` | 246,0 1434×70 | 246,0 1434×70 `#0b101b` | `.project-space-header--breadcrumb-only` |
| Fil d'Ariane, texte | `1554:1897` | 285, 27,5, 239×15 | 284, 27, 239,09×15, 12 px, graisse 500, `#a3b0c7` | `.project-space-breadcrumb` |
| Badge | `1554:1898` | 1534, 28,5, 107×13 | 1535,48, 28, 106,52×13, 11 px, graisse 600, `#7477ed` | `.project-space-badge` |
| Item actif | contenu du rail | largeur 214, hauteur 42 | 16, 635,77, 213×42, `#292e5d` | `.studio-rail-nav-item.is-active` |

Les écarts sont au plus de 2 CSS px. Le sélecteur `.project-space-breadcrumb` mesure la barre entière, 1358 px, parce qu'elle répartit le texte et le badge. Le texte lui-même mesure 239 px. C'est la différence entre `measurements.json` et `variants.json` du cycle précédent : le premier mesurait les boîtes avant le line-height, le second mesurait après, et les bandeaux conversation et projet ne sont pas le bandeau affleurant de 12.17.

Les autres variantes gardent leurs responsabilités. Leur largeur desktop est désormais celle de D3, pas celle du texte F1 du 7 novembre 2026.

## 6. A3 — Surfaces et Chantiers360

Sur le serveur isolé `127.0.0.1:3101`, base `sfia_next_e2e`, providers `cursor=SCRIPTED github=SCRIPTED` :

- Portefeuille réel, variante personnel, rail 246×970, focus clavier sur `portfolio-new-prep`.
- Mobile 390 px : navigation basse visible, rail desktop masqué.
- Projet créé `proj_ed2e256a-4147-484f-b364-103a3ecc2adb` : conversation, projet et inspection, un rail, 246 px.
- La route de qualification répond 404 sur ce serveur.

Le test Playwright historique `ux004` a passé le contrôle clavier. Son contrôle desktop s'arrête sur le texte « Préparations ouvertes », absent de la page actuelle, après avoir déjà vérifié le rail à 246 px. Deux essais suivants ont échoué sur un clic de connexion instable. Le contrôle dédié ci-dessus couvre les quatre surfaces réelles.

Après publication, Chantiers360 sur `http://127.0.0.1:3100` affiche la tentative `efx_33074063`, « Réalisation terminée », « Documents Nora », « Sources Git » et les phrases déjà connues sur l'accès courant et l'instant exact. Aucune reprise n'a été cliquée. Rail inspection 246×970, police Inter Variable. Capture reproductible, SHA-256 `c62d0631979bde81f9d76166adab4f7a2b13596141c17b34185289ee6694088d`.

## 7. A4 — Tests

- Vitest : capture 3, police 1, isolation 5, rail 13, projection 7. 29 tests PASS.
- ESLint des fichiers touchés : PASS. Le build Next signale des avertissements préexistants.
- TypeScript : 16 diagnostics historiques, aucun nouveau.
- `git diff --check` : PASS.
- Build qualification `.next-e2e` : PASS, BUILD_ID `Vinf9oS0LzmPFSKVn1y36`.
- Build nominal `.next` : PASS, BUILD_ID `o1_lCQPp8K-GHlyVYUTKX`.
- CI NOT RUN — BY MANDATE.

Fake / Real : les surfaces isolées utilisent la fixture et la base `sfia_next_e2e`. Chantiers360 est une consultation de données historiques, pas une nouvelle preuve LIVE. DETERMINISTIC PROVEN n'est pas READY FOR REAL.

## 8. Runtime

DEV `http://127.0.0.1:3100`, PID 94463, BUILD_ID `o1_lCQPp8K-GHlyVYUTKX`, source `63ee33fcca1349894501edb82e57fe359b163a58`, tree `e3ae4c0617691e4cfb7c3c9fc4c8f9968339ec9d`.
Mode `cursor=LIVE github=REAL lane=DEV`.
Schéma code `031_realization_continuity_operations`. Aucune migration.
La route `/projects/visual-reference` répond 404.
RECETTE inchangée : PID 68594, `http://127.0.0.1:3200`, login 200.
Le build précédent `CCrcE3Sl4m02Imvn9e54K` est conservé hors dépôt pour restauration. Il n'a pas été nécessaire.

## 9. Archive

`/Users/morris/Projects/sfia-wt-next-ml5-20261123/.tmp-sfia-review/visual-comparison.zip`
Taille 2179126 octets.
SHA-256 `2111fdf96fbdfbd2c0080a63c2baae26ff21211230afe10002013d2090ffda1f`.
Elle contient les captures de shell, des quatre surfaces isolées et de Chantiers360, avec leurs répétitions identiques. L'archive précédente `90bb0066` est déplacée dans `.tmp-sfia-review/history`.

## 10. Créations textuelles

### `web/scripts/visual-capture-check.ts`

```text
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { assessPng } from "../src/lib/visual-capture-integrity";

const args = process.argv.slice(2);
const viewport = args[args.indexOf("--viewport") + 1] ?? "";
const dpr = Number(args[args.indexOf("--dpr") + 1]);
const files = args.filter((arg) => arg.endsWith(".png"));
const [width, height] = viewport.split("x").map(Number);

if (!width || !height || !dpr || files.length === 0) {
  console.error("usage: visual-capture-check.ts --viewport 1680x970 --dpr 1 capture.png [repeat.png]");
  process.exit(2);
}

const meta = { viewportWidth: width, viewportHeight: height, devicePixelRatio: dpr };
const hashes = files.map((file) => createHash("sha256").update(readFileSync(file)).digest("hex"));
let failed = false;
for (const [index, file] of files.entries()) {
  const result = assessPng(readFileSync(file), meta);
  console.log(
    JSON.stringify({
      file,
      sha256: hashes[index],
      width: result.width,
      height: result.height,
      duplicateRatio: Number(result.duplicateRatio.toFixed(6)),
      reasons: result.reasons,
    }),
  );
  failed ||= !result.ok;
}
if (files.length > 1 && hashes[0] !== hashes[1]) {
  console.error("reproducibility failed");
  failed = true;
}
process.exit(failed ? 1 : 0);
```

### `web/src/lib/visual-capture-integrity.ts`

```text
import { inflateSync } from "node:zlib";

/**
 * Check for the capture defect where a 1680-wide PNG repeats its
 * left 523 columns on the right. That copy comes from screenshotting
 * an emulated viewport inside a narrower webview, not from the DOM.
 */
const DUPLICATE_SPAN = 523;
const DUPLICATE_LIMIT = 0.9;

export type CaptureMeta = {
  viewportWidth: number;
  viewportHeight: number;
  devicePixelRatio: number;
};

export type CaptureAssessment = {
  ok: boolean;
  width: number;
  height: number;
  duplicateRatio: number;
  reasons: string[];
};

export function assessRgba(
  width: number,
  height: number,
  rgba: Uint8Array,
  meta: CaptureMeta,
): CaptureAssessment {
  const reasons: string[] = [];
  if (meta.viewportWidth !== 1680 || meta.viewportHeight !== 970) reasons.push("viewport");
  if (meta.devicePixelRatio !== 1) reasons.push("dpr");
  const expectedWidth = meta.viewportWidth * meta.devicePixelRatio;
  const expectedHeight = meta.viewportHeight * meta.devicePixelRatio;
  if (width !== expectedWidth || height !== expectedHeight) reasons.push("dimensions");
  if (rgba.byteLength !== width * height * 4) reasons.push("buffer");

  let duplicateRatio = 0;
  if (width === 1680 && rgba.byteLength === width * height * 4) {
    const start = width - DUPLICATE_SPAN;
    let same = 0;
    let total = 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < DUPLICATE_SPAN; x += 1) {
        const left = (y * width + x) * 4;
        const right = (y * width + start + x) * 4;
        total += 1;
        if (
          rgba[left] === rgba[right] &&
          rgba[left + 1] === rgba[right + 1] &&
          rgba[left + 2] === rgba[right + 2] &&
          rgba[left + 3] === rgba[right + 3]
        ) {
          same += 1;
        }
      }
    }
    duplicateRatio = total === 0 ? 0 : same / total;
    if (duplicateRatio > DUPLICATE_LIMIT) reasons.push("duplication");
  }

  return { ok: reasons.length === 0, width, height, duplicateRatio, reasons };
}

function paeth(left: number, up: number, upLeft: number): number {
  const estimate = left + up - upLeft;
  const leftDistance = Math.abs(estimate - left);
  const upDistance = Math.abs(estimate - up);
  const upLeftDistance = Math.abs(estimate - upLeft);
  if (leftDistance <= upDistance && leftDistance <= upLeftDistance) return left;
  if (upDistance <= upLeftDistance) return up;
  return upLeft;
}

export function decodePngRgba(png: Buffer): { width: number; height: number; rgba: Uint8Array } {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!png.subarray(0, 8).equals(signature)) throw new Error("not a png");
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idat: Buffer[] = [];
  while (offset + 8 <= png.length) {
    const length = png.readUInt32BE(offset);
    offset += 4;
    const type = png.subarray(offset, offset + 4).toString("ascii");
    offset += 4;
    const data = png.subarray(offset, offset + length);
    offset += length + 4;
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") {
      break;
    }
  }
  if (bitDepth !== 8 || interlace !== 0 || (colorType !== 6 && colorType !== 2)) {
    throw new Error(`unsupported png ${bitDepth}/${colorType}/${interlace}`);
  }
  const channels = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const rgba = new Uint8Array(width * height * 4);
  let index = 0;
  let previous = new Uint8Array(stride);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[index];
    index += 1;
    const row = new Uint8Array(stride);
    for (let x = 0; x < stride; x += 1) {
      const value = raw[index];
      index += 1;
      const left = x >= channels ? row[x - channels] : 0;
      const up = previous[x];
      const upLeft = x >= channels ? previous[x - channels] : 0;
      let decoded = value;
      if (filter === 1) decoded = (value + left) & 255;
      else if (filter === 2) decoded = (value + up) & 255;
      else if (filter === 3) decoded = (value + Math.floor((left + up) / 2)) & 255;
      else if (filter === 4) decoded = (value + paeth(left, up, upLeft)) & 255;
      else if (filter !== 0) throw new Error(`unsupported filter ${filter}`);
      row[x] = decoded;
    }
    for (let x = 0; x < width; x += 1) {
      const source = x * channels;
      const target = (y * width + x) * 4;
      rgba[target] = row[source];
      rgba[target + 1] = row[source + 1];
      rgba[target + 2] = row[source + 2];
      rgba[target + 3] = channels === 4 ? row[source + 3] : 255;
    }
    previous = row;
  }
  return { width, height, rgba };
}

export function assessPng(png: Buffer, meta: CaptureMeta): CaptureAssessment {
  const decoded = decodePngRgba(png);
  return assessRgba(decoded.width, decoded.height, decoded.rgba, meta);
}
```

### `web/src/lib/visual-reference-gate.ts`

```text
/**
 * Positive gate for the visual qualification process.
 * A URL parameter is not a boundary. Every other configuration stays closed,
 * including RECETTE, STABLE, an empty lane, and DEV without the E2E build.
 */
export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
  return env["STUDIO_VISUAL_REFERENCE"] === "1"
    && env["STUDIO_E2E"] === "1"
    && env["STUDIO_LANE"] === "DEV";
}
```

### `web/tests/unit/local-inter-font.test.ts`

```text
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

const root = new URL("../../src/fonts/inter/", import.meta.url);

function sha(name: string): string {
  return createHash("sha256").update(readFileSync(new URL(name, root))).digest("hex");
}

describe("local Inter", () => {
  it("matches the official Inter 4.1 variable files and the SIL license", () => {
    expect(sha("InterVariable.woff2")).toBe(
      "693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3",
    );
    expect(sha("InterVariable-Italic.woff2")).toBe(
      "e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a",
    );
    const license = readFileSync(new URL("OFL.txt", root), "utf8");
    expect(license).toContain("SIL OPEN FONT LICENSE Version 1.1");
    expect(license).toContain("Copyright (c) 2016 The Inter Project Authors");
  });
});
```

### `web/tests/unit/visual-capture-integrity.test.ts`

```text
import { deflateSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { assessPng, assessRgba } from "@/lib/visual-capture-integrity";

const META = { viewportWidth: 1680, viewportHeight: 970, devicePixelRatio: 1 };

function crc32(buffer: Buffer): number {
  let crc = ~0;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return ~crc >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), 8 + data.length);
  return out;
}

function png(width: number, height: number, rgba: Uint8Array): Buffer {
  const stride = width * 4;
  const raw = Buffer.alloc(height * (1 + stride));
  for (let y = 0; y < height; y += 1) {
    raw[y * (1 + stride)] = 0;
    Buffer.from(rgba.buffer, rgba.byteOffset + y * stride, stride).copy(raw, y * (1 + stride) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

describe("visual capture integrity", () => {
  it("accepts a 1680x970 image that does not repeat the left columns", () => {
    const rgba = new Uint8Array(1680 * 970 * 4);
    for (let i = 0; i < rgba.length; i += 4) {
      rgba[i] = i % 251;
      rgba[i + 1] = (i * 3) % 251;
      rgba[i + 2] = (i * 7) % 251;
      rgba[i + 3] = 255;
    }
    const result = assessRgba(1680, 970, rgba, META);
    expect(result.ok).toBe(true);
    expect(result.duplicateRatio).toBeLessThan(0.02);
  });

  it("rejects the known left-column copy and a mismatched viewport", () => {
    const rgba = new Uint8Array(1680 * 4 * 4);
    for (let x = 0; x < 523; x += 1) {
      rgba[x * 4] = x % 255;
      rgba[x * 4 + 3] = 255;
      rgba[(1157 + x) * 4] = x % 255;
      rgba[(1157 + x) * 4 + 3] = 255;
    }
    const duplicated = assessRgba(1680, 4, rgba, { ...META, viewportHeight: 4 });
    expect(duplicated.reasons).toContain("duplication");
    expect(assessRgba(1680, 970, new Uint8Array(1680 * 970 * 4), { ...META, devicePixelRatio: 2 }).reasons).toContain(
      "dpr",
    );
  });

  it("decodes a PNG and applies the same check", () => {
    const rgba = new Uint8Array(1680 * 2 * 4);
    rgba[0] = 10;
    rgba[3] = 255;
    const result = assessPng(png(1680, 2, rgba), { ...META, viewportHeight: 2 });
    expect(result.width).toBe(1680);
    expect(result.height).toBe(2);
    expect(result.reasons).toContain("viewport");
  });
});
```

### `web/src/fonts/inter/OFL.txt`

```text
Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION AND CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```


## 11. Diff depuis 0e9179b7

SHA-256 `5df334631a66cd8f24edd49ed0a67db0ba2659341291d853d3edd992baa3422b`.
Lignes de contexte vides écrites `[blank-context]` : 20, 92, 105, 125, 152, 172, 183, 205, 268, 272, 281, 300, 304, 311, 737.
Un espace seul à ces lignes restitue le diff. Les deux WOFF2 sont exclus du texte et identifiés par leurs empreintes.

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index addee6dd..fecb3ccf 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-SHARED-VISUAL-FOUNDATIONS
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — fondations graphiques partagées
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `0e9179b7a26c6ecda6a2b252ccd250a6c8db9178`
+- **commit**: `fix(next): stabilize shared visual foundations` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée. DEV actualisé ensuite sur `127.0.0.1:3100` depuis ce commit. RECETTE inchangée.
+- **scope**: Inter 4.1 locale, shell partagé, largeur desktop 246 CSS px des quatre variantes (décision Morris D3), contrôle de duplication des captures. Les cartes de 12.17, 12.04e et 12.21 restent hors de ce delivery.
+- **reserves**: fidélité interne de 12.17 ouverte pour le cycle B. CR-C5-05 ouverte. Lot 2 non clos. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-COMPONENT-LEVEL
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/scripts/visual-capture-check.ts b/projects/sfia-studio-next/web/scripts/visual-capture-check.ts
new file mode 100644
index 00000000..c96a771e
--- /dev/null
+++ b/projects/sfia-studio-next/web/scripts/visual-capture-check.ts
@@ -0,0 +1,37 @@
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { assessPng } from "../src/lib/visual-capture-integrity";
+
+const args = process.argv.slice(2);
+const viewport = args[args.indexOf("--viewport") + 1] ?? "";
+const dpr = Number(args[args.indexOf("--dpr") + 1]);
+const files = args.filter((arg) => arg.endsWith(".png"));
+const [width, height] = viewport.split("x").map(Number);
+
+if (!width || !height || !dpr || files.length === 0) {
+  console.error("usage: visual-capture-check.ts --viewport 1680x970 --dpr 1 capture.png [repeat.png]");
+  process.exit(2);
+}
+
+const meta = { viewportWidth: width, viewportHeight: height, devicePixelRatio: dpr };
+const hashes = files.map((file) => createHash("sha256").update(readFileSync(file)).digest("hex"));
+let failed = false;
+for (const [index, file] of files.entries()) {
+  const result = assessPng(readFileSync(file), meta);
+  console.log(
+    JSON.stringify({
+      file,
+      sha256: hashes[index],
+      width: result.width,
+      height: result.height,
+      duplicateRatio: Number(result.duplicateRatio.toFixed(6)),
+      reasons: result.reasons,
+    }),
+  );
+  failed ||= !result.ok;
+}
+if (files.length > 1 && hashes[0] !== hashes[1]) {
+  console.error("reproducibility failed");
+  failed = true;
+}
+process.exit(failed ? 1 : 0);
diff --git a/projects/sfia-studio-next/web/scripts/visual-reference-start.sh b/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
index a7fd54b2..89cddb2c 100755
--- a/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
+++ b/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
@@ -1,5 +1,8 @@
 #!/bin/sh
 # Isolated visual qualification. Loopback only. No provider credentials.
+# Capture at a real 1680x970 viewport, DPR 1. Then run
+# scripts/visual-capture-check.ts on the PNG. Emulating that size inside a
+# narrower webview makes Page.captureScreenshot duplicate the left columns.
 # Next.js does not override variables already present, including empty ones,
 # so the real .env.local values cannot replace these blanks.
 set -eu
diff --git a/projects/sfia-studio-next/web/src/app/globals.css b/projects/sfia-studio-next/web/src/app/globals.css
index f2ea2f24..3bd8f239 100644
--- a/projects/sfia-studio-next/web/src/app/globals.css
+++ b/projects/sfia-studio-next/web/src/app/globals.css
@@ -21,9 +21,8 @@
   --bad: #e35d6a;
   --msg-nora: #151d2c;
   --msg-pilot: #1b2639;
-  /* Prefer Inter if installed; never fetch Google fonts at build time (CI-stable). */
-  --font-inter: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
-  --font-sans: var(--font-inter);
+  /* --font-inter is defined by the local next/font class on html. */
+  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
 }
[blank-context]
 html, body {
diff --git a/projects/sfia-studio-next/web/src/app/layout.tsx b/projects/sfia-studio-next/web/src/app/layout.tsx
index e33aaa90..91e893a9 100644
--- a/projects/sfia-studio-next/web/src/app/layout.tsx
+++ b/projects/sfia-studio-next/web/src/app/layout.tsx
@@ -1,23 +1,34 @@
 import type { Metadata } from "next";
+import localFont from "next/font/local";
 import { Suspense } from "react";
 import "./globals.css";
 import "../components/figma/tokens.css";
 import { StudioShell } from "@/components/shell/StudioShell";
[blank-context]
+/**
+ * Inter 4.1 variable, rsms/inter release v4.1, SIL OFL 1.1.
+ * Files live in src/fonts/inter. The build does not download a font.
+ */
+const inter = localFont({
+  src: [
+    { path: "../fonts/inter/InterVariable.woff2", weight: "100 900", style: "normal" },
+    { path: "../fonts/inter/InterVariable-Italic.woff2", weight: "100 900", style: "italic" },
+  ],
+  variable: "--font-inter",
+  display: "swap",
+  adjustFontFallback: false,
+  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
+});
+
 export const metadata: Metadata = {
   title: "SFIA Studio",
   description: "SFIA Studio Next — accès, sas et continuité",
 };
[blank-context]
-/**
- * No next/font/google: CI runners intermittently fail Google font downloads
- * (webpack null deref / turbopack "exactly one entry"). Stack in globals.css
- * still prefers Inter when present, then system UI.
- */
 export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
-    <html lang="fr">
-      <body>
+    <html lang="fr" className={inter.variable}>
+      <body className={inter.className}>
         <Suspense
           fallback={
             <div className="min-h-screen flex">
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
index d3abc7ca..6ea4d0ff 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
@@ -139,7 +139,7 @@ export function ProjectChrome(props: {
             {surfaceLabel}
           </span>
           <span className="project-space-badge" data-testid="project-espace-badge">
-            ESPACE PROJET
+            ESPACE PROJET&nbsp;&nbsp;&nbsp;●
           </span>
         </div>
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 26f6b127..7240dc11 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -2780,9 +2780,10 @@
   flex-shrink: 0;
   box-sizing: border-box;
   display: flex;
+  flex-direction: row;
   align-items: center;
-  background: #0a0e18;
-  border-bottom: 1px solid #273148;
+  background: #0b101b;
+  border-bottom: 1px solid #2b3850;
   position: sticky;
   top: 0;
   z-index: 3;
@@ -2862,20 +2863,27 @@
    (Page 10). Shorter copy still occupies the contracted description box. */
[blank-context]
 .project-space-breadcrumb {
-  min-height: 28px;
+  width: 100%;
+  min-height: 15px;
+  justify-content: space-between;
+  font-size: 12px;
+  line-height: 15px;
+  font-weight: 500;
+  color: #a3b0c7;
 }
[blank-context]
 .project-space-badge {
   flex-shrink: 0;
-  font-size: 0.65rem;
+  font-size: 11px;
+  line-height: 13px;
   font-weight: 600;
-  letter-spacing: 0.08em;
-  text-transform: uppercase;
-  color: var(--fig-accent-soft);
-  border: 1px solid var(--fig-line);
-  border-radius: 999px;
-  padding: 0.2rem 0.55rem;
-  background: rgba(101, 111, 225, 0.12);
+  letter-spacing: 0;
+  text-transform: none;
+  color: #7477ed;
+  border: 0;
+  border-radius: 0;
+  padding: 0;
+  background: transparent;
 }
[blank-context]
 .project-space-kicker {
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
index f35b7eaa..b5ea3f46 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
@@ -1,10 +1 @@
-/**
- * Positive gate for the visual qualification process.
- * A URL parameter is not a boundary. Every other configuration stays closed,
- * including RECETTE, STABLE, an empty lane, and DEV without the E2E build.
- */
-export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
-  return env["STUDIO_VISUAL_REFERENCE"] === "1"
-    && env["STUDIO_E2E"] === "1"
-    && env["STUDIO_LANE"] === "DEV";
-}
+export { visualReferenceAllowed } from "@/lib/visual-reference-gate";
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts b/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts
index d76e8403..cb284e7c 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts
@@ -1,5 +1,7 @@
 /**
- * F1 Navigation rail variants — values from G2 railEvidence (VERIFY PASS).
+ * Shared navigation rail. Desktop width is 246 CSS px for all four variants.
+ * Morris D3, 2026-12-01, replaces the earlier F1 widths of 240 and 244.
+ * Variant selection, responsive behavior and the other properties stay distinct.
  * Discriminant fills are intentional: personnel ≠ projet.
  *
  * Variant selection follows proven frame ↔ route ↔ state mapping (G2),
@@ -62,7 +64,7 @@ export const STUDIO_RAIL_VARIANTS: Record<StudioRailVariant, StudioRailTokens> =
   },
   conversation: {
     variant: "conversation",
-    // Ensemble 04 — project desktop rail fixed at 246 (Figma 652:*)
+    // Desktop width 246: Morris D3, 2026-12-01. Figma 652:* and 12.17 rail 1554:1894.
     widthPx: 246,
     fill: "#0C101A",
     paddingTop: 22,
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 6c8ba398..6aa219e2 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -539,15 +539,15 @@ html.studio-shell-lock body {
 .studio-rail-nav-item {
   display: flex;
   align-items: center;
-  gap: 11px;
-  border-radius: 9px;
-  padding: 0.45rem 0.875rem;
+  gap: 9px;
+  border-radius: 8px;
+  padding: 0 12px 0 13px;
   min-height: 42px;
-  color: #94a2bb;
+  color: #a3b0c7;
   text-decoration: none;
   font-size: 13px;
   font-weight: 500;
-  border: 1px solid transparent;
+  border: 0;
 }
[blank-context]
 .studio-rail-nav-item:hover {
@@ -556,9 +556,8 @@ html.studio-shell-lock body {
 }
[blank-context]
 .studio-rail-nav-item.is-active {
-  background: var(--fig-accent-bg, #242c4b);
-  border-color: var(--fig-line, transparent);
-  color: var(--fig-ink, #f3f5ff);
+  background: #292e5d;
+  color: #f3f5ff;
   font-weight: 600;
 }
[blank-context]
@@ -579,14 +578,14 @@ html.studio-shell-lock body {
 .studio-rail-direct-link {
   display: flex;
   align-items: center;
-  gap: 11px;
-  padding: 0.4rem 0.5rem;
+  gap: 9px;
+  padding: 0 12px 0 13px;
   border-radius: 8px;
-  color: #94a2bb;
-  font-size: 12px;
+  color: #a3b0c7;
+  font-size: 13px;
   font-weight: 500;
   text-decoration: none;
-  min-height: 34px;
+  min-height: 42px;
 }
[blank-context]
 .studio-rail-direct-link:hover {
@@ -595,7 +594,9 @@ html.studio-shell-lock body {
 }
[blank-context]
 .studio-rail-direct-link.is-active {
-  color: #afa5ff;
+  background: #292e5d;
+  color: #f3f5ff;
+  font-weight: 600;
 }
[blank-context]
 .studio-rail-direct-link .studio-rail-nav-glyph {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 9de29df0..8b3597c4 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -207,7 +207,7 @@ export function resolveCursorAdapterMode(
 export async function resolveCursorApiKey(
   env: NodeJS.ProcessEnv = process.env,
 ): Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }> {
-  const { visualReferenceAllowed } = await import("@/components/figma/visual-reference-access");
+  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
   if (visualReferenceAllowed(env)) return { apiKey: null, source: "NONE" };
   const fromEnv = (env.CURSOR_API_KEY || "").trim();
   if (fromEnv) return { apiKey: fromEnv, source: "ENV" };
diff --git a/projects/sfia-studio-next/web/src/fonts/inter/OFL.txt b/projects/sfia-studio-next/web/src/fonts/inter/OFL.txt
new file mode 100644
index 00000000..9b2ca37b
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/fonts/inter/OFL.txt
@@ -0,0 +1,92 @@
+Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)
+
+This Font Software is licensed under the SIL Open Font License, Version 1.1.
+This license is copied below, and is also available with a FAQ at:
+http://scripts.sil.org/OFL
+
+-----------------------------------------------------------
+SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
+-----------------------------------------------------------
+
+PREAMBLE
+The goals of the Open Font License (OFL) are to stimulate worldwide
+development of collaborative font projects, to support the font creation
+efforts of academic and linguistic communities, and to provide a free and
+open framework in which fonts may be shared and improved in partnership
+with others.
+
+The OFL allows the licensed fonts to be used, studied, modified and
+redistributed freely as long as they are not sold by themselves. The
+fonts, including any derivative works, can be bundled, embedded,
+redistributed and/or sold with any software provided that any reserved
+names are not used by derivative works. The fonts and derivatives,
+however, cannot be released under any other type of license. The
+requirement for fonts to remain under this license does not apply
+to any document created using the fonts or their derivatives.
+
+DEFINITIONS
+"Font Software" refers to the set of files released by the Copyright
+Holder(s) under this license and clearly marked as such. This may
+include source files, build scripts and documentation.
+
+"Reserved Font Name" refers to any names specified as such after the
+copyright statement(s).
+
+"Original Version" refers to the collection of Font Software components as
+distributed by the Copyright Holder(s).
+
+"Modified Version" refers to any derivative made by adding to, deleting,
+or substituting -- in part or in whole -- any of the components of the
+Original Version, by changing formats or by porting the Font Software to a
+new environment.
+
+"Author" refers to any designer, engineer, programmer, technical
+writer or other person who contributed to the Font Software.
+
+PERMISSION AND CONDITIONS
+Permission is hereby granted, free of charge, to any person obtaining
+a copy of the Font Software, to use, study, copy, merge, embed, modify,
+redistribute, and sell modified and unmodified copies of the Font
+Software, subject to the following conditions:
+
+1) Neither the Font Software nor any of its individual components,
+in Original or Modified Versions, may be sold by itself.
+
+2) Original or Modified Versions of the Font Software may be bundled,
+redistributed and/or sold with any software, provided that each copy
+contains the above copyright notice and this license. These can be
+included either as stand-alone text files, human-readable headers or
+in the appropriate machine-readable metadata fields within text or
+binary files as long as those fields can be easily viewed by the user.
+
+3) No Modified Version of the Font Software may use the Reserved Font
+Name(s) unless explicit written permission is granted by the corresponding
+Copyright Holder. This restriction only applies to the primary font name as
+presented to the users.
+
+4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
+Software shall not be used to promote, endorse or advertise any
+Modified Version, except to acknowledge the contribution(s) of the
+Copyright Holder(s) and the Author(s) or with their explicit written
+permission.
+
+5) The Font Software, modified or unmodified, in part or in whole,
+must be distributed entirely under this license, and must not be
+distributed under any other license. The requirement for fonts to
+remain under this license does not apply to any document created
+using the Font Software.
+
+TERMINATION
+This license becomes null and void if any of the above conditions are
+not met.
+
+DISCLAIMER
+THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
+EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
+MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
+OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
+COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
+INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
+DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
+FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
+OTHER DEALINGS IN THE FONT SOFTWARE.
diff --git a/projects/sfia-studio-next/web/src/instrumentation.ts b/projects/sfia-studio-next/web/src/instrumentation.ts
index 427d3687..ef1c46f6 100644
--- a/projects/sfia-studio-next/web/src/instrumentation.ts
+++ b/projects/sfia-studio-next/web/src/instrumentation.ts
@@ -15,7 +15,7 @@ export async function register() {
   } catch {
     /* diagnostic must not crash boot */
   }
-  const { visualReferenceAllowed } = await import("@/components/figma/visual-reference-access");
+  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
   if (visualReferenceAllowed(process.env)) {
     console.info("SFIA_VISUAL_REFERENCE boot resume skipped");
     return;
diff --git a/projects/sfia-studio-next/web/src/lib/visual-capture-integrity.ts b/projects/sfia-studio-next/web/src/lib/visual-capture-integrity.ts
new file mode 100644
index 00000000..e82e4de1
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/lib/visual-capture-integrity.ts
@@ -0,0 +1,148 @@
+import { inflateSync } from "node:zlib";
+
+/**
+ * Check for the capture defect where a 1680-wide PNG repeats its
+ * left 523 columns on the right. That copy comes from screenshotting
+ * an emulated viewport inside a narrower webview, not from the DOM.
+ */
+const DUPLICATE_SPAN = 523;
+const DUPLICATE_LIMIT = 0.9;
+
+export type CaptureMeta = {
+  viewportWidth: number;
+  viewportHeight: number;
+  devicePixelRatio: number;
+};
+
+export type CaptureAssessment = {
+  ok: boolean;
+  width: number;
+  height: number;
+  duplicateRatio: number;
+  reasons: string[];
+};
+
+export function assessRgba(
+  width: number,
+  height: number,
+  rgba: Uint8Array,
+  meta: CaptureMeta,
+): CaptureAssessment {
+  const reasons: string[] = [];
+  if (meta.viewportWidth !== 1680 || meta.viewportHeight !== 970) reasons.push("viewport");
+  if (meta.devicePixelRatio !== 1) reasons.push("dpr");
+  const expectedWidth = meta.viewportWidth * meta.devicePixelRatio;
+  const expectedHeight = meta.viewportHeight * meta.devicePixelRatio;
+  if (width !== expectedWidth || height !== expectedHeight) reasons.push("dimensions");
+  if (rgba.byteLength !== width * height * 4) reasons.push("buffer");
+
+  let duplicateRatio = 0;
+  if (width === 1680 && rgba.byteLength === width * height * 4) {
+    const start = width - DUPLICATE_SPAN;
+    let same = 0;
+    let total = 0;
+    for (let y = 0; y < height; y += 1) {
+      for (let x = 0; x < DUPLICATE_SPAN; x += 1) {
+        const left = (y * width + x) * 4;
+        const right = (y * width + start + x) * 4;
+        total += 1;
+        if (
+          rgba[left] === rgba[right] &&
+          rgba[left + 1] === rgba[right + 1] &&
+          rgba[left + 2] === rgba[right + 2] &&
+          rgba[left + 3] === rgba[right + 3]
+        ) {
+          same += 1;
+        }
+      }
+    }
+    duplicateRatio = total === 0 ? 0 : same / total;
+    if (duplicateRatio > DUPLICATE_LIMIT) reasons.push("duplication");
+  }
+
+  return { ok: reasons.length === 0, width, height, duplicateRatio, reasons };
+}
+
+function paeth(left: number, up: number, upLeft: number): number {
+  const estimate = left + up - upLeft;
+  const leftDistance = Math.abs(estimate - left);
+  const upDistance = Math.abs(estimate - up);
+  const upLeftDistance = Math.abs(estimate - upLeft);
+  if (leftDistance <= upDistance && leftDistance <= upLeftDistance) return left;
+  if (upDistance <= upLeftDistance) return up;
+  return upLeft;
+}
+
+export function decodePngRgba(png: Buffer): { width: number; height: number; rgba: Uint8Array } {
+  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
+  if (!png.subarray(0, 8).equals(signature)) throw new Error("not a png");
+  let offset = 8;
+  let width = 0;
+  let height = 0;
+  let bitDepth = 0;
+  let colorType = 0;
+  let interlace = 0;
+  const idat: Buffer[] = [];
+  while (offset + 8 <= png.length) {
+    const length = png.readUInt32BE(offset);
+    offset += 4;
+    const type = png.subarray(offset, offset + 4).toString("ascii");
+    offset += 4;
+    const data = png.subarray(offset, offset + length);
+    offset += length + 4;
+    if (type === "IHDR") {
+      width = data.readUInt32BE(0);
+      height = data.readUInt32BE(4);
+      bitDepth = data[8];
+      colorType = data[9];
+      interlace = data[12];
+    } else if (type === "IDAT") {
+      idat.push(data);
+    } else if (type === "IEND") {
+      break;
+    }
+  }
+  if (bitDepth !== 8 || interlace !== 0 || (colorType !== 6 && colorType !== 2)) {
+    throw new Error(`unsupported png ${bitDepth}/${colorType}/${interlace}`);
+  }
+  const channels = colorType === 6 ? 4 : 3;
+  const raw = inflateSync(Buffer.concat(idat));
+  const stride = width * channels;
+  const rgba = new Uint8Array(width * height * 4);
+  let index = 0;
+  let previous = new Uint8Array(stride);
+  for (let y = 0; y < height; y += 1) {
+    const filter = raw[index];
+    index += 1;
+    const row = new Uint8Array(stride);
+    for (let x = 0; x < stride; x += 1) {
+      const value = raw[index];
+      index += 1;
+      const left = x >= channels ? row[x - channels] : 0;
+      const up = previous[x];
+      const upLeft = x >= channels ? previous[x - channels] : 0;
+      let decoded = value;
+      if (filter === 1) decoded = (value + left) & 255;
+      else if (filter === 2) decoded = (value + up) & 255;
+      else if (filter === 3) decoded = (value + Math.floor((left + up) / 2)) & 255;
+      else if (filter === 4) decoded = (value + paeth(left, up, upLeft)) & 255;
+      else if (filter !== 0) throw new Error(`unsupported filter ${filter}`);
+      row[x] = decoded;
+    }
+    for (let x = 0; x < width; x += 1) {
+      const source = x * channels;
+      const target = (y * width + x) * 4;
+      rgba[target] = row[source];
+      rgba[target + 1] = row[source + 1];
+      rgba[target + 2] = row[source + 2];
+      rgba[target + 3] = channels === 4 ? row[source + 3] : 255;
+    }
+    previous = row;
+  }
+  return { width, height, rgba };
+}
+
+export function assessPng(png: Buffer, meta: CaptureMeta): CaptureAssessment {
+  const decoded = decodePngRgba(png);
+  return assessRgba(decoded.width, decoded.height, decoded.rgba, meta);
+}
diff --git a/projects/sfia-studio-next/web/src/lib/visual-reference-gate.ts b/projects/sfia-studio-next/web/src/lib/visual-reference-gate.ts
new file mode 100644
index 00000000..f35b7eaa
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/lib/visual-reference-gate.ts
@@ -0,0 +1,10 @@
+/**
+ * Positive gate for the visual qualification process.
+ * A URL parameter is not a boundary. Every other configuration stays closed,
+ * including RECETTE, STABLE, an empty lane, and DEV without the E2E build.
+ */
+export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
+  return env["STUDIO_VISUAL_REFERENCE"] === "1"
+    && env["STUDIO_E2E"] === "1"
+    && env["STUDIO_LANE"] === "DEV";
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/local-inter-font.test.ts b/projects/sfia-studio-next/web/tests/unit/local-inter-font.test.ts
new file mode 100644
index 00000000..755c89d4
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/local-inter-font.test.ts
@@ -0,0 +1,23 @@
+import { readFileSync } from "node:fs";
+import { createHash } from "node:crypto";
+import { describe, expect, it } from "vitest";
+
+const root = new URL("../../src/fonts/inter/", import.meta.url);
+
+function sha(name: string): string {
+  return createHash("sha256").update(readFileSync(new URL(name, root))).digest("hex");
+}
+
+describe("local Inter", () => {
+  it("matches the official Inter 4.1 variable files and the SIL license", () => {
+    expect(sha("InterVariable.woff2")).toBe(
+      "693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3",
+    );
+    expect(sha("InterVariable-Italic.woff2")).toBe(
+      "e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a",
+    );
+    const license = readFileSync(new URL("OFL.txt", root), "utf8");
+    expect(license).toContain("SIL OPEN FONT LICENSE Version 1.1");
+    expect(license).toContain("Copyright (c) 2016 The Inter Project Authors");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/visual-capture-integrity.test.ts b/projects/sfia-studio-next/web/tests/unit/visual-capture-integrity.test.ts
new file mode 100644
index 00000000..728367bd
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/visual-capture-integrity.test.ts
@@ -0,0 +1,85 @@
+import { deflateSync } from "node:zlib";
+import { describe, expect, it } from "vitest";
+import { assessPng, assessRgba } from "@/lib/visual-capture-integrity";
+
+const META = { viewportWidth: 1680, viewportHeight: 970, devicePixelRatio: 1 };
+
+function crc32(buffer: Buffer): number {
+  let crc = ~0;
+  for (const byte of buffer) {
+    crc ^= byte;
+    for (let bit = 0; bit < 8; bit += 1) {
+      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
+    }
+  }
+  return ~crc >>> 0;
+}
+
+function chunk(type: string, data: Buffer): Buffer {
+  const body = Buffer.concat([Buffer.from(type), data]);
+  const out = Buffer.alloc(12 + data.length);
+  out.writeUInt32BE(data.length, 0);
+  body.copy(out, 4);
+  out.writeUInt32BE(crc32(body), 8 + data.length);
+  return out;
+}
+
+function png(width: number, height: number, rgba: Uint8Array): Buffer {
+  const stride = width * 4;
+  const raw = Buffer.alloc(height * (1 + stride));
+  for (let y = 0; y < height; y += 1) {
+    raw[y * (1 + stride)] = 0;
+    Buffer.from(rgba.buffer, rgba.byteOffset + y * stride, stride).copy(raw, y * (1 + stride) + 1);
+  }
+  const ihdr = Buffer.alloc(13);
+  ihdr.writeUInt32BE(width, 0);
+  ihdr.writeUInt32BE(height, 4);
+  ihdr[8] = 8;
+  ihdr[9] = 6;
+  return Buffer.concat([
+    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
+    chunk("IHDR", ihdr),
+    chunk("IDAT", deflateSync(raw)),
+    chunk("IEND", Buffer.alloc(0)),
+  ]);
+}
+
+describe("visual capture integrity", () => {
+  it("accepts a 1680x970 image that does not repeat the left columns", () => {
+    const rgba = new Uint8Array(1680 * 970 * 4);
+    for (let i = 0; i < rgba.length; i += 4) {
+      rgba[i] = i % 251;
+      rgba[i + 1] = (i * 3) % 251;
+      rgba[i + 2] = (i * 7) % 251;
+      rgba[i + 3] = 255;
+    }
+    const result = assessRgba(1680, 970, rgba, META);
+    expect(result.ok).toBe(true);
+    expect(result.duplicateRatio).toBeLessThan(0.02);
+  });
+
+  it("rejects the known left-column copy and a mismatched viewport", () => {
+    const rgba = new Uint8Array(1680 * 4 * 4);
+    for (let x = 0; x < 523; x += 1) {
+      rgba[x * 4] = x % 255;
+      rgba[x * 4 + 3] = 255;
+      rgba[(1157 + x) * 4] = x % 255;
+      rgba[(1157 + x) * 4 + 3] = 255;
+    }
+    const duplicated = assessRgba(1680, 4, rgba, { ...META, viewportHeight: 4 });
+    expect(duplicated.reasons).toContain("duplication");
+    expect(assessRgba(1680, 970, new Uint8Array(1680 * 970 * 4), { ...META, devicePixelRatio: 2 }).reasons).toContain(
+      "dpr",
+    );
+  });
+
+  it("decodes a PNG and applies the same check", () => {
+    const rgba = new Uint8Array(1680 * 2 * 4);
+    rgba[0] = 10;
+    rgba[3] = 255;
+    const result = assessPng(png(1680, 2, rgba), { ...META, viewportHeight: 2 });
+    expect(result.width).toBe(1680);
+    expect(result.height).toBe(2);
+    expect(result.reasons).toContain("viewport");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
index 06ffedf7..df1573e5 100644
--- a/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { projectRealizationFollowup, realizationDuration } from "@/components/figma/realization-followup";
-import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
+import { visualReferenceAllowed } from "@/lib/visual-reference-gate";
 import { finishedReferenceSource } from "@/components/figma/visual-reference-fixtures";
[blank-context]
 const open = { STUDIO_VISUAL_REFERENCE: "1", STUDIO_E2E: "1", STUDIO_LANE: "DEV" };
```

## 12. Réserves

La fidélité interne des cartes de 12.17 reste ouverte pour le cycle B. CR-C5-05 reste ouverte et bloque RECETTE. Lot 2 non clos. NO RELEASE. NOT ADOPTED.

## 13. Instruction ChatGPT

Avant de répondre à Morris, lire `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier le commit et le blob. Le candidat produit est `63ee33fcca1349894501edb82e57fe359b163a58`. Le comparer à `0e9179b7`. Examiner D3, D4, Inter, le shell, les tests, les captures et la concordance du runtime. Lorsque Morris transmet l'archive, vérifier les images. Produire la synthèse en sept points.
