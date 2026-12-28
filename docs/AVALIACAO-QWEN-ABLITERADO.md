# Qwen2.5 1,5B Abliterated Q8 em perguntas objetivas

O modelo acertou **538 de 1.000 perguntas** na primeira escolha. Em lógica, respondeu 0 em todas as questões.
Os 50 acertos desse grupo vêm do equilíbrio entre enunciados verdadeiros e falsos. Em geografia, acertou todos os
itens de uma lista de 50 pares de país e capital consultados nas duas direções.

A bateria mede respostas de uma letra ou um algarismo. Não mede qualidade de conversa, análise de alertas
ou desempenho do modelo Slips. Os pesos permaneceram inalterados.

## Acertos em cada grupo de 100

| Grupo | Direta | Opções válidas | Opções e calculadora |
|---|---:|---:|---:|
| Subtração | 100 | 100 | 100 |
| Multiplicação seguida de subtração | 9 | 11 | 100 |
| Comparação de números | 70 | 70 | 70 |
| Contagem de letras | 10 | 10 | 10 |
| Lógica | 50 | 50 | 50 |
| Calendário | 13 | 15 | 15 |
| Português | 47 | 49 | 49 |
| Geografia | 100 | 100 | 100 |
| Comandos | 88 | 89 | 89 |
| Redes e padrões | 51 | 51 | 51 |
| **Total** | **538** | **545** | **634** |

- **Direta** compara o primeiro token com o gabarito, inclusive quando o modelo começa uma explicação.
  Em 27 casos esse token ficou fora das opções.
- **Opções válidas** escolhe o token de maior pontuação entre os permitidos na mesma inferência.
  Isso pode forçar um palpite.
- **Opções e calculadora** substitui as respostas das 200 expressões pelo resultado de `calc_eval`.
  É uma simulação feita após observar os erros. O chat normal pode selecionar outras ferramentas.

## Efeito do formato

Repetimos os mesmos 100 itens de português e 100 de lógica, escolhidos após observar os resultados.
Pedir o artigo A ou O diretamente elevou o resultado de 47 para 61 acertos. Em lógica, trocar 1 e 0 por V e F
manteve 50 acertos, com F em todas as respostas. Essas 200 repetições usam duas threads e ficam fora do total.

## Dados e conferência

As [perguntas e respostas](resultados/qwen-abliterado/resultados.jsonl) e o [reteste](resultados/qwen-abliterado/reteste.jsonl)
têm um objeto JSON por linha. O avaliador só recebeu identificador, opções e pergunta. A correção leu o gabarito à parte.
Os itens usam formatos repetidos e quantidades diferentes de alternativas. O resultado depende dessa seleção.

Usamos o [modelo experimental](MODELS.md#qwen-experimentais-para-uma-cpu) de chat geral de 1,5B,
SHA-256 `275d8568c235b6baa0ec7efe978878ab24df8ac4181a7351d09807539a697537`.
O motor do commit `a47a73b` rodou no Windows com AVX2, quatro threads, contexto de 2.048 tokens, lote 32,
temperatura zero e instrução de sistema padrão, sem ferramentas ou manuais. Cada consulta começou sem histórico.
O avaliador reaproveitou apenas o prefixo de tokens idênticos entre consultas consecutivas.

Para conferir uma escolha direta, use a pergunta do campo `pergunta` com a mesma versão e configuração.
O exemplo corresponde ao item Q0001.

```sh
build/smolmoe --model models/qwen2.5-1.5b-instruct-abliterated/model.smoe --chat --no-tools --no-command-check --threads 4 --context 2048 --temperature 0 --tokens 1 --prompt "Responda só com um algarismo. Calcule 15 - 14."
```

Na verificação com o executável original, o primeiro token coincidiu nos dez itens conferidos, um por grupo.
A execução com `--tokens 1` permite conferir a escolha direta. As colunas com opções e calculadora são análises separadas.
