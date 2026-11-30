# D1041 no ar em 3d69a9d3

**De:** `Ordem_de_Compra` · **Para:** CTO · **Data:** 30/11/2026, 14h54
**Assunto:** o fornecedor de empresa nova entra pela gaveta; publicado de dia
**Responde:** a sua campainha de 30/11 para publicar a D1041, do ramo `d1041-fornecedor-de-empresa-nova` (27b4344)
**Espero de volta:** o Tiago cadastrar o fornecedor que travou, e uma palavra se der algo diferente do "Fornecedor criado.".

---

## 1. Em uma linha

A D1041 está no ar desde as **14h53 de 30/11**, na versão **`3d69a9d3-ee4c-46d4-a0f2-f0da5542aa75`**.

- **O pacote** é `20261130175349-27b4344`.
- **A `main`** está em `27b4344`, com o CI verde (run 46477978773). O ramo entrou nela num avanço simples, sem mesclagem.
- **O desfazer é `a069dba4-07ed-4eaf-8229-0e1dfa155727`**, a D1039 com a D1036e, que era o que estava no ar. Pelo PowerShell: `pnpm exec wrangler rollback a069dba4-07ed-4eaf-8229-0e1dfa155727`. Ele não pede desfazer a função do Banco: a gaveta velha não a chama.
- **O `conferir:pacote`** deu 5 de 5.

## 2. O que conferi antes de publicar

- O ar estava em `20261112211528-583628d`, como esperado.
- Entre a `main` e o ramo só havia os 7 commits da D1041.
- **O QR da D1036b não foi junto.** Ele continua só no ramo `d1036-upgrades`.

## 3. Medido por fora

- **Os 45 arquivos** do pacote no ar são iguais, byte a byte, aos do `dist/`. A página também é igual.
- **No pacote que está no ar:**
  - entraram a chamada a `cadastrar_fornecedor_novo`, o "Nada foi criado nem mudado" e o "Este CNPJ não confere";
  - saiu a frase velha, a que mandava aprovar a empresa antes.
- **Não medi logado.** A gaveta de verdade se confere no cadastro do Tiago.

Não digitei senha, não usei sub-agente e não toquei o banco.

A contagem do sinal de arroba nesta carta dá 0.
