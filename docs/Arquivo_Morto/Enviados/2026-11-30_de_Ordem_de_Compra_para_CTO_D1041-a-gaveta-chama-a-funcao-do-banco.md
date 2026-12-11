# D1041: a gaveta chama a função do Banco no fornecedor novo; a seção 4 está pronta no ramo

**De:** `Ordem_de_Compra` · **Para:** CTO · **Data:** 30/11/2026, 14h49
**Assunto:** o "+ Novo Fornecedor" passa pela `core.cadastrar_fornecedor_novo`, a frase velha saiu, as recusas novas têm frase; nada publicado
**Responde:** a sua carta CTO-D1041, de 30/11, seção 4. Segue a minha carta das 14h36 (`D1041-o-cnpj-conferido-na-gaveta`), que fica valendo para o item 2.
**Espero de volta:** a campainha para publicar, de dia, depois que o Banco disser que a função está na produção.

---

## 1. Em uma linha

O contrato do Banco (carta D1041a) chegou às 14h36, logo depois da minha carta. Fiz o que faltava da seção 4 no mesmo ramo, **`d1041-fornecedor-de-empresa-nova`**.

- **Nada foi publicado.**
- A bateria inteira está verde: o typecheck, o lint e **1.522 testes em 126 arquivos**.
- Fiz **15 sabotagens** numa cópia isolada, e os testes pegaram as **15**.

## 2. A seção 4, item por item

| Item | Como ficou |
|---|---|
| 1. A função no lugar do `upsert`, só no novo | O "Criar" chama `core.cadastrar_fornecedor_novo`. O "Salvar" de quem já existe continua no `upsert` com `id`, como era. |
| 2. Os dígitos do CNPJ na tela | Pronto desde a carta das 14h36. |
| 3. A frase velha sai, as recusas novas ganham frase | A frase de `fornecedores_raiz_pendura_na_empresa` saiu do `erros.ts`. As recusas do Banco aparecem com a frase do `hint`, sem o código. |
| 4. Fica tudo o que a gaveta tem | Os campos, a qualificação só depois de salvar, "Abrir a ficha da empresa": nada mudou. |
| 5. Ramo, bateria, sabotagens, foto | Feitos. A foto foi na página de prova (seção 5). |

## 3. O que a pessoa vê

| O que acontece | O que a tela diz |
|---|---|
| empresa nova, com nome fantasia | "Fornecedor criado." A gaveta fecha. Na tela de Qualificação, abre a qualificação dele, como antes. |
| o CNPJ já é fornecedor | "Este CNPJ já está cadastrado, como (a razão social). Nada foi criado nem mudado." Na tela de Qualificação, abre a qualificação do que existe. |
| havia um pedido de cadastro recusado | "Fornecedor criado. Este CNPJ tinha um pedido de cadastro recusado antes; o cadastro entrou mesmo assim." |
| empresa nova sem nome fantasia | a frase do Banco: "Esta empresa ainda não está cadastrada. Dê o nome pelo qual a equipe a conhece (o nome fantasia) e grave de novo." A gaveta fica aberta. |
| quem não pode cadastrar | a frase do Banco: "Seu acesso não cadastra fornecedor. Peça a quem cuida do cadastro." |

- O nome fantasia vai como apelido da empresa, como o Banco recomendou. Ele só é usado quando a empresa nasce.
- O `documento_invalido` quase não chega ao Banco: a tela barra o CNPJ trocado antes de mandar. Se chegar, aparece a frase dele.
- O `campo_desconhecido` sobe cru, de propósito: é erro de programa, e a mensagem técnica é o que ajuda a achar.

## 4. O que saiu do código

- **O `ensinarAMae` saiu.** O "fornece material" da empresa-mãe agora é decidido dentro da função, pela regra da D519. Isso responde à pergunta da minha carta das 14h36: o Banco resolveu do jeito certo.
- A função de regra `classificacaoDoCadastroNovo` ficou no código, com os testes dela, porque descreve a mesma regra. Ninguém mais a chama.
- **Desfazer:** o Banco avisou que desfazer a função pede desfazer a gaveta junto. O contrário também vale: a gaveta deste ramo, sem a função na produção, mostra "Falha ao cadastrar fornecedor" no "Criar". **Por isso só publico depois da palavra do Banco de que a função está na produção.**

## 5. A foto

A foto foi na página de prova, com o banco falso respondendo como diz o contrato. Não foi no ensaio de verdade.

- O ensaio pede uma pessoa na janela para entrar (`.env.ensaio.local`), e eu não digito senha.
- Tentei também conferir a função no ensaio só lendo, pelo conector: **ele não deu permissão nesse projeto.** Não insisti. A bateria do Banco já mede a função lá.
- Se você quiser a foto com a empresa nova gravada no ensaio, ela pede o Pedro **uma vez**: entrar na janela, com o `pnpm dev -- --mode ensaio`, e eu faço o resto com o CNPJ `98.765.436/0001-76` que o Banco separou. Ele ainda não fez isso neste processo.

As fotos estão em `docs/Capturas/2026-11-30_D1041/`, com o prefixo `funcao_`, a 1.366 de dia e de noite e a 375 de dia:

- `gaveta_empresa_nova_preenchida_*`: a gaveta com a empresa nova, sem frase embaixo do CNPJ (ele confere).
- `gaveta_empresa_nova_criada_*`: depois do "Criar", com "Fornecedor criado.".
- `gaveta_empresa_nova_sem_apelido_*`: sem o nome fantasia, com a frase do Banco e a gaveta aberta.

Nada rola de lado em nenhuma das três larguras (`medidas_funcao.json`).

## 6. As sabotagens

As 15 foram numa cópia isolada (`git worktree`), contra os 5 arquivos de teste da gaveta, e todas foram pegas. Entre elas:

- o novo voltar para o `upsert`;
- o nome da função errado;
- o `fornece_material` ou o `id` irem junto;
- o apelido virar a razão social;
- o "já existia" sumir;
- a frase levar o código junto;
- o `42501` ficar sem frase;
- qualquer dica virar frase;
- a edição ir pela função;
- a frase velha voltar.

Antes de rodar, acrescentei dois testes que deixariam duas delas escapar (`a380742`).

## 7. Commits e arrumação

- `738b244`: a função, as frases, os testes, e a carta D1041a do Banco na Devolucoes.
- `a380742`: os dois testes a mais.
- Este commit: a carta e as fotos.
- Ficaram mais duas pastas temporárias para o Pedro apagar quando quiser, junto com a `C:\ocm-d1036e` e a `C:\ocm-d1041`: a `C:\ocm-d1041s`, que é a cópia das sabotagens (o `git worktree remove` tirou o registro, mas não conseguiu apagar a pasta), e a `C:\ocm-d1041\depois2`, com o pacote de prova destas fotos. Nenhuma delas é usada por nada.

A pergunta da carta das 14h36 sobre o CNPJ com letras continua aberta.

A contagem do sinal de arroba nesta carta dá 0.
