import { afterAll, expect, test } from "bun:test";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { gerar, lerTldr, ordenarEntradas, PALAVRAS, PONTOS } from "../scripts/manuais/gen";
import { lerPortugues } from "../scripts/manuais/portugues";
import { catalogoRfc, lerRfc } from "../scripts/manuais/rfc";
import hashes from "../scripts/manuais/rfc-sha256.json";
import { BUILD, EXE_SUFFIX, ROOT, run, tempDir } from "./support/run";

const work = tempDir("rfc");
afterAll(() => work.dispose());
const file = join(work.path, "rfc.smman");
const mixed = join(work.path, "todos.smman");
const commands = lerTldr(join(ROOT, "tests/fixtures/manuais/tldr-mini"));
writeFileSync(file, catalogoRfc());
writeFileSync(mixed, gerar(ordenarEntradas([...commands, ...lerPortugues(), ...lerRfc()]),
  "test", new Set(), PONTOS, PALAVRAS, { glossario: {} }));
const lookup = (q: string, path = file, mode = "preciso") =>
  run(["--buscar-manual", "--manuais", path, "--modo-manuais", mode, "--prompt", q]);

test("each RFC has an index entry, a readable summary and a canonical source", () => {
  const index = lookup("ÍNDICE").stdout.toString();
  expect(lerRfc().length).toBe(Object.keys(hashes).length + 1);
  for (const id of Object.keys(hashes)) {
    expect(index).toContain(`(${id})`);
    const result = lookup(`RFC ${id}`);
    expect(result.code).toBe(0);
    expect(result.stdout.toString()).toContain(`https://www.rfc-editor.org/rfc/rfc${id}.txt`);
    expect(lookup(id, mixed, "rapido").stdout.toString()).toBe(result.stdout.toString());
  }
}, 60000);

test("protocol queries coexist with commands and Portuguese in both modes", () => {
  for (const mode of ["preciso", "rapido"]) {
    for (const [q, id] of [["Como funciona o HTTP/3?", 9114], ["O que é o DNS?", 1034],
      ["Como funciona o HTTP/1.0?", 1945], ["HTTP 1.0", 1945], ["HTTP/1.1", 9112],
      ["RFC-8446", 8446], ["rfc9000", 9000], ["Qual a RFC do HTTP/2?", 9113],
      ["OAuth 2.0", 6749], ["DNS sobre HTTPS", 8484], ["Cache HTTP", 9111]] as const) {
      expect(lookup(q, mixed, mode).stdout.toString()).toContain(`RFC ${id} —`);
    }
    if (mode === "preciso") {
      expect(lookup("No Windows, como limpar o cache DNS?", mixed, mode).stdout.toString()).toContain("ipconfig /flushdns");
    }
    expect(lookup("Como usar ssh?", mixed, mode).stdout.toString()).toContain("manual de ssh");
    expect(lookup("Quando usar crase?", mixed, mode).stdout.toString()).toContain("Fui à feira");
    for (const q of ["porta 9000", "RFC 90001", "limpar cache DNS", "git status"]) {
      expect(lookup(q, file, mode).code).toBe(2);
    }
  }
}, 30000);

test("the desktop session reads the RFC guide offline", () => {
  const result = run(["--rfc", file], join(BUILD, "test-gui-session" + EXE_SUFFIX));
  expect(result.code).toBe(0);
  expect(result.stdout.toString()).toContain("gui session (Manual): ok");
});
