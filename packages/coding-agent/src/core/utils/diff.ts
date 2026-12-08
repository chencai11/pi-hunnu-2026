export type DiffLineType = "keep" | "add" | "del";

export interface DiffLine {
  type: DiffLineType;
  content: string;
  oldLine: number | null;
  newLine: number | null;
}

function splitLines(text: string): string[] {
  if (text === "") return [];
  const lines = text.split(/\r?\n/);
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  return lines;
}

export function calcDiff(oldText: string, newText: string): DiffLine[] {
  const a = splitLines(oldText);
  const b = splitLines(newText);
  const n = a.length;
  const m = b.length;

  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    new Array<number>(m + 1).fill(0),
  );
  for (let i = n - 1; i >= 0; --i) {
    for (let j = m - 1; j >= 0; --j) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      out.push({ type: "keep", content: a[i], oldLine: i + 1, newLine: j + 1 });
      ++i;
      ++j;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: "del", content: a[i], oldLine: i + 1, newLine: null });
      ++i;
    } else {
      out.push({ type: "add", content: b[j], oldLine: null, newLine: j + 1 });
      ++j;
    }
  }
  while (i < n) {
    out.push({ type: "del", content: a[i], oldLine: i + 1, newLine: null });
    ++i;
  }
  while (j < m) {
    out.push({ type: "add", content: b[j], oldLine: null, newLine: j + 1 });
    ++j;
  }
  return out;
}
