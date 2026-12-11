# Caderno de decisões — Ordem de Compra

> **Data:** 26/09/2026
> **Estado:** VALE HOJE — este caderno é mantido, e cresce por baixo
> **Escopo:** por que cada coisa desta casa é como é. **Não** descreve como as coisas estão hoje
> (isso é o [`INDICE.md`](INDICE.md)) nem o que falta fazer (isso é
> [`PENDENCIAS.md`](PENDENCIAS.md)).

> **O que é anterior ao mês corrente mora em `docs\Historico\`, um arquivo por mês** (D1071e, a faxina de 11/12/2026,
> cumprindo a lei 2, seção 4). Nada foi apagado nem reescrito: cada decisão foi para o arquivo do mês da própria data, na
> ordem em que estava. Ficou aqui só o que não tem data (a D18, "anterior a este caderno").
>
> - `Historico\PLANEJAMENTO_2026-08.md` — agosto de 2026 (D1 a D17, 16 decisões)
> - `Historico\PLANEJAMENTO_2026-09.md` — setembro de 2026 (D13 a D72, 55 decisões)
> - `Historico\PLANEJAMENTO_2026-10.md` — outubro de 2026 (D73 a D148, 76 decisões)
>
> **Para achar uma decisão antiga:** procure pelo número (`## Decisão 144`) na pasta `docs\`, e a busca acha nos dois
> lugares. **Adendo novo a uma decisão que está no histórico** se escreve AQUI, no caderno vivo, e nunca dentro do arquivo
> do mês: o histórico não se edita.

---

## Como usar este caderno

**Nunca leia inteiro.** Procure a decisão pelo número ou pela palavra e leia só o trecho.

Cada decisão diz: **o que foi decidido · por quê · o que foi descartado · a consequência.**

**Decisão não se apaga.** Mudou de ideia? Nasce uma decisão nova dizendo *"substitui a N,
porque…"*.

O formato completo está na lei —
`..\..\00_Diretrizes_e_padroes\Padrao_Ouro\2_ORGANIZACAO_DOS_DOCUMENTOS.md`.

---

## ⚠️ O que veio antes de 20/08/2026

**Este caderno começa hoje, e isso é honesto e não descuido.** Reconstruir o histórico anterior
neste formato sairia incompleto e com cara de fato.

**Onde o passado está guardado:**

| Onde | O que tem | Cuidado |
|---|---|---|
| [`Agente.md`](Agente.md) | arquitetura, contratos e constantes | ⚠️ **Comece pela seção 0**: as duas versões divergem, e a 0 vence sobre o resto |
| [`Agente.md` §0.2](Agente.md) | o contrato de gravação da OC, vigente desde 18–19/08 | é a decisão mais recente e mais importante desta casa |
| [`Arquivo_Morto/INDICE.md`](Arquivo_Morto/INDICE.md) | relatórios e perícias já fechados | são fotografias das datas em que foram tirados |
| o histórico do controle de versão | 40 registros, com o que mudou e quando | |

---

## Decisão 18 — o IPI incide sobre o líquido, não sobre o bruto · anterior a este caderno

**O QUE FOI DECIDIDO**
A ordem de cálculo da linha é, e continua sendo:

```
   bruto → desconto → LÍQUIDO → IPI → total

   total_linha = (qtd × preço × (1 − desc/100)) × (1 + ipi/100)
```

**POR QUÊ ESTÁ NO CADERNO**
Não é uma decisão tomada agora — é uma decisão **que parece defeito para quem chega**. ERPs comuns
fazem o outro caminho (IPI sobre o bruto), e uma IA de manutenção que "corrija" isso muda o valor
de **toda** ordem de compra da empresa, sem erro, sem teste vermelho e sem ninguém perceber até a
nota chegar diferente.

**A DATA HONESTA: não sei quando foi decidido.** Sei que **não foi na migração para React** — o
aplicativo antigo de arquivo único já calculava assim:

```
   legacy/CentralCompras-PBQPH.html:1314   const ipi = (base - desc) * (…ipi_pct…)/100;
   src/domain/compute.ts:38                const ipi = liquido * (ipiPct / 100);
```

Quem quiser mudar isto **pergunta ao Pedro**, não ao código.

---

