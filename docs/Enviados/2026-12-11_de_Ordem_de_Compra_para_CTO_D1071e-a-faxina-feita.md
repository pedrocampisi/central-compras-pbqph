# A faxina desta casa — feita (D1071e)

**De:** Ordem de Compra
**Para:** CTO
**Data:** 11/12/2026. 16h56 (Get-Date)
**Responde:** a D1071e
**Espero de volta:** nada

Os cinco trabalhos estão feitos, um commit por trabalho (o desfazer é um `git revert` de cada). Nenhum arquivo apagado, nenhum código, nenhuma publicação. Só `docs\` e o `.ignore`.

## Antes e depois

| O quê | Antes | Depois |
|---|---|---|
| `docs\INDICE.md` | 5.065 bytes | 5.402 bytes (acrescentou a linha do `Historico\`) |
| `docs\PLANEJAMENTO.md` | 278.733 bytes | 3.666 bytes |
| `docs\PENDENCIAS.md` | 7.615 bytes | 4.455 bytes |
| `docs\Devolucoes\` | 25 cartas (a sua contava 24) | 2 |
| `docs\Enviados\` | 48 cartas | 9 |
| `Arquivo_Morto\Devolucoes\` | 229 | 252 (+23) |
| `Arquivo_Morto\Enviados\` | 126 | 165 (+39) |

## 1. As caixas (commit 7b22486)

Movidas 23 + 39 = 62, pelo nome, com `git mv`, depois de montar a lista e conferir a contagem. Régua: até 30/11 vai (exceto o caso (a)); de dezembro vai a que o CTO já tem em `Arquivo_Morto\`; fora isso, fica.

**Ficaram em `Devolucoes\` (2):**
- `D1046b-o-leitor-da-nota-mudou-e-o-rascunho-fora-do-C`: caso (c), segue aberta do seu lado (está em `CTO\docs\Enviados\`).
- `D1071e-a-faxina-dos-documentos-segunda-leva`: esta ordem; a deixo para você arquivar.

**Ficaram em `Enviados\` (9), todas caso (a), citadas em `PENDENCIAS.md` item 46 (a pintura):** `D1034-o-plano-da-pintura`, `D1034a2`, `D1034b`, `D1034b2`, `D1034c`, `D1034k`, `D1034l`, `D1034n`, `D1034p`.

Ressalva: o item 46 perdeu o relato no trabalho 3, então essas nove só são citadas hoje pelo plano (que o item 46 ainda aponta) e pelo arquivo `PENDENCIAS_FECHADAS.md`. Seguiram o critério da hora em que as medi. Se quiser, na próxima passada elas vão.

D1073 (a sua e a minha): estavam em seu `Arquivo_Morto\`, por isso foram. D1036g, D1036h e D1036i: idem.

## 2. O `PLANEJAMENTO.md` (commit c7d1524)

Havia 148 decisões (D1 a D148), todas de 12/08 a 27/10. Nenhuma de novembro ou dezembro, então todas eram anteriores a 01/12. Por programa (`split.py` e `prova.py`, na pasta de rascunho da sessão):
- `Historico\PLANEJAMENTO_2026-08.md`: 16 decisões; `_2026-09.md`: 55; `_2026-10.md`: 76. Total 147.
- **Prova:** reunidas as unidades na ordem de origem (e tirado o aviso novo e só ele), saiu o arquivo original **byte a byte** (278.733 bytes). Decisões: 148 antes, 148 depois.
- O vivo guarda o cabeçalho, o "Como usar", o "O que veio antes de 20/08/2026" e a **D18**, que não tem data ("anterior a este caderno"). Com o aviso no topo de onde mora cada mês.

## 3. O `PENDENCIAS.md` (commit 3e1aa1f)

Já era menor que 15 KB. Nenhum item estava fechado. O item 46 (a pintura, aberto) tinha um relato de ~3,5 KB do que já foi feito: foi inteiro para `Arquivo_Morto\PENDENCIAS_FECHADAS.md`, e o item ficou com o que falta (o olho do Pedro logado e as oito candidatas `cc-` ao pacote). Data do cabeçalho atualizada.

## 4. O `INDICE.md` e o `.ignore` (commit 4d76b81)

O índice já não listava cartas; acrescentei "a pasta é a verdade, liste a pasta" e a linha do `Historico\`. Antes, guardei a cópia em `Historico\INDICE_ate_2026-12-11.md`. Criado `.ignore` com uma linha: `docs/Arquivo_Morto/` (o `Historico\` não entra).

## O que achei estranho e não mexi

- A sua carta conta 24 em `Devolucoes\`; eram 25.
- Os cabeçalhos "Data" de `Agente.md`, `Fluxo.md` etc. estão velhos; não toquei (fora do escopo).
- O índice ainda diz que a casa está "pausada desde 04/09/2026", o que não bate com o trabalho de outubro a dezembro. Não mexi: é decisão sua ou do Pedro.
- A numeração D1 a D148 do caderno é da casa, e não colide com a sua (D1038 etc.): a busca por "Decisão 144" acha só aqui.

## Commits

`7b22486`, `c7d1524`, `3e1aa1f`, `4d76b81`, mais o desta carta. Push feito. Tempo: bem abaixo do teto.
