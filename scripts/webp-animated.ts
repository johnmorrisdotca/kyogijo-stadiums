// An animated WebP made of lossy WebP frames of one size, by hand: the container is RIFF, a VP8X header with the animation flag, an ANIM chunk and one ANMF chunk for each frame (the WebP container
// specification, https://developers.google.com/speed/webp/docs/riff_container). Used by readme-animation.ts, which takes the frames from the browser's own encoder, so that no tool beyond Playwright is needed.
import { Buffer } from "node:buffer";

/** The picture chunk ('VP8 ', lossy) of a still WebP, with its header and padding: the browser's encoder writes a VP8X header and a colour profile first, which an animation's frames leave out. */
export function chunkOf(webp: Buffer) {
  if (webp.toString("ascii", 0, 4) !== "RIFF" || webp.toString("ascii", 8, 12) !== "WEBP") throw new Error("a frame is not a WebP");
  for (let at = 12; at + 8 <= webp.length; ) {
    const size = webp.readUInt32LE(at + 4);
    const end = at + 8 + size + (size % 2);
    if (webp.toString("ascii", at, at + 4) === "VP8 ") return webp.subarray(at, end);
    at = end;
  }
  throw new Error("a frame is not a lossy WebP");
}

const le = (value: number, bytes: number) => {
  const out = Buffer.alloc(bytes);
  out.writeUIntLE(value, 0, bytes);
  return out;
};
const chunk = (name: string, body: Buffer) => Buffer.concat([Buffer.from(name, "ascii"), le(body.length, 4), body, body.length % 2 ? Buffer.alloc(1) : Buffer.alloc(0)]);

/** An animated WebP from frames that are each a lossy WebP of one size: the VP8X header with the animation flag, ANIM (loop for ever) and an ANMF chunk for each frame. */
export function animated(frames: readonly Buffer[], w: number, h: number, duration: number) {
  const anmf = frames.map((frame) => chunk("ANMF", Buffer.concat([le(0, 3), le(0, 3), le(w - 1, 3), le(h - 1, 3), le(duration, 3), Buffer.from([0]), chunkOf(frame)])));
  const body = Buffer.concat([Buffer.from("WEBP", "ascii"), chunk("VP8X", Buffer.concat([Buffer.from([0x02, 0, 0, 0]), le(w - 1, 3), le(h - 1, 3)])), chunk("ANIM", Buffer.concat([Buffer.alloc(4, 255), le(0, 2)])), ...anmf]);
  return Buffer.concat([Buffer.from("RIFF", "ascii"), le(body.length, 4), body]);
}

/** The same animated WebP with every frame shown for `duration` milliseconds: only the duration field of each ANMF chunk changes, so no frame is drawn or encoded again and the size is the same. */
export function retimed(file: Buffer, duration: number) {
  const out = Buffer.from(file);
  for (let at = 12; at + 8 <= out.length; ) {
    const size = out.readUInt32LE(at + 4);
    if (out.toString("ascii", at, at + 4) === "ANMF") out.writeUIntLE(duration, at + 8 + 12, 3);
    at += 8 + size + (size % 2);
  }
  return out;
}
