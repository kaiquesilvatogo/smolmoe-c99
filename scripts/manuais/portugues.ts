import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fold } from "../cmdcheck/livro";
import { type Entrada, gerar, ordenarEntradas, PALAVRAS, PONTOS } from "./gen";

const arquivo = join(import.meta.dir, "../../docs/PORTUGUES-BR.md");

/* One level-three heading, one comment with search phrases, one paragraph.
 * The first phrase gives the page its stable name. '=' means a whole query. */
export function lerVerbetes(texto: string, plataforma: "pt-br" | "rfc"): Entrada[] {
  const entradas: Entrada[] = [];
  const termos = new Set<string>();
  for (const trecho of texto.replaceAll("\r\n", "\n").split(/^### /m).slice(1)) {
    const [titulo, indice, ...linhas] = trecho.split(/^## /m)[0]!.trim().split("\n");
    const busca = indice?.match(/^<!-- (.+) -->$/);
    const corpo = linhas.join("\n").trim().replace(/\n/g, " ");
    if (!titulo || !busca || !corpo || Buffer.byteLength(titulo + corpo) > 3500 || /[\x00-\x1f]|```/.test(titulo + corpo))
      throw new Error(`Verbete inválido: ${titulo}`);
    const frases = busca[1]!.split("|").map((f) => {
      const termo = fold(f.trim()).replace(/[^a-z0-9=]+/g, " ").trim();
      if (!/^=?[a-z0-9 ]+$/.test(termo) || termo.length >= 128 || termos.has(termo))
        throw new Error(`Busca inválida ou repetida: ${f}`);
      termos.add(termo);
      return termo;
    });
    const chave = plataforma + "-" + frases[0]!.replace(/^=/, "").replaceAll(" ", "-");
    if (chave.length >= 64 || entradas.some((e) => e.chave === chave)) throw new Error(`Chave inválida: ${chave}`);
    entradas.push({ chave, plataforma, traduzida: true, fonte: "smolmoe",
      pagina: { nome: chave, descricao: titulo, exemplos: [{ descricao: frases.join("|"), comando: corpo, forma: "" }] } });
  }
  if (!entradas.length) throw new Error("Manual vazio");
  return ordenarEntradas(entradas);
}

export function lerPortugues(texto = readFileSync(arquivo, "utf8")): Entrada[] {
  return lerVerbetes(texto, "pt-br");
}

export function catalogoPortugues(): string {
  return gerar(lerPortugues(), "pt-br", new Set(), PONTOS, PALAVRAS, { glossario: {} });
}

if (import.meta.main) {
  const saida = process.argv[2];
  if (!saida) throw new Error("uso: bun scripts/manuais/portugues.ts SAIDA");
  writeFileSync(saida, catalogoPortugues());
}
