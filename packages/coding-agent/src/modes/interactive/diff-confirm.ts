import type { DiffLine } from "../../core/utils/diff";

const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const DIM = "\x1b[2m";
const RESET = "\x1b[0m";

export function renderDiff(fileName: string, lines: DiffLine[]): string {
  const out: string[] = [];
  out.push(`--- ${fileName}`);
  for (const line of lines) {
    if (line.type === "add") {
      out.push(`${GREEN}+ ${line.content}${RESET}`);
    } else if (line.type === "del") {
      out.push(`${RED}- ${line.content}${RESET}`);
    } else {
      out.push(`${DIM}  ${line.content}${RESET}`);
    }
  }
  return out.join("\n");
}

export function hasChange(lines: DiffLine[]): boolean {
  return lines.some((line) => line.type !== "keep");
}

export async function confirmDiff(
  fileName: string,
  lines: DiffLine[],
  ask: (question: string) => Promise<string>,
): Promise<boolean> {
  if (!hasChange(lines)) return true;
  console.log(renderDiff(fileName, lines));
  const answer = (await ask("应用修改？(Y/n) ")).trim().toLowerCase();
  return answer === "" || answer === "y" || answer === "yes";
}
