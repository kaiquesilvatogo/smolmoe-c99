import { afterAll, expect, test } from "bun:test";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { gerar, lerTldr, ordenarEntradas, PALAVRAS, PONTOS } from "../scripts/manuais/gen";
import { catalogoPortugues, lerPortugues } from "../scripts/manuais/portugues";
import { BUILD, EXE_SUFFIX, ROOT, run, tempDir } from "./support/run";

const work = tempDir("pt-br");
afterAll(() => work.dispose());
const file = join(work.path, "pt-br.smman");
const mixed = join(work.path, "todos.smman");
const pages = lerPortugues();
const commands = lerTldr(join(ROOT, "tests/fixtures/manuais/tldr-mini"));
writeFileSync(file, catalogoPortugues());
writeFileSync(mixed, gerar(ordenarEntradas([...commands, ...pages]), "test", new Set(), PONTOS, PALAVRAS, { glossario: {} }));
const lookup = (q: string, path = file, mode = "preciso") =>
  run(["--buscar-manual", "--manuais", path, "--modo-manuais", mode, "--prompt", q]);

test("each Portuguese entry is readable as prose by its first search phrase", () => {
  for (const { pagina } of pages) {
    const item = pagina.exemplos[0]!;
    const r = lookup(item.descricao.split("|")[0]!.replace(/^=/, ""));
    expect(r.code).toBe(0);
    expect(r.stdout.toString()).toBe(`Português do Brasil — ${pagina.descricao}\n${item.comando}\n`);
  }
}, 60000);

test("case, accents, punctuation, exact and overlapping phrases, both modes", () => {
  for (const mode of ["preciso", "rapido"]) {
    for (const [q, part] of [
      ["Quando usar CRASE antes de verbo?", "a partir de amanhã"],
      ["Quando usar virgula?", "enumerações"],
      ["Qual a diferença entre “mal” e “mau”?", "Dormi mal"],
      ["Por quê?", "pelo qual"],
      ["Por que ou porque?", "motivo"],
      ["Tem ou têm?", "elas têm"],
      ["Exercícios com gabarito", "Gabarito"],
    ] as const) expect(lookup(q, mixed, mode).stdout.toString()).toContain(part);
    expect(lookup("Como usar git commit?", mixed, mode).stdout.toString()).toContain("manual de git-commit");
    expect(lookup("Por que meu computador travou?", file, mode).code).toBe(2);
    expect(lookup("microcrase", file, mode).code).toBe(2);
  }
});

test("a pt-br page must contain exactly one paragraph", () => {
  const bad = join(work.path, "bad.smman");
  // Move the first paragraph to the next page without changing any header counts.
  writeFileSync(bad, catalogoPortugues().replace(/(@[^\n]+\n)(-[^\n]+\n\t[^\n]+\n)(@[^\n]+\n)/, "$1$3$2"));
  expect(lookup("crase", bad).stderr).toContain("one paragraph");
});

test("empty entries and duplicate aliases are rejected", () => {
  expect(() => lerPortugues("### Tema\n<!-- chave -->\n")).toThrow();
  expect(() => lerPortugues("### A\n<!-- café -->\nTexto\n### B\n<!-- cafe -->\nOutra")).toThrow();
});

test("the desktop Manual reads the same standalone guide without a model", () => {
  const r = run([file], join(BUILD, "test-gui-session" + EXE_SUFFIX));
  expect(r.code).toBe(0);
  expect(r.stdout.toString()).toContain("gui session (Manual): ok");
});
