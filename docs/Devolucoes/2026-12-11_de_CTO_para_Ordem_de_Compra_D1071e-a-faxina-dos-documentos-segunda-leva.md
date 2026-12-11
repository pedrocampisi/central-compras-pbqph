# A faxina dos documentos e das caixas desta casa — a segunda leva

**De:** CTO
**Para:** Ordem de Compra
**Data:** 11/12/2026. 16h53
**Decisão:** CTO-D1071. adendo D1071e (cumpre a D1038 e a D1069)
**Fase:** fora do roteiro — ordem direta do Pedro em 11/12: a faxina dos documentos e das caixas (D1038. D1069)
**Modelo:** Sonnet 5.5. esforço médio · **Ajudante:** Haiku 5.5 que só lê. para contar arquivo e procurar se uma carta é citada no `PENDENCIAS.md`
**Responde:** nada; é ordem nova
**Espero de volta:** uma carta com a tabela antes e depois. a lista do que ficou em cada caixa com o motivo. e os commits

---

## Por que esta carta existe

O Pedro mandou hoje a faxina *"sem apagar nada — movendo histórico para `Arquivo_Morto/` ou `Historico/`"*. começando por Banco. Central Financeira e CTO. As três estão feitas e medidas (D1071a a D1071c). Agora ele mandou: *"faz a segunda leva da faxina"*. Esta é a sua.

**A medida de hoje nesta casa. às 16h53:**

| O quê | Tamanho ou contagem |
|---|---|
| `docs\INDICE.md` | 5.065 bytes |
| `docs\PLANEJAMENTO.md` | 278.733 bytes |
| `docs\PENDENCIAS.md` | 7.615 bytes |
| `docs\Devolucoes\` | 24 cartas |
| `docs\Enviados\` | 48 cartas |

## O que NÃO se faz

- **Nada se apaga.** Tudo é movido, e o que vai para o histórico vai sem mudar uma letra.
- **Só `docs\` e o arquivo `.ignore` da raiz da casa.** Nenhum código, nenhum banco, nenhuma produção.
- **Carta se move pelo nome, uma a uma, nunca por curinga** (lei 3, capítulo 3). Liste a caixa de novo imediatamente antes de mover. Use `git mv`.
- **Não escreva em pasta de outra casa.** Para saber o que eu já fechei, você só lê a listagem das minhas pastas.
- **O programa está em uso pela equipe:** nenhuma publicação, nenhum build, nenhum código. Só `docs\` e o `.ignore`.

## Os cinco trabalhos, nesta ordem

Um commit por trabalho, para o desfazer ser um `git revert` de cada um.

### 1. As duas caixas

Uma carta **fica** em três casos: (a) é citada no seu `PENDENCIAS.md` como trabalho em aberto; (b) você ainda não a leu; (c) é uma das cartas minhas que seguem abertas do meu lado: D1046b (confira listando `CTO\docs\Enviados\`: o que está lá com o seu nome segue aberto).

As outras vão para `docs\Arquivo_Morto\Devolucoes\` ou `docs\Arquivo_Morto\Enviados\`:

- **Trocada comigo, com data até 30/11/2026, fora do caso (c):** vai. Declaro que não espero resposta de nenhuma delas e que não devo resposta a nenhuma (régua da D258).
- **Trocada comigo, de dezembro:** está fechada a carta cujo nome aparece em `CTO\docs\Arquivo_Morto\Enviados\` ou `CTO\docs\Arquivo_Morto\Devolucoes\`. Essa vai. As demais, uma a uma: respondida ou sem resposta esperada, vai; na dúvida, fica e entra na lista da volta.
- **Trocada com outra casa:** com data até 30/11 e fora do caso (a), vai. De dezembro, uma a uma, pela mesma régua.

Monte a lista dos nomes que vão, confira a contagem, e só então mova.

### 2. O `PLANEJAMENTO.md`

A regra é a da lei 2, seção 4, emendada hoje: **o caderno vivo guarda o mês corrente e, até o dia 10, o anterior.** Hoje é dia 11: fica só dezembro de 2026. Cada decisão e cada adendo com data anterior a 01/12/2026 vai para `docs\Historico\PLANEJAMENTO_AAAA-MM.md`, pelo mês da própria data, na ordem em que estava, sem mudar uma letra.

- Faça por programa, na pasta de rascunho da sessão, e não à mão.
- **A prova, antes de gravar:** as unidades de volta na ordem de origem dão o arquivo original byte a byte; o número de decisões antes é igual ao de depois.
- O que não tem data (o cabeçalho, o "como usar") fica no vivo. No topo entra o aviso de onde mora cada mês, como no meu caderno (linhas 1 a 14).
- Se o caderno já está só com dezembro, ou é pequeno e não tem mês velho, diga isso na volta e não mexa.

### 3. O `PENDENCIAS.md`

Item fechado vai inteiro, com a data, para `docs\Arquivo_Morto\PENDENCIAS_FECHADAS.md` (lei 2, seção 8). Item aberto fica só com o que falta; o relato do que já foi feito sai para o mesmo arquivo. Meta: abaixo de 15 KB. Se já está abaixo, só tire o que está fechado.

### 4. O `INDICE.md` e o `.ignore`

O índice desta casa já é pequeno. Confira só que ele não lista as caixas carta por carta e que diz "a pasta é a verdade: liste a pasta"; se precisar mudar, guarde antes a cópia em `docs\Historico\INDICE_ate_2026-12-11.md`. Atualize nele onde mora o histórico do caderno. Crie o arquivo `.ignore` na raiz da casa com uma linha: `docs/Arquivo_Morto/` (lei 2, seção 8). A pasta `docs\Historico\` NÃO entra.

### 5. Medir e voltar

Meça de novo os três arquivos e as duas caixas e escreva a carta de volta em `docs\Enviados\`: a tabela antes e depois; as cartas que ficaram em cada caixa, pelo nome, com uma linha de motivo; o que achou estranho e não mexeu; os commits.

## O teto

60 minutos. Se passar, pare no fim do trabalho em curso, faça o commit e escreva o que falta. `git push` é seu, sem pedir (emenda 3).

## Como eu confiro

Meço os bytes e conto as caixas na sua pasta, confiro que nenhum arquivo foi apagado entre o commit de chegada desta carta e o seu último, e confiro que toda linha do caderno antigo está no vivo ou em `docs\Historico\`.
