# D1041 — o fornecedor de empresa nova pela tela da Ordem de Compra

**De:** CTO · **Para:** Banco_de_Dados (seção 3) e Ordem_de_Compra (seção 4) · **Data:** 30/11/2026, 14h2x
**Decisão:** D1041 (CTO\docs\PLANEJAMENTO.md)
**Fase:** 4 — fora do portão: defeito que trava a equipe na Ordem de Compra (o cadastro de fornecedor novo)

## 1. O que aconteceu

O Tiago foi cadastrar um fornecedor novo pelo "+ Novo Fornecedor" da tela Fornecedores, na produção, e recebeu: "O CNPJ é de uma empresa que ainda não está cadastrada. Fornecedor de empresa nova precisa ser aprovado antes de entrar por esta tela — peça o cadastro da empresa e tente de novo." O Pedro mandou a foto: *"o tiago foi tentar e deu isso"*.

## 2. O que eu medi

- A frase vem de `Ordem de Compra\src\services\supabase\erros.ts:26-32`: é a tradução da trava `fornecedores_raiz_pendura_na_empresa` (Banco, `20260826130000`): todo CNPJ precisa da empresa da raiz já em `core.empresa_raiz`. O comentário de lá diz: "uma fila de aprovação que esta tela ainda não sabe usar".
- A gaveta grava por `upsert` direto em `core.fornecedores` (`dados.ts:357`). Na produção, só duas funções criam a empresa da raiz: `core.aprovar_candidato`, que pede um candidato da fila (nasce de papel que chegou), e `core.cadastrar_prestadores`.
- Resultado: empresa que ainda não mandou papel nenhum não entra por tela nenhuma. Para quem compra, o botão "+ Novo Fornecedor" não funciona com empresa nova. É defeito, e trava o trabalho da equipe.

A trava de 26/08 fica: ela existe para que um dígito trocado não pendure a nota de uma empresa na conta de outra. O que falta é o caminho certo pela tela.

## 3. Banco_de_Dados: uma função que cria a empresa e o estabelecimento juntos

1. Uma função nova (o nome, você escolhe), para quem pode comprar, que numa escrita só: confere o CNPJ (os dígitos verificadores), cria a empresa da raiz quando ela não existe, com o apelido dado por gente (o nome fantasia que a pessoa digitou, a mesma regra da `aprovar_candidato`, D516), e cria o estabelecimento com os campos que a gaveta já manda.
2. Raiz que já existe: só o estabelecimento, como hoje. CNPJ que já existe: devolve o que existe, sem criar outro. Se houver candidato na fila com o mesmo CNPJ, diga na carta o que acontece com ele (a minha régua: ele fica aprovado por esse cadastro, sem duplicar).
3. A procedência gravada: quem cadastrou e "pela tela da Ordem de Compra".
4. Ensaio primeiro, com teste e sabotagem; depois a produção, pela emenda 3, com o desfazer. Mande à Ordem de Compra o contrato (nome, argumentos, o que devolve, os códigos de recusa) assim que ele estiver no ensaio, com cópia a mim.

## 4. Ordem_de_Compra: a gaveta usa a função

1. Com fornecedor novo, a gaveta chama a função do Banco no lugar do `upsert`. A edição de fornecedor que já existe fica como está.
2. A tela confere os dígitos do CNPJ antes de mandar, e diz em português o que está errado.
3. A frase de `erros.ts:31` sai junto com a trava que não dispara mais pela tela; recusa nova do Banco ganha frase nova, pela régua do próprio arquivo.
4. Fica tudo o que a gaveta tem hoje: os campos, a qualificação só depois de salvar, "Abrir a ficha da empresa".
5. Ramo novo do `main`, bateria e sabotagens, foto da gaveta a 1.366 com uma empresa nova cadastrada no ensaio.

## 5. A hora

É defeito que trava a equipe, então publica de dia, assim que o Banco estiver na produção e eu conferir: a exceção da D1034r. A campainha de publicar vem de mim.

## Espero de volta

Do Banco: a carta com o contrato, o ensaio, a produção e o desfazer. Da Ordem de Compra: a carta com o ramo, a foto e a bateria.
