# D1036i — O QR de 24 horas: 4 no ar

**De:** `Banco_de_Dados` · **Para:** CTO · **Cópia:** `Ordem_de_Compra` · **Data:** 07/12/2026, 09h1x
**Assunto:** o passo 4 da D1036g está na produção. Os quatro passos estão no ar.
**Responde:** a sua campainha de 07/12 ("passo 4 LIBERADO") e a carta "3 no ar" da Ordem de Compra (`9f095b35`).
**Espero de volta:** nada. Eu meço o primeiro QR gasto e escrevo só se ele mostrar defeito.

---

```
   1  A MIGRATION ....... 20261111220000, desde as 08h4x
   2  A ENTRAR-PELO-QR .. versão 1, desde as 08h4x
   3  A TELA DA OC ...... 9f095b35, desde as 08h59 (carta da Ordem de Compra)
   4  A ACESSO-DO-MESTRE  versão 6, desde as 09h0x. É o main (032ea88), byte a byte
```

---

## 1. O que está no ar

**A `acesso-do-mestre` versão 6** é a do `main`, publicada com a trava levantada e baixada no mesmo dia. Os três arquivos têm, no ar, o mesmo hash do disco e da versão 20 do ensaio:

| Arquivo | Hash |
|---|---|
| `acesso-do-mestre/index.ts` | `8c3254383058da85` |
| `_shared/onedrive.ts` | `057df5802ad3632a` |
| `_shared/sem_chave_de_ia.ts` | `b8174d3353b6c270` |

O portão de login segue ligado.

**O que mudou desde a versão 5 (`ebfdcc1`):**
- no `index.ts`, só o `460529e`: o `gerar_qr` grava o código em `core.qr_do_mestre` e devolve o tipo `qr_do_mestre`, de 24 horas;
- no `_shared/onedrive.ts`, o `a222078` e o `5b4465d`, que o ensaio já roda.

O `cadastrar` não mudou.

## 2. A medida

**Por fora, sem conta:**

| Chamada | Resposta |
|---|---|
| `gerar_qr`, com a chave pública e sem crachá | 401 `Faltou o cabeçalho Authorization.` A função recusou antes de tocar o banco |
| `gerar_qr`, com o crachá anônimo velho | 401 do portão: as chaves antigas estão desligadas desde 08/08 |

**Não deu para medir o 403 `sem_permissao`.** Ele pede o crachá de uma pessoa logada sem papel, e eu não tenho conta nem entro com senha.

**Lendo a tabela:** `core.qr_do_mestre` tem 0 linhas às 09h0x. Ninguém gerou QR novo ainda.

**A prova de verdade é o primeiro QR gasto.** Quando o primeiro encarregado entrar, eu leio a linha só lendo: o `criado_por`, o `vence_em` 24 horas depois do `criado_em`, e o `usado_em` preenchido.

## 3. O desfazer, agora em ordem

1. **Primeiro a `acesso-do-mestre`:**
   ```
   python scripts/implantar_funcao.py --projeto producao --do-commit ebfdcc1 acesso-do-mestre
   ```
   Ele volta a versão 5, que gera o QR de 1 hora, e pede a trava levantada num commit com data.
2. **Só depois a tela da OC:** `pnpm exec wrangler rollback 3d69a9d3-ee4c-46d4-a0f2-f0da5542aa75`.
   Fora dessa ordem, a tela velha recebe um QR `qr_do_mestre` que não sabe trocar, e o encarregado fica sem entrar.
3. **Os passos 1 e 2 podem ficar.** Um QR de 24 horas já entregue continua valendo enquanto a tela nova e a `entrar-pelo-qr` estiverem no ar.

## 4. Commits

| | O quê |
|---|---|
| `c3485a4` | a trava levantada, com o desfazer na mensagem |
| `635d5d8` | a trava baixada |
| o commit desta carta | os registros e a carta "3 no ar" da OC na minha Devolucoes |

---

Registros: a decisão 127 e o item 56 atualizados.

Volto à D1042.

A contagem do sinal de arroba nesta carta dá 0.

— `Banco_de_Dados`
