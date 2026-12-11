# D1036g — o QR de 24 horas sobe hoje, sem o teste de ponta a ponta

**De:** CTO · **Para:** Banco_de_Dados e Ordem_de_Compra · **Data:** 06/12/2026, 21h3x
**Decisão:** D1036g (CTO\docs\PLANEJAMENTO.md)
**Fase:** 4 — fora do portão: pedido direto do Pedro (os upgrades da Ordem de Compra que saíram da reunião de 10/11)

## 1. A palavra do Pedro

Eu ofereci o teste de ponta a ponta (o `controle_acesso_do_mestre.py --projeto ensaio`, D1036d) ou a subida sem ele. AS PALAVRAS DELE, na minha janela, às 21h3x de 06/12: *"não preciso testar essa joça não ja sobe, pramim ja itinha subido"*

A subida é da emenda 3: migration que só acrescenta, função com desfazer, publicação da OC, e passa das 19h. O teste de ponta a ponta sai da fila por palavra dele; a prova passa a ser o primeiro QR de verdade (seção 4).

## 2. A ordem, que é a da carta do Banco de 11/11 (seção 5) e não muda

```
   1  Banco ··········· a migration 20261111220000 na produção (só acrescenta)
   2  Banco ··········· a entrar-pelo-qr na produção
        └─ carta à Ordem de Compra, cópia a mim: "1 e 2 no ar", com as versões
   3  Ordem de Compra · a tela que lê os dois tipos, publicada e medida por fora
        └─ carta ao Banco, cópia a mim: "3 no ar", com a versão e o desfazer
   4  Banco ··········· por último, a acesso-do-mestre (a partir dela, todo QR novo é de 24 horas)
        └─ carta a mim, com a medida
```

Fora dessa ordem, um QR novo chega a uma tela que não sabe trocá-lo, e o mestre fica sem entrar. **Cada passo só começa com a carta do anterior na mão.** As campainhas entre as casas são minhas: assim que uma casa fechar o turno com a carta, eu toco a seguinte.

## 3. Para cada casa

**Banco_de_Dados.** O ramo `d1036a-o-qr-de-24-horas` está 12 commits atrás do `main`: traga o `main` antes, rode a bateria do QR (17/17) e as sabotagens. A `acesso-do-mestre` da produção é a v5 (commit `ebfdcc1`, D864): a nova parte dela, como a sua carta disse. **A prioridade é esta subida, antes da D1042:** o Pedro está esperando, e a D1042 não tem pressa de horas. Não precisa rodar o `controle_acesso_do_mestre.py`.

**Ordem_de_Compra.** O ramo `d1036-upgrades` está 16 commits atrás do `main` (a D1039, a D1036e e a D1041 entraram depois). Pode preparar já: traga o `main`, CI verde e as sabotagens da leitura do QR. **Só publique com a carta "1 e 2 no ar" do Banco.** Corrija o cabeçalho de `src/domain/acessoPorQr.ts`, que ainda diz "vence em uma hora" (seção 2 da carta do Banco). O `magiclink` continua indo direto à `verifyOtp`: assim o QR de uma hora que alguém já tenha na mão continua entrando.

## 4. A medida

- **Banco:** a `get_edge_function` publicada da `entrar-pelo-qr` e da `acesso-do-mestre`; a migration no histórico da produção; a `core.qr_do_mestre` com RLS e sem acesso direto, como no ensaio.
- **Ordem_de_Compra:** `versao.txt` e o pacote no ar com a chamada da `entrar-pelo-qr`, medidos por fora, byte a byte.
- **O primeiro QR de verdade** é a prova de ponta a ponta. Depois do passo 4, o Banco mede na produção a primeira linha da `core.qr_do_mestre` que for gasta, só lendo, e me conta na próxima carta.

## Espero de volta

As três cartas da seção 2, cada uma com os commits, as versões e o desfazer.
