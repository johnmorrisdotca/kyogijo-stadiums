// The Node APIs used by the repository's tooling. These declarations stay outside the published build.
declare module "node:process" {
  const process: {
    argv: string[];
    cwd(): string;
    env: Record<string, string | undefined>;
    execPath: string;
    exit(code?: number): never;
    exitCode?: number;
    platform: string;
    stdout: { write(text: string): boolean };
    version: string;
  };
  export default process;
}

declare class Buffer extends Uint8Array {
  static alloc(size: number, fill?: string | number | Uint8Array): Buffer;
  static byteLength(text: string): number;
  static compare(left: Uint8Array, right: Uint8Array): number;
  static concat(parts: readonly Uint8Array[]): Buffer;
  static from(input: string | ArrayLike<number> | ArrayBuffer, encodingOrOffset?: string | number, length?: number): Buffer;
  equals(other: Uint8Array): boolean;
  lastIndexOf(value: number | string | Uint8Array, offset?: number, encoding?: string): number;
  copy(target: Uint8Array, targetStart?: number, sourceStart?: number, sourceEnd?: number): number;
  readUInt16LE(offset: number): number;
  readUInt32LE(offset: number): number;
  readUInt32BE(offset: number): number;
  readUIntLE(offset: number, length: number): number;
  writeUInt32BE(value: number, offset: number): number;
  writeUIntLE(value: number, offset: number, length: number): number;
  toString(encoding?: string, start?: number, end?: number): string;
  slice(start?: number, end?: number): Buffer;
  subarray(start?: number, end?: number): Buffer;
}

declare module "node:buffer" {
  export { Buffer };
}

declare module "node:fs" {
  type Path = string | URL;
  type DirectoryOptions = { recursive?: boolean };
  export function copyFileSync(src: Path, dest: Path): void;
  export function cpSync(src: Path, dest: Path, options?: DirectoryOptions & { filter?: (src: string, dest: string) => boolean }): void;
  export function existsSync(path: Path): boolean;
  export function mkdirSync(path: Path, options?: DirectoryOptions): string | undefined;
  export function mkdtempSync(prefix: string): string;
  export function readdirSync(path: Path): string[];
  export function readdirSync(path: Path, options: { recursive: true }): string[];
  export function readFileSync(path: Path): Buffer;
  export function readFileSync(path: Path, encoding: "utf8"): string;
  export function renameSync(oldPath: Path, newPath: Path): void;
  export function rmSync(path: Path, options?: DirectoryOptions & { force?: boolean }): void;
  export function statSync(path: Path): { isDirectory(): boolean; isFile(): boolean; size: number };
  export function writeFileSync(path: Path, data: string | Uint8Array): void;
  export function appendFileSync(path: Path, data: string): void;
}

declare module "node:path" {
  export function dirname(path: string): string;
  export function extname(path: string): string;
  export function join(...parts: string[]): string;
  export function normalize(path: string): string;
  export function relative(from: string, to: string): string;
  export function resolve(...parts: string[]): string;
  export const posix: { dirname: typeof dirname; join: typeof join; normalize: typeof normalize; relative: typeof relative };
}

declare module "node:url" {
  export function fileURLToPath(url: string | URL): string;
  export function pathToFileURL(path: string): URL;
  export { URL, URLSearchParams };
}

declare module "node:zlib" {
  export function gzipSync(input: string | Uint8Array): Buffer;
  export function inflateRawSync(input: Uint8Array): Buffer;
}

declare module "node:assert/strict" {
  const assert: {
    (value: unknown, message?: string): asserts value;
    ok(value: unknown, message?: string): asserts value;
    equal(actual: unknown, expected: unknown, message?: string): void;
    deepEqual(actual: unknown, expected: unknown, message?: string): void;
    fail(message?: string): never;
  };
  export default assert;
}

declare module "node:child_process" {
  interface Options {
    cwd?: string;
    env?: Record<string, string | undefined>;
    shell?: boolean;
    stdio?: "inherit" | "pipe";
    input?: string | Uint8Array;
    maxBuffer?: number;
    timeout?: number;
  }
  type Result<T> = { status: number | null; stdout: T; stderr: T; error?: Error };
  export function spawnSync(command: string, args: readonly string[], options: Options & { encoding: "utf8" }): Result<string>;
  export function spawnSync(command: string, args: readonly string[], options?: Options): Result<Buffer>;
}

declare module "node:crypto" {
  interface Hash {
    update(input: string | Uint8Array): this;
    digest(encoding: "hex"): string;
  }
  export function createHash(algorithm: string): Hash;
}

declare module "node:http" {
  interface Server {
    listen(port: number, hostname: string, callback: () => void): this;
    close(callback?: (error?: Error) => void): this;
  }
  interface Response {
    writeHead(code: number, headers?: Record<string, string>): this;
    end(body?: string | Uint8Array): this;
  }
  export function createServer(listener: (request: { url?: string }, response: Response) => void): Server;
}

declare module "node:module" {
  export function createRequire(path: string | URL): { resolve(specifier: string): string };
}

declare module "node:os" {
  export function loadavg(): [number, number, number];
  export function tmpdir(): string;
}

declare module "node:perf_hooks" {
  export { performance };
}

declare module "node:timers" {
  export { setTimeout };
}

declare module "node:util" {
  export function format(format: unknown, ...args: unknown[]): string;
}
