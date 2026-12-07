interface ReadmeInputs {
  readme: string;
  pkg: {
    name: string;
    version: string;
    description?: string;
    repository?: string | { url: string };
    homepage?: string;
    files?: string[];
    exports?: Record<string, unknown>;
    bin?: string | Record<string, string>;
  };
  pictures: { file: string; bytes: number }[];
  minSubjects?: number;
  apiUrl?: string;
  job?: string | null;
}

type Part =
  | { type: "code"; info: string; body: string; line: number; indent?: string; unclosed?: boolean }
  | { type: "prose"; text: string; line: number };

export const REQUIRED_SECTIONS: readonly (readonly [string, string])[];
export function parts(readme: string): Part[];
export function readInputs(root: string): ReadmeInputs;
export function lintReadme(inputs: ReadmeInputs): string[];
