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
