import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gerar, PALAVRAS, PONTOS } from "./gen";
import { lerVerbetes } from "./portugues";
import hashes from "./rfc-sha256.json";

const guia = join(import.meta.dir, "../../docs/RFCS.md");
const original = (n: string) => `https://www.rfc-editor.org/rfc/rfc${n}.txt`;

export function lerRfc(texto = readFileSync(guia, "utf8")) {
  const indice: string[] = [];
  const ids = new Set(Object.keys(hashes));
  const verbetes = texto.replaceAll("\r\n", "\n").replace(
    /^### RFC (\d+) — (.+)\n<!-- (.+) -->\n([^\n]+)\n\n\[Original\]\(([^)]+)\)/gm,
    (_, n: string, nome: string, termos: string, resumo: string, url: string) => {
      if (!ids.delete(n) || url !== original(n)) throw new Error(`Fonte inválida ou repetida para RFC ${n}`);
      indice.push(`${nome} (${n})`);
      // Bare protocol names may also name commands. Only match a full query or a question about the protocol.
      const frases = [`=${n}`, `rfc ${n}`, `rfc${n}`];
      for (const termo of termos.split(" | ")) {
        frases.push(`=${termo}`, `rfc ${termo}`, `rfc do ${termo}`, `rfc de ${termo}`);
        for (const prefixo of ["o que é", "como funciona", "explique", "para que serve"]) {
          for (const artigo of ["", "o ", "a "]) frases.push(`${prefixo} ${artigo}${termo}`);
        }
      }
      return `### RFC ${n} — ${nome}\n<!-- ${frases.join(" | ")} -->\n${resumo} Original em inglês em ${url}`;
    });
  if (ids.size) throw new Error(`Faltam RFCs no guia: ${[...ids].join(", ")}`);
  return lerVerbetes(verbetes + "\n### Índice de RFCs\n<!-- =índice de RFCs | =índice | =RFC | =RFCs | =IETF | =lista de RFCs -->\n" +
    indice.join(" · ") + ". Digite a sigla ou o número da RFC.", "rfc");
}

export function catalogoRfc() {
  return gerar(lerRfc(), "rfc", new Set(), PONTOS, PALAVRAS, { glossario: {} });
}

async function baixar(dir: string) {
  mkdirSync(dir, { recursive: true });
  for (const [id, hash] of Object.entries(hashes)) {
    const path = join(dir, `rfc${id}.txt`);
    const confere = (data: Uint8Array) => createHash("sha256").update(data).digest("hex") === hash;
    if (existsSync(path) && confere(readFileSync(path))) continue;
    const response = await fetch(original(id), { signal: AbortSignal.timeout(45000) });
    if (!response.ok) throw new Error(`RFC ${id} — HTTP ${response.status}`);
    const data = new Uint8Array(await response.arrayBuffer());
    if (!confere(data)) throw new Error(`RFC ${id} — SHA-256 divergente`);
    writeFileSync(path, data);
  }
}

if (import.meta.main) {
  const dir = process.argv[2] ?? "manuais";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "rfc.smman"), catalogoRfc());
  if (process.argv.includes("--textos")) await baixar(join(dir, "rfc"));
}
