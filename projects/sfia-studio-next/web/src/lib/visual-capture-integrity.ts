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
