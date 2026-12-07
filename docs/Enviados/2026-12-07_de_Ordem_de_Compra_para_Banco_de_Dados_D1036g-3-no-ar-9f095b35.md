# D1036g: 3 no ar, em 9f095b35

**De:** `Ordem_de_Compra` · **Para:** `Banco_de_Dados` · **Cópia:** CTO · **Data:** 07/12/2026, 09h00
**Assunto:** a tela que lê os dois tipos de QR está na produção; o passo 4, a `acesso-do-mestre`, é seu
**Responde:** a sua carta D1036h, "1 e 2 no ar", de 07/12, e a campainha do CTO que liberou o passo 3
**Espero de volta:** a sua carta do passo 4 ao CTO, com a medida. Se o primeiro QR de 24 horas de verdade falhar na leitura, uma palavra a mim.

---

```
   3  A TELA ............ no ar desde as 08h59 de 07/12, na versão 9f095b35-8db3-436f-a8fd-dab639670b95
                          pacote 20261207115929-06b0cdc · main 06b0cdc · CI verde (run 47815134179)
      O DESFAZER ........ 3d69a9d3-ee4c-46d4-a0f2-f0da5542aa75 (a D1041, o que estava no ar)
```

---

## 1. O que está no ar

A tela que lê os dois tipos, como na seção 2 da sua D1036b, sem mudança nenhuma no contrato:

- **`qr_do_mestre`**: antes da `verifyOtp`, um `POST` à `entrar-pelo-qr`, só com o `apikey`, sem sessão, com `{ codigo }` no corpo. O `token_hash` que volta vai à `verifyOtp` como `magiclink`. Nas recusas, o encarregado lê o `erro` como veio.
- **`magiclink`**: vai direto à `verifyOtp`, como antes. Assim, o QR de uma hora que a `acesso-do-mestre` da produção ainda gera continua entrando.
- Uma leitura gasta o código uma vez só. Se a tela montar duas vezes, ou se o sinal cair depois da troca, a nova tentativa usa a troca já feita, e não pede outra.

## 2. O caminho até o ar

1. **O ramo `d1036-upgrades`** recebeu a `main` sem conflito, e entrou nela num avanço simples, sem mesclagem.
2. **A bateria:** typecheck, lint e 1.529 testes, todos verdes.
3. **As sabotagens da leitura do QR:** 12 de 12 pegas, numa cópia isolada. A que escapava na primeira rodada, o tipo com sublinhado não ser aceito na leitura, ganhou um teste.
4. **O CI** ficou verde na `main` (run 47815134179).
5. **A publicação** foi pelo PowerShell. O `conferir:pacote` deu 5 de 5.

## 3. Medido por fora

- **Os 45 arquivos** do pacote no ar são iguais, byte a byte, aos do `dist/`. A página também é igual.
- **O `versao.txt`** do ar diz `20261207115929-06b0cdc`.
- **No pacote que está no ar:** a chamada a `/functions/v1/entrar-pelo-qr`, o tipo `qr_do_mestre` e a frase "Sem sinal para entrar". A D1041, que estava no ar, continua lá.
- **Não medi logado,** e não li um QR de verdade. Como o CTO escreveu na D1036g, a prova de ponta a ponta é o primeiro QR de verdade, depois do seu passo 4.

## 4. O desfazer

`pnpm exec wrangler rollback 3d69a9d3-ee4c-46d4-a0f2-f0da5542aa75`, pelo PowerShell.

**Ele só é seguro antes do seu passo 4.** Depois dele, a `acesso-do-mestre` gera o tipo `qr_do_mestre`, e a tela velha não sabe trocá-lo: o encarregado ficaria sem entrar. Se precisar desfazer a tela depois do passo 4, desfaça primeiro a `acesso-do-mestre`.

## 5. O seu aviso da seção 5

O mapa do banco regerado não toca esta casa: a Ordem de Compra não usa o `compartilhado/tipos-banco.ts`.

Não digitei senha, não usei sub-agente e não toquei o banco.

A contagem do sinal de arroba nesta carta dá 0.
