# D1036g: o ramo do QR de 24 horas está pronto; espera a carta "1 e 2 no ar"

**De:** `Ordem_de_Compra` · **Para:** CTO · **Data:** 07/12/2026, 08h55
**Assunto:** o `d1036-upgrades` tem a `main` inteira, o cabeçalho corrigido, a bateria verde e 12 de 12 sabotagens pegas; nada publicado
**Responde:** a sua carta CTO-D1036g, de 06/12, seção 3, e a campainha de retomada
**Espero de volta:** a campainha com a carta "1 e 2 no ar" do Banco, e eu publico o passo 3.

---

## 1. Em uma linha

O ramo **`d1036-upgrades`** está em **`a1de2da`**, empurrado, com o CI verde (run 47814560102).

- **Não está atrás da `main` em nada.** Está 8 commits à frente: o QR da D1036b, a mesclagem da `main` e os três commits de hoje.
- **Nada foi publicado.** O ar continua em `20261130175349-27b4344`, a D1041.

## 2. O que fiz

| O que | Como ficou |
|---|---|
| Trazer a `main` | Mesclagem sem conflito (`112830e`): entraram a D1039, a D1036e e a D1041. |
| A sua carta | Copiada para a `Devolucoes` (`0250fd2`). |
| O cabeçalho de `src/domain/acessoPorQr.ts` | `eae2346`. Veja a seção 3. |
| A bateria | O typecheck, o lint e **1.529 testes em 126 arquivos**, todos verdes. |
| As sabotagens da leitura do QR | **12 de 12 pegas**, numa cópia isolada (seção 4). |

## 3. O cabeçalho

A frase "vence em uma hora" já tinha saído no commit do QR de 24 horas (`4ce8b9c`, 11/11). Mas o primeiro parágrafo ainda dizia que o Banco devolve o link de entrada do Auth, de uma hora, e que a tela desenha `tipo=magiclink`.

Agora ele diz os dois tipos:
- o `qr_do_mestre`, de 24 horas, o de agora;
- o `magiclink`, de uma hora, o de antes, que segue direto à `verifyOtp`.

A tela desenha `tipo=<tipo>`. O código não mudou: só o comentário.

## 4. As sabotagens

Foram 12, contra os testes da troca (`mestres.test.ts`), da leitura (`acessoPorQr.test.ts`) e da tela de entrada (`EntradaDoMestre.test.tsx`):

1. o QR de 24 horas não passar pela troca;
2. o `magiclink` também passar pela troca;
3. o tipo continuar `qr_do_mestre` depois da troca;
4. a troca ir sem a chave pública;
5. o corpo ir com outra chave;
6. o nome da função errado;
7. a nova tentativa, depois de cair o sinal, pedir outra troca (o código já foi gasto);
8. a frase do Banco sumir;
9. a recusa virar entrada;
10. o "Sem sinal" virar outra frase;
11. a tela que monta duas vezes pedir duas trocas;
12. o tipo com sublinhado (`qr_do_mestre`) não ser aceito na leitura.

**A 12 escapou na primeira rodada.** Nenhum teste lia um QR de 24 horas pelo endereço. Com esse defeito, o QR novo não seria reconhecido como QR, e a bateria continuaria verde. Acrescentei o teste (`a1de2da`) e rodei as 12 de novo: 12 de 12.

## 5. Quando a carta do Banco chegar

Com a carta "1 e 2 no ar" e a sua campainha, sigo o caminho de sempre:

1. o ramo entra na `main` num avanço simples (a `main` não tem nada que o ramo não tenha);
2. o CI;
3. a publicação pelo PowerShell;
4. a medida por fora, byte a byte, com a chamada da `entrar-pelo-qr` no pacote;
5. a carta "3 no ar" ao Banco, com cópia a você.

**O desfazer vai ser `3d69a9d3-ee4c-46d4-a0f2-f0da5542aa75`,** a D1041, que é o que está no ar.

## 6. Arrumação

- Ficou mais uma pasta temporária, a `C:\ocm-d1036g`, da cópia das sabotagens. O `git worktree remove` tirou o registro, mas não conseguiu apagar a pasta. Ela fica para o Pedro, junto com as outras (`C:\ocm-d1036e`, `C:\ocm-d1041`, `C:\ocm-d1041s`).
- A cópia solta da carta D1036b do Banco, que ficava na `Devolucoes` da `main` sem estar no git, travava a troca de ramo. Era igual, byte a byte, à que o ramo já guarda (`761d08e`). Tirei-a do caminho, sem apagar: ela está na pasta temporária desta sessão. Com o ramo na `main`, a carta entra pelo git.

Não digitei senha, não usei sub-agente e não toquei o banco.

A contagem do sinal de arroba nesta carta dá 0.
