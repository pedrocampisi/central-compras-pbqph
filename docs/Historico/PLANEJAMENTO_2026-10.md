# Caderno de decisões da Ordem de Compra — outubro de 2026 (histórico)

> As decisões desta casa com data de outubro de 2026 (D73 a D148, 76 decisões), tiradas do `docs\PLANEJAMENTO.md` em
> 11/12/2026 pela faxina (D1071e), na ordem em que estavam, sem mudar uma letra.
> **Este arquivo não se edita.** Decisão ou adendo novo vai no caderno vivo.

---

## Decisão 73 — no ar: o PDF da OC com o quadro PARA A NOTA FISCAL · 01/10/2026

**POR QUÊ (CTO-D659):** o CTO aprovou o `893e411` na D658, e o Pedro viu as imagens 1 e 2 e respondeu, na janela do
CTO: "ok, ficou bom assim". As duas perguntas da minha carta voltaram com a resposta de deixar como estava: a linha do
cuidado fica só para empresa, e o lembrete azul fica.

**O QUE MUDOU:**
- **A junção:** o ramo `d655-pdf-obra-na-nota` (`893e411`) entrou no `main` em `9ee32a3`, sem conflito, e o diff fora
  de `docs/` é vazio.
- **A bateria:** 630 testes, tipos e lint limpos, o `conferir` deu 7 de 7, e o CI está verde (36860059485).
- **Publicado** às 09h13 de 01/10: `8d25ed4b-0379-45da-8aa3-b2e4515f78ae`, versão `20261001121218-9ee32a3`, com 100%
  do tráfego.
- **O desfazer é `69af6378`.**
- **O banco não mudou.**

**A MEDIDA POR FORA:**
- O `versao.txt` servido é o novo.
- No pacote servido:
  - os textos do quadro, do lembrete e do destinatário novo estão lá;
  - "ENTREGAR EM", "CNO/CEI" e "CEI / Matr" aparecem 0 vezes; no código do `340a506`, apareciam 1 vez cada;
  - a carga pede a coluna `cno`.
- **O PDF baixado do site no ar não foi medido:** baixar pede login, e a sessão do ensaio venceu (pendência 13).
- **Logado:** não medido.

**DAQUI EM DIANTE:** a conferência do CTO por fora. A primeira OC emitida agora é o PDF real. A cópia `OC_empresas` e o
ramo podem sair, só por `git worktree remove`.

## Decisão 74 — a tela Qualificação, igual à planilha FO 8.4.1.1, no ramo · 01/10/2026

**POR QUÊ (CTO-D661, palavra do Pedro de hoje; a pausa sai só para este item):** foi a terceira vez que o Pedro
perguntou onde se qualifica fornecedor. O caminho tinha cinco passos e escondia a qualificação na ficha da empresa. A
resposta dele à tela no menu, igual à planilha: "pode, vamos ver se fica melhor".

**O QUE MUDOU**, no ramo `d661-tela-qualificacao` (`7821938`), **fora do `main` e NÃO publicado**:
- **"Qualificação" no menu**, abaixo de Fornecedores:
  - cinco abas na ordem da planilha;
  - uma linha por empresa, com a qualificação que vale;
  - as colunas da planilha;
  - em Materiais, a Permissão para compra.
- **A regra das linhas é lógica pura**, em `src/domain/telaDaQualificacao.ts`:
  - **quem diz qual vale é a `vigente` do banco**, não a data;
  - a Permissão sai de `emiteComASituacao`, a mesma função que a trava da emissão passou a usar, e pede ao menos uma
    ECR.
- **"+ Qualificar fornecedor" e "Requalificar" abrem o mesmo `QualificarDialogo`.**
  - O fornecedor fora do cadastro se cadastra pela mesma gaveta, que ganhou o `aoCriar`, e volta para qualificar.
  - Só quem emite OC qualifica.
- **A frase da trava** agora manda à tela nova.
- **A prova:**
  - 657 testes (eram 630);
  - seis sabotagens vermelhas;
  - CI verde (36863827719);
  - 66 fotos com dados inventados em `docs/Capturas/2026-10-01_D661/` no ramo.
- **O tamanho:** +887 linhas de código, abaixo das mil da lei, então sem perícia.
- **O banco não mudou.**

**DAQUI EM DIANTE:** o CTO confere as fotos e o ramo, e a publicação só sai com a carta curta dele.

## Decisão 75 — no ar: a tela Qualificação · 01/10/2026

**POR QUÊ (CTO-D662):** o CTO leu o diff do `7821938` fora de `docs/` e conferiu na produção, só lendo:
- as 9 linhas de Materiais estão qualificadas e todas têm ECR, então a Permissão diz "Sim" nas 9;
- em Projetos há 3 vencidas, e não 4: duas são da mesma empresa (D618).

Ele aprovou e mandou publicar. O retoque opcional dele, o selo que quebrava em 1920 com espaço sobrando, entrou na
mesma publicação porque era só estilo.

**O QUE MUDOU:**
- **O retoque** é uma regra só de estilo: de 1600px para cima, o selo da Situação não quebra.
  - As 22 fotos de 1366 e 375 saíram iguais, byte a byte, às aprovadas.
  - As de 1920 foram trocadas, e entraram a 01 e a 04 em 1920 escuro.
  - O ramo foi para `f8c9153`, com o CI verde (36865046753).
- **A junção:** o ramo entrou no `main` em `9d9e973`, e nada fora de `docs/` difere do ramo.
- **A bateria:** 657 testes, tipos e lint limpos, o `conferir` deu 7 de 7, e o CI está verde (36865296129).
- **Publicado** às 09h59 de 01/10: `aeec3fcc-bf11-4840-9749-5ac793f9f238`, versão `20261001125909-9d9e973`, com 100%
  do tráfego.
- **O desfazer é `8d25ed4b`.**
- **O banco não mudou.**

**A MEDIDA POR FORA**, no que o site serve:
- o `versao.txt` é o novo;
- a frase nova da trava aparece 1 vez, e a velha, 0;
- a linha do alto da tela, "Permissão para compra", "Cadastrar novo fornecedor" e "Só quem emite OC qualifica" estão
  lá;
- a regra do selo também (`@media (width>=1600px)`).
- **Logado:** não medido (pendência 13).

**DAQUI EM DIANTE:** o CTO avisa o Pedro, e ele vê a tela no ar com os dados de verdade. A cópia `OC_empresas` e o ramo
podem sair, só por `git worktree remove`, com o sim do Pedro.

## Decisão 76 — a busca pelo que bate melhor, o PDF com o apelido e os dois defeitos da 2026/010, no ramo · 04/10/2026

**POR QUÊ (CTO-D680, palavra do Pedro de hoje, com as fotos da 2026/010):**
- "queria a comarco e apareceu ABr gesso?";
- "O nome da OC precisa vir com o apelido e não esse nome gigantesco."

A pausa da casa não vale para esta lista.

**O QUE MUDOU**, no ramo `d680-busca-apelido-defeitos` (`c6c28a6`), **fora do `main` e NÃO publicado**:
- **A régua da Central nas sete buscas da OC** (`notaDaBusca` e `pelaNota`, em `domain/pesquisa.ts`):
  - o nome que a lista mostra conta de 0 a 3, e o resto leva 4;
  - na mesma nota, o inativo, o bloqueado, a obra encerrada e a OC cancelada descem;
  - sem busca, nada muda.
- **Na produção, só lendo, com "co" na lista da Nova OC:** a Comarco foi de 14º para 1º, e a ABR Gesso, de 1º para
  18º, entre 51.
- **O nome do PDF** vem pelo apelido (`apelidoDoFornecedor`) nas duas portas.
- **A linha de quantidade 0 não emite**, nem pela Nova OC nem pelo Histórico. Na Nova OC, a linha em branco some.
- **A leitura desfaz a entidade de HTML** (`&#x3D;`).
- **A prova:**
  - 689 testes (eram 657);
  - 16 sabotagens vermelhas;
  - CI verde (37204479177);
  - 58 fotos com dados inventados em `docs/Capturas/2026-10-04_D680/`, no ramo.
- **O tamanho:** +248 linhas de código, sem perícia.
- **O banco não mudou.** Recomendei ao CTO a mesma trava da quantidade no banco; a carta seria para o
  Banco_de_Dados.

**DAQUI EM DIANTE:** a conferência do CTO, e depois a publicação pela emenda 3.

## Decisão 77 — no ar: a busca pelo que bate melhor, o PDF com o apelido e os dois defeitos · 04/10/2026

**POR QUÊ (CTO-D683):** o CTO rodou a bateria numa cópia do ramo, fora desta pasta (689 verdes, tipos limpos), leu o
diff e viu as fotos 01, 02, 06 e 11. Aceitou os dois desvios do §2.2 (no Histórico contam a razão social e o número;
o documento colado conta) e mandou publicar. O §4.1 também foi aceito: a trava da quantidade 0 vai ao banco por carta
dele ao Banco_de_Dados, e a tela não espera por ela.

**O QUE MUDOU:**
- **A junção:** o ramo `d680-busca-apelido-defeitos` (`c6c28a6`) entrou no `main` em `c7afab3`, sem conflito, e nada
  fora de `docs/` difere do ramo.
- **A bateria:** 689 testes, tipos e lint limpos, o `conferir` deu 7 de 7, e o CI está verde (37205033220).
- **Publicado** às 10h19 de 04/10: `ca08eeee-7e62-480b-8092-818fa2035abd`, versão `20261004131812-c7afab3`, com 100%
  do tráfego.
- **O desfazer é `aeec3fcc`.**
- **O banco não mudou.**

**A MEDIDA POR FORA**, no que o site serve:
- o `versao.txt` é o novo, e a página, o código e o `sw.js` respondem 200;
- o aviso da linha zerada está lá nas duas portas ("está com quantidade 0" e "Abra a OC em Editar");
- a régua (`[^a-z0-9]+`), o apelido e a leitura que desfaz a entidade também.
- **Logado:** não medido (pendência 13). O CTO confere "co" na Nova OC pelo Chrome do Pedro, sem salvar nada.

**DAQUI EM DIANTE:** o CTO confere no ar e avisa o Pedro. A D685 (o PDF vai sozinho para a pasta da obra) vem a seguir.

## Decisão 78 — o PDF da OC vai sozinho para a pasta da obra, no ramo · 04/10/2026

**POR QUÊ (CTO-D685, palavra do Pedro de hoje):** "eu gostaria que vc guardado de forma automatica uma OC na pasta da
OBRA via mircrosoft graph". Até aqui o PDF ia pela pasta ligada em cada navegador, e o celular não ligava nenhuma. A
função `guardar-oc-na-obra` do Banco (D682) está na produção desde as 10h23 de hoje, com o ✓ em
`compras.oc_pdf_na_pasta`.

**O QUE MUDOU**, no ramo `d685-pdf-na-pasta-da-obra` (`b95634f`), **fora do `main` e NÃO publicado**:
- **Ao emitir, o Graph primeiro:**
  - a OC é gravada, e depois a função recebe o PDF e o nome com o apelido;
  - com 200, não salva de novo;
  - com qualquer outra resposta, ou nenhuma em 30 segundos, vai o caminho de hoje (a pasta do navegador ou o download);
  - o aviso diz a frase da função;
  - a emissão nunca desfaz por causa disso.
- **No Histórico, debaixo do status:** "✓ Na pasta" com o link, e o "Enviar" / "Reenviar", que chama a função e
  troca o arquivo sem fazer cópia.
  - Não ficou numa coluna própria: com ela, a tabela não cabia a 1366.
  - Quem só lê vê o ✓, mas não o botão.
- **A chamada vai por `fetch`, como a `extrair-itens`,** e não pelo `functions.invoke`: o pedido é o mesmo, e o
  `fetch` aceita o limite de tempo.
- **A prova:**
  - 712 testes (eram 689);
  - 18 sabotagens vermelhas;
  - CI verde (37207096754);
  - 24 fotos com dados inventados em `docs/Capturas/2026-10-04_D685/`, no ramo.
- **O tamanho:** +360 linhas de código, sem perícia.
- **O banco não mudou.** A função de verdade não foi chamada: a primeira emissão real do Pedro é a prova (D685 §4).

**DAQUI EM DIANTE:** a conferência do CTO, e depois a publicação pela emenda 3.

## Decisão 79 — no ar: o PDF da OC vai sozinho para a pasta da obra · 04/10/2026

**POR QUÊ (CTO-D691):** o CTO rodou a bateria numa cópia do ramo (712 verdes, tipos limpos), leu o código e viu as
fotos 01 a 03. Aceitou os dois desvios (o ✓ debaixo do status, e não numa coluna; o texto curto do botão) e mandou
publicar só este ramo.

**O QUE MUDOU:**
- **O desfazer foi anotado antes do pacote:** `ca08eeee` (a D680).
- **A junção:** o ramo `d685-pdf-na-pasta-da-obra` (`b95634f`) entrou no `main` em `aeba5a9`, e nada fora de
  `docs/` difere do ramo.
- **A bateria:** 712 testes, tipos e lint limpos, o `conferir` deu 7 de 7, e o CI está verde (37208154061).
- **Publicado** às 11h10 de 04/10: `003c223c-8f26-4921-b103-3f407935a693`, versão `20261004140940-aeba5a9`, com 100%
  do tráfego.
- **O banco não mudou.**

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo, e tudo responde 200;
- a chamada à função, a leitura do ✓, o "Na pasta", o "Reenviar" e o relógio de 30 s estão no código que o site serve.
- **Logado:** não medido (pendência 13).
- **A prova de verdade é a primeira emissão real do Pedro;** o CTO confere a pasta da obra.

**DAQUI EM DIANTE:** o CTO confere o ✓ no ar. A D693 (a tela "Material a chegar") vem a seguir.

## Decisão 80 — a tela "Material a chegar", do mestre de obra: as fotos no ramo · 04/10/2026

**POR QUÊ (CTO-D693, palavra do Pedro):** sai o bot do Telegram. Quem recebe o material é o mestre de cada obra, numa
tela simples no celular, só da obra dele, com preço e com o sem pedido. O primeiro passo são as fotos com dados de
mentira, sem esperar o Banco: o CTO confere e leva ao Pedro, que diz se está simples o bastante.

**O QUE MUDOU**, no ramo `d693-material-a-chegar` (`8ec0027`; as fotos são de `ea0f12b`), **fora do `main`, NÃO
publicado e NÃO ligado ao banco**:
- **A lógica pura (`src/domain/recebimento.ts`)** traduz a fala do mestre para o PS.02:
  - as três perguntas do escritório, mais o "Chegou tudo? / Só uma parte", que é entrega parcial e não "Não";
  - o "O que aconteceu?" vira observação, ou tratativa com dois ou mais "Não", pela mesma `pedeTratativa`.
- **A tela (`src/features/recebimento/`)** tem quatro estados: a lista, o receber, o sem pedido e o pronto.
  - Ela não fala com o banco: recebe os pedidos e as funções de gravar de quem a monta.
  - Nenhuma palavra do escritório aparece; um teste confere.
  - Letra de 18 px, botões de 64 px, uma ação laranja por tela, o Creme no claro e no escuro.
  - Se a gravação falha, nada do que ele preencheu se perde enquanto a tela está aberta.
- **A prova:**
  - 737 testes (eram 712);
  - 16 sabotagens vermelhas;
  - CI verde (37209382216);
  - 12 fotos a 375 em `docs/Capturas/2026-10-04_D693/`, no ramo.
- **Um defeito achado ao escrever a carta:** sem data, o cartão dizia "Combinado para sem dia combinado". Consertado no
  segundo commit, com teste.
- **O tamanho:** 933 linhas novas fora dos testes. Com a ligação e o escritório, passa de mil: perícia pela §9.5.
- **O banco não mudou.** O desenho do Banco (cópia da D693) cabe na tela como ela está.

**DAQUI EM DIANTE:**
- a conferência do CTO e a palavra do Pedro sobre as fotos;
- depois, a volta do Banco aprovada, e a ligação:
  - o contrato;
  - o rascunho no aparelho, para o sinal fraco;
  - o dia combinado, se vier a coluna;
  - o Histórico e a fila do sem pedido.

## Decisão 81 — a tela do mestre aprovada; o passo 1 da D696 no ramo · 04/10/2026

**POR QUÊ (CTO-D696, D697 e D698):** o CTO viu as 12 fotos, e o Pedro disse "ok" às seis telas. O CTO pediu dois
retoques. O Pedro decidiu pela "Entrega prevista" na OC e pelo acesso por QR, que o engenheiro também gera na obra. A
ordem: primeiro o que não depende do Banco, depois a ligação, o escritório e a tela "Mestres". A perícia é do perito
(o Codex), uma só, sobre os dois ramos completos (D698).

**O QUE MUDOU**, no ramo `d693-material-a-chegar` (`a77bfe1`), **NÃO publicado e NÃO ligado ao banco**:
- **Os retoques:**
  - "Chegou material sem pedido" fica no alto da lista;
  - o "Sair" pergunta antes, porque sem senha voltar é pedir um QR novo.
- **A "Entrega prevista":**
  - um campo de data opcional na Nova OC;
  - "ENTREGA PREVISTA" no PDF;
  - a chave `entrega_prevista` no cabeçalho da `salvar_oc` e na leitura.
  - **Espera a coluna do Banco.** Sem ela, a data se perderia sem aviso.
- **O rascunho no celular** (`fila.ts`, `guardaDoAparelho.ts`):
  - cada toque fica no IndexedDB do aparelho, com a foto;
  - o "Pronto" guarda antes de mandar;
  - sem sinal, manda sozinho ao abrir, quando a rede volta e a cada 30 s, com a mesma chave;
  - a recusa do banco (`RecusaDefinitiva`) para a fila e mostra o motivo;
  - o cartão guardado não abre, para não receber duas vezes.
- **A prova:**
  - 751 testes;
  - 19 sabotagens vermelhas;
  - CI verde (37210704505);
  - o IndexedDB provado num navegador de verdade, a 375, com recarga, foto e volta do sinal;
  - 6 fotos em `docs/Capturas/2026-10-04_D696/`, no ramo.
- **A carta ao Banco (D697):**
  - **O endereço do QR é `https://compras.campisi.com.br/`**, que já está na lista do Auth.
    - O "Esqueci minha senha" da OC não diz para onde voltar, e por isso cai no `site_url`, que é o da Central.
    - O "mesmo endereço do Esqueci" não serviria.
  - **Os três pedidos:** a coluna `entrega_prevista`; a `chave` de cada envio, que devolve "já estava"; e a entrega do
    mestre sem exigir a versão da OC.
- **O tamanho:** cerca de 1.450 linhas novas fora dos testes, entre a D693 e a D696. A perícia do perito vem antes da
  produção.

**DAQUI EM DIANTE:**
- a volta do Banco;
- a ligação: a lista, a entrega, a foto, o sem pedido, a fila do escritório e o Histórico;
- a tela "Mestres" com o QR, e o iPhone medido (o login dentro do ícone instalado);
- as fotos ao CTO;
- o aviso de ramo completo para a perícia.

## Decisão 82 — o "Esqueci minha senha" volta para a OC: no ramo · 04/10/2026

**POR QUÊ (CTO-D700):** no trabalho do mestre, achei que o "Esqueci" da OC não diz para onde voltar. Por isso o link
caía no endereço padrão do login, que é a Central. A pessoa gravava a senha lá e tinha de achar a OC sozinha, e a tela
"Definir nova senha" da OC nunca rodou na produção. O CTO mandou consertar num ramo pequeno, separado do ramo do
mestre.

**O QUE MUDOU**, no ramo `d700-esqueci-volta-para-a-oc` (`bf1b026`), **NÃO publicado**:
- **A linha:** `redirectTo: 'https://compras.campisi.com.br/'` no "Esqueci" e no "Primeiro acesso", que usam a mesma
  chamada.
- **A metade que recebe:** provada com o App de verdade e o evento de recuperação simulado.
  - a tela abre, e não a lista;
  - a senha vai ao login, e a pessoa entra;
  - a falha diz o que houve e deixa tentar de novo.
- **A prova:**
  - 716 testes;
  - 8 sabotagens vermelhas;
  - CI verde (37211710363);
  - 2 fotos a 375 em `docs/Capturas/2026-10-04_D700/`, no ramo.
- **Sem e-mail real, sem senha digitada por agente.** O banco não mudou.

**DAQUI EM DIANTE:** a conferência do CTO, depois a emenda 3. A primeira recuperação real é a prova final.

## Decisão 83 — no ar: o "Esqueci minha senha" volta para a OC · 04/10/2026

**POR QUÊ (CTO-D701):** o CTO conferiu o ramo `bf1b026` e o CI dele, leu a linha do `redirectTo` e os quatro testes
da tela "Definir nova senha", e viu a foto a 375. Entre o que estava no ar e a base do ramo não havia código novo, e
por isso ele mandou publicar só este conserto.

**O QUE MUDOU:**
- **O desfazer foi anotado antes do pacote:** `003c223c` (a D691).
- **A junção:** o ramo `d700-esqueci-volta-para-a-oc` (`bf1b026`) entrou no `main` em `c1bfbf5`, e nada fora de
  `docs/` difere do ramo.
- **A bateria:**
  - a primeira rodada no `main` deu 1 vermelho em 716, no teste do título uma vez só (D643, a Nova OC);
  - sozinho, ele passou três vezes; a bateria inteira de novo deu 716 de 716; o CI ficou verde (37212046780);
  - o código é igual ao do ramo, e por isso li como teste que às vezes falha por tempo. Se voltar, vira pendência.
- **Tipos e lint limpos, o `conferir` deu 7 de 7.**
- **Publicado** às 12h14 de 04/10: `4da03d09-20ec-42fd-9f9b-8e1f60191c3b`, versão `20261004151414-c1bfbf5`, com 100%
  do tráfego.
- **O banco não mudou.** Nenhum e-mail saiu, e nenhum agente digitou senha.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo, e tudo responde 200;
- o código que o site serve chama `resetPasswordForEmail(..., {redirectTo})` com `https://compras.campisi.com.br/`, e
  tem a tela "Definir nova senha".
- **A prova de verdade é a primeira recuperação real.** Se alguém disser que o link abriu a Central, avisa-se o CTO.

**DAQUI EM DIANTE:** o CTO confere a versão no ar. O app do mestre (pendência 28) segue esperando a volta do Banco.

## Decisão 84 — o ramo do mestre completo: a ligação, o escritório, a tela "Mestres" e o QR · 04/10/2026

**POR QUÊ (CTO-D696 §5, D698; Banco D697):** o Banco fechou o ramo dele no ensaio (`dd852d2`) com o contrato inteiro:
a lista, a entrega sem versão, a chave do envio, a fila do sem pedido e as três portas do acesso. Faltava a OC ligar
nele, fazer o lado do escritório e a tela "Mestres", medir o iPhone e mandar as fotos.

**O QUE MUDOU**, no ramo `d693-material-a-chegar` (`7bb679e`), **NÃO publicado**:
- **A ligação:** a tela do mestre usa o contrato do Banco como está. A régua da fila é a tabela do §4 dele: espera,
  tenta uma vez (`23505`) ou para e mostra. O envio parado fica à vista, com a mensagem.
- **O escritório:**
  - a aba "Recebimentos", com a fila do sem pedido, o "Ligar a uma OC" e o "Descartar" com motivo;
  - a última entrega no Histórico;
  - o "Chegou só uma parte" no "Registrar entrega".
- **A tela "Mestres"** (admin e engenharia): cadastrar, pôr na obra e tirar, gerar o QR com o tempo que falta,
  desligar e religar.
- **O iPhone, medido na fonte da Apple (WWDC23):** o ícone não divide cookies nem memória com o Safari.
  - O QR leva à OC com o código depois do `#`, e nada vai a servidor nenhum.
  - No iPhone, fora do ícone, a OC não gasta o código e pede o ícone; o ícone lê o mesmo QR pela câmera e entra.
  - No Android e no computador, entra na hora.
- **Duas bibliotecas novas**, a confirmar pelo CTO: `qrcode-generator` 2.0.4 (MIT) e `jsqr` 1.4.0 (Apache-2.0). O
  leitor fica num pedaço à parte (47 KB comprimidos).
- **A prova:**
  - 895 testes; tipos e lint limpos;
  - 67 sabotagens novas, todas vermelhas;
  - CI verde (37218498162);
  - 22 fotos a 375, claro e escuro, de `10` a `20`, em `docs/Capturas/2026-10-04_D696/`, no ramo. A foto 12 achou a
    lista do "Ligar" sem estilo, já corrigida.
- **O tamanho:** cerca de 4.300 linhas de código e 2.500 de teste. A perícia do perito vem antes de publicar.
- **O que não está provado:** um iPhone de verdade, e a entrada pelo código (`verifyOtp`) contra o login de verdade.
  Esta casa não entra com senha: pedi ao Banco a prova no ensaio.
- **As cartas:** ao CTO (`D696-o-ramo-completo-para-a-pericia`) e ao Banco (`D697-o-ramo-ligado-e-dois-pedidos`: a
  prova da `verifyOtp` e o nome das obras do mestre).
- **O banco não mudou.**

**DAQUI EM DIANTE:** o CTO confere as fotos e as leva ao Pedro, e decide as bibliotecas; o Pedro dispara a perícia
sobre os dois ramos; o Banco prova a `verifyOtp`. Publicar, só com carta do CTO, e com o ramo do Banco no ar antes.

## Decisão 85 — o "Em qual obra?" com o nome de todas as obras do mestre · 04/10/2026

**POR QUÊ (Banco-D710, CTO-D711):** o Banco provou no ensaio que o código do link entra pela `verifyOtp`, e o QR fica
como está. E criou a `core.obras_do_mestre_com_nome()`. Até aqui, uma obra do mestre sem pedido a caminho aparecia
como "Obra 2" no "Em qual obra?". O CTO pediu a troca antes de chamar o perito.

**O QUE MUDOU**, no ramo `d693-material-a-chegar` (`99c0588`), **NÃO publicado**:
- a lista do mestre lê as obras pela `obras_do_mestre_com_nome`: o nome vem do banco, na ordem dele;
- sem nome do banco, vale o do pedido; a obra de um pedido que o banco não mandou entra no fim;
- **a prova:** 897 testes; tipos e lint limpos; 7 sabotagens, todas vermelhas; CI verde (37220463205);
- a foto `21_em_qual_obra_com_o_nome_375` (claro e escuro), em `docs/Capturas/2026-10-04_D696/`, no ramo: duas
  obras, uma sem pedido a caminho, as duas com nome.
- **O banco não mudou** por esta casa.

**DAQUI EM DIANTE:** o CTO chama o perito com este commit. Depois, a triagem, o ensaio no iPhone e a publicação pela
carta dele.

## Decisão 86 — a perícia do app do mestre: os achados da OC medidos e consertados no ramo · 05/10/2026

**POR QUÊ (CTO-D718):** o perito (o Codex) leu os ramos do mestre e trouxe nove suspeitas. São da OC as 3, 5, 6 e
9, e o lado da tela da 7. O CTO mandou medir cada uma pelo "como conferir" e consertar no ramo o que reproduzisse.

**O QUE MUDOU**, no ramo `d693-material-a-chegar` (`a6a7242`, sobre o `99c0588` periciado), **NÃO publicado**:
- **Primeiro a medida:** cada teste foi escrito pelo caminho do perito e ficou vermelho no código periciado; só
  depois veio o conserto. As quatro reproduziram.
- **Achado 3:** a guarda do celular ganhou dono. Cada conta lê, lista e apaga só o que é dela, e a fila de uma nunca
  vai com a sessão da outra. Trocar a conta troca a tela inteira.
- **Achado 5:** a obra da máscara vai na consulta da fila do escritório, em cada página.
- **Achado 6:** a tela só diz "guardado no celular" quando o celular guarda; sem IndexedDB, pede para não fechar o
  app. Gravar e apagar só terminam quando a transação fecha. A prova usa um IndexedDB falso com o "disco" fora da
  guarda.
- **Achado 9:** a lista do mestre e as obras vão página por página até a contagem, com desempate; a lista pela metade
  acusa.
- **Achado 7, o lado da tela:** não muda. O texto dos dois "Não" vai inteiro em `tratativa`; a perda é na conversão
  do banco, e o conserto é do Banco. Um teste prende o contrato.
- **A prova:** 920 testes; tipos e lint limpos; 15 sabotagens, todas vermelhas; CI verde (37309753859).
- **A carta:** `2026-10-05_de_Ordem_de_Compra_para_CTO_D718-os-achados-da-oc-medidos-e-consertados.md`, com as
  digitais.
- **O banco não mudou** por esta casa.

**DAQUI EM DIANTE:** a triagem do CTO. Conserto de perícia não chama perícia nova (lei 3 §9.5). Depois, o ensaio no
iPhone e a publicação pela carta dele.

## Decisão 87 — o recado próprio da lista que não chegou inteira · 05/10/2026

**POR QUÊ (CTO-D719):** o CTO conferiu a medida da perícia (`a6a7242`). Ele pediu o recado que a carta deixou em
aberto: quando a lista do mestre não chega inteira, a tela dizia "Sem sinal", e esse recado era falso. O teste do
iPhone saiu (D716): o aparelho de verdade se prova no primeiro uso, na produção, com o engenheiro ao lado, e esta casa
fica de prontidão para consertar no mesmo dia.

**O QUE MUDOU**, no ramo `d693-material-a-chegar` (`af84116`), **NÃO publicado**:
- **`ListaPelaMetade`:** o `todasAsLinhas` acusa com um tipo próprio quando a lista vem sem a contagem ou incompleta.
  Para quem já lia a mensagem, nada muda.
- **A tela do mestre diz o que é:**
  - com a lista guardada: "A lista nova não chegou inteira. Esta é a das 9h20.";
  - sem lista guardada: "A lista de pedidos não chegou inteira.", com "Tentar de novo";
  - sem sinal, como antes.
- **A prova:** 924 testes; tipos e lint limpos; 5 sabotagens, todas vermelhas; CI verde (37311197239); a foto
  `22_a_lista_nao_chegou_inteira_375` (claro e escuro), em `docs/Capturas/2026-10-04_D696/`, no ramo.
- **O teste da D643 oscilou de novo** numa rodada, e passou sozinho e na bateria seguinte (pendência 30).
- **O banco não mudou** por esta casa.

**DAQUI EM DIANTE:** a triagem do CTO, quando o Banco medir os achados dele. Depois, a carta da produção.

## Decisão 88 — no ar: o app do mestre e o lado do escritório · 05/10/2026

**POR QUÊ (CTO-D720/D721):** a triagem aceitou os achados da OC (3, 5, 6 e 9), consertados no ramo. O CTO mandou
fundir e publicar só depois da campainha do Banco. Ela tocou às 10h4x de 05/10: o contrato do mestre está na produção
(migrations `20261004120000` e `20261004120100`, bordas do commit `353e431`).

**O QUE MUDOU:**
- **O desfazer foi anotado antes da junção:** `4da03d09` (a D701), `versao.txt` `20261004151414-c1bfbf5`. Se for
  preciso desfazer tela e banco, a tela volta primeiro.
- **O contrato foi lido no mapa da produção** (`compartilhado/tipos-banco.ts`, 05/10 10h45). As sete coisas que o
  ramo chama estão lá, com os argumentos certos. Nenhum código desta casa importa o mapa.
- **A junção:** o ramo `d693-material-a-chegar` (`af84116`) entrou no `main` em `a335f66`, sem conflito, e nada fora
  de `docs/` difere do ramo.
- **Um tropeço:** a pasta do `main` não tinha as duas bibliotecas da D710 instaladas. Foram instaladas pelo arquivo de
  versões travadas, sem mudar versão nenhuma.
- **A bateria:** 924 testes, tipos e lint limpos, o `conferir` deu 7 de 7, o CI ficou verde (37319983083), e a
  conferência do pacote deu 5 de 5.
- **Publicado** pelo PowerShell às 10h53 de 05/10: `73d2b3db-0c22-44bd-b7cf-e2641e4f8614`, versão
  `20261005135251-a335f66`, com 100% do tráfego.
- **O banco não mudou** por esta casa. Nenhum mestre de teste, nenhum e-mail, nenhuma senha.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo; a página, o código, o `sw.js` e o pedaço do QR respondem 200;
- o código servido tem a "Entrega prevista", "Recebimentos", "Mestres", as funções do mestre e os recados da perícia;
- o "Esqueci" continua mandando para `https://compras.campisi.com.br/`;
- a página de entrada abriu no navegador sem erro no console;
- **não provado por fora:** as telas com dados de verdade, porque é preciso entrar com conta. A prova é o primeiro uso.

**DAQUI EM DIANTE:** o CTO confere a versão no ar. No dia do primeiro mestre de verdade (D716), esta casa fica de
prontidão até o primeiro recebimento sair.

## Decisão 89 — os três pedidos do Pedro (D728): a sigla ECR, a entrega no dia seguinte e o "?" da qualidade · 05/10/2026

**POR QUÊ (CTO-D728):** o Pedro mandou ao CTO três fotos da OC (o catálogo, a Nova OC e o "Qualificar agora"), com
três pedidos: dizer o que a sigla ECR significa; deixar a entrega prevista já no dia seguinte; e explicar o que faz um
fornecedor atender o critério de qualidade. A pausa de 04/09 abriu só para esta lista.

**O QUE MUDOU**, no ramo `d728-tres-pedidos` (`b226682`), **NÃO publicado**:
- **A sigla:**
  - o catálogo virou "Catálogo de ECRs", com a sigla por extenso sob o título;
  - nas outras telas, um "?" na primeira vez que a sigla aparece, um só por tela, com o mesmo texto em todas
    (`O_QUE_E_ECR`, em `src/domain/ecr.ts`). O `FieldGroup` passou a aceitar um "?" ao lado do título.
- **A entrega prevista:**
  - a OC nova e a duplicada nascem com o dia seguinte ao da Data (`src/domain/entregaPrevista.ts`);
  - a entrega acompanha a Data até o engenheiro mexer nela. Quem guarda isso é o estado da OC em edição
    (`entregaAcompanha`, `startNova`, `mudarData`);
  - o rascunho salvo e a OC que já existe ficam com o que têm.
- **O "?" dos critérios:**
  - a fonte é o PS.02 vigente: o item 2 e o parágrafo do PSQ, e o item 5, dos laboratórios. Ele foi lido no Dropbox
    do SGQ e nada foi copiado;
  - o "?" vai só onde o PS.02 diz algo além da pergunta: Materiais 1 e os três do controle tecnológico
    (`src/domain/ajudaDosCriterios.ts`);
  - as perguntas do banco não mudaram. As cinco diferenças entre a pergunta e o PS.02 e a referência ao item 6
    (que no PS.02 de hoje é o item 5) foram contadas ao CTO, sem troca.
- **A prova:** 945 testes; tipos e lint limpos; 7 sabotagens, todas vermelhas; CI verde (37375832445); 14 fotos em
  `docs/Capturas/2026-10-05_D728/`, no ramo, sobre um banco falso.
- **O banco não mudou.**

**DAQUI EM DIANTE:** a avaliação do CTO. Aprovado, publica-se, fora do dia do primeiro uso do mestre.

## Decisão 90 — no ar: os três pedidos do Pedro · 05/10/2026

**POR QUÊ (CTO-D729):** o CTO aprovou o ramo inteiro. Ele conferiu o CI, leu o código da entrega, olhou as 14 fotos e
conferiu os textos do "?" contra o PS.02. Aceitou também a duplicada com o dia seguinte, e mandou publicar fora do dia
do primeiro uso do mestre, que ainda não foi marcado.

**O QUE MUDOU:**
- **O desfazer foi anotado antes da junção:** `73d2b3db` (o app do mestre, D721).
- **A junção:** o ramo `d728-tres-pedidos` (`b226682`) entrou no `main` em `6a98fa9`, sem conflito, e nada fora de
  `docs/` difere do ramo.
- **A bateria:** 945 testes, tipos e lint limpos, o `conferir` deu 7 de 7, e o CI ficou verde (37376937795).
- **Publicado** pelo PowerShell às 18h38 de 05/10: `2ab2ba5b-e64c-4b5c-9029-0e3d4635fc65`, versão
  `20261005213744-6a98fa9`, com 100% do tráfego.
- **O banco não mudou.**

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo, e tudo responde 200;
- o código servido tem "Catálogo de ECRs" (e o nome antigo, nenhuma vez), a sigla por extenso, os "?" com as duas
  fontes do PS.02 e a entrega que acompanha a Data;
- o "Esqueci" continua mandando para `https://compras.campisi.com.br/`.

**DAQUI EM DIANTE:**
- o CTO confere por fora;
- duas pendências da casa ficam para depois, sem mexer agora (pendências 33 e 34);
- o "item 6" do PS.02 e as cinco diferenças entre as perguntas e o PS.02 foram ao Pedro pelo CTO.

## Decisão 91 — o PS.02 no sistema (D730): a página, o PDF e o caminho do "?", no ramo · 06/10/2026

**POR QUÊ (CTO-D730, palavra do Pedro: "trazer a PS.02 para o sistema... Para ela servir como um Manual", e "pode
mandar"):** o procedimento de compras do SGQ vira o manual da equipe, pelo caminho das ECRs (D586, D588 e D589). O
Banco guarda o texto e o histórico em `core.procedimentos` e `core.procedimento_revisoes`, e só o Pedro revisa. A OC
mostra. A pausa de 04/09 abriu só para esta lista.

**O QUE MUDOU**, no ramo `d730-ps02` (`cf9413e`), **NÃO publicado**:
- **A página "Procedimento de Compras (PS.02)"**, no menu depois do Catálogo de ECRs:
  - mostra o cabeçalho, o sumário, o "Como usar", o fluxo e as seções 1 a 7, com o selo, o "?" e os blocos na ordem
    do documento;
  - o histórico de revisões é a seção 7, e o rodapé vem só na primeira parte;
  - os cartões do fluxo vão sem emoji e levam às linhas do documento (`materiais`, `servicos`, `locacao`,
    `projetos`);
  - o pulo é direto, sem animação, e marca o lugar.
- **O PDF segue a impressão do próprio HTML:** sem o fluxo, o sumário e os "?"; 3 páginas, 147 KB
  (`generateProcedimentoPdf.ts`).
- **O "?" dos critérios** ganha "ver no PS.02, item 2" ou "item 5". Com algo marcado na caixa de qualificar, ela
  pergunta antes de sair. O texto do "?" fica até a Rev. 01.
- **A leitura do banco** segue o plano do Banco. A forma do jsonb é uma suposição desta casa, a confirmar na carta de
  fecho dele. Quando o contrato chegar, só `src/domain/procedimentoDoBanco.ts` e o `select` mudam.
- **O texto de teste** é a Rev. 00, palavra por palavra, conferida contra o arquivo. Os nomes do histórico são
  inventados: no repositório, nunca os de verdade.
- **A prova:**
  - 984 testes, tipos e lint limpos;
  - 21 sabotagens, todas vermelhas;
  - CI verde (37479730541);
  - 18 fotos de tela e o PDF em `docs/Capturas/2026-10-06_D730/`, no ramo, sobre um banco falso.
- **O tamanho:** 1.494 linhas novas em `src/`, sem os testes. Passou de mil, e por isso há perícia antes da produção
  (lei 3, cap. 9). O CTO foi avisado antes da carta.
- **O banco não mudou.**

**DAQUI EM DIANTE:**
- a avaliação do CTO, a perícia, e as tabelas do Banco na produção com o contrato ajustado aqui;
- então, a ordem de publicar, fora do dia do primeiro uso do mestre;
- a Rev. 01 (o rascunho do manual) só começa com a Rev. 00 e a página no ar.

## Decisão 92 — o ramo do PS.02 aprovado (D732); os dois retoques já no ramo · 06/10/2026

**POR QUÊ (CTO-D732):** o CTO conferiu o CI, as 18 fotos e as 3 páginas do PDF do `cf9413e` e aprovou a tela e o PDF.
Pediu dois retoques e disse que eles podem chegar junto com o ajuste ao contrato do Banco. Adiantei os dois agora,
para a carta do ajuste levar só a diferença do contrato.

**O QUE MUDOU**, no ramo `d730-ps02` (`5b85d02`), **NÃO publicado**:
- **O menu diz "Procedimento de Compras"**, sem "(PS.02)", e cabe numa linha a 1366. O título da página continua
  "Procedimento de Compras (PS.02)" (`NOME_NO_MENU`, em `domain/procedimento.ts`).
- **O contorno da linha marcada fica dentro da tabela** (`outline-offset: -3px` só na `tr`), com o mesmo desenho.
- **As fotos:** a 41 e a 43 refeitas, a 1366 e a 375, e a 49 com o contorno antes e depois. As fotos 40, 42 e 44 a 47
  ainda mostram o nome antigo no menu; não refiz, porque nada mais mudou nelas.
- **A prova:** 984 testes, tipos e lint limpos.
- **O banco não mudou.**

**APROVADO COMO ESTÁ (D732 §2):** o subtítulo, a URL sem âncora, a lista do item 5 numerada, a pergunta "Sair da
qualificação?", o rodapé sem a parte do rascunho local e o link do Dropbox como texto.

**PARA A REV. 01 (D732 §4), não retoque:** o "item 6" que é o item 5, o "autosave do navegador" do "?" do item 7 e o
quadro "Conteúdo preparado para a próxima revisão formal".

**DAQUI EM DIANTE:**
- a carta de fecho do Banco com o contrato do jsonb; então o ajuste em `procedimentoDoBanco.ts` e no `select`, e a
  carta ao CTO com a diferença e uma foto da página lendo o ensaio, com os nomes do histórico cobertos;
- **a foto do ensaio precisa de uma sessão aberta no app, e eu não digito senha.** O Pedro entra com a dele no
  navegador embutido, e eu fotografo; ou o CTO aponta outro caminho. Vai escrito na carta do ajuste;
- uma perícia só para os dois ramos, disparada pelo Pedro; até a triagem, nada no `main` e nada publicado.

## Decisão 93 — o PS.02 no contrato do Banco (D733), no ramo; a foto do ensaio sai (D734) · 06/10/2026

**POR QUÊ (CTO-D733 e D734):** o Banco fechou o contrato do jsonb (a carta dele de 06/10, §3, ramo `6e8a0a8`), e o
CTO o conferiu. A OC ajusta a leitura agora, para a perícia ser uma só, nos dois ramos. A foto da página lendo o
ensaio saiu da volta, pela D734: a sessão no ensaio venceu, e só o Pedro entrando resolveria (D536).

**O QUE MUDOU**, no ramo `d730-ps02` (`130e7a5`, CI 37492084724 verde), **NÃO publicado**:
- **A leitura do banco segue o contrato:**
  - a coluna é `documento`, e Código, Revisão e Data vêm das colunas;
  - o `aviso` guarda o tom (`warn` = aviso, `info` = informação), e o `miudo` é a letra miúda;
  - o `endereco` do quadro FO 8.4.1.1 não vira link;
  - o `select` nomeia as colunas.
- **O sumário diz o que o documento diz** ("1. Objetivo"). Antes a página escrevia o título da seção. Ninguém tinha
  visto nas fotos.
- **O dado de teste do Banco** é o jsonb da carga, com a mesma digital do ensaio (`1c82ab10…`, por SQL só leitura,
  emenda 3, sem nomes: os do histórico saíram cobertos na própria consulta). A leitura dele dá o procedimento do dado
  de teste antigo, palavra por palavra.
- **A prova:**
  - 988 testes, tipos e lint limpos;
  - 29 sabotagens, todas vermelhas (8 novas do contrato).
- **O tamanho:** 1.526 linhas novas em `src/`, sem os testes. Com o Banco, 2.427.
- **O controle de permissão desta máquina recusou** subir a prova com a linha lida do ensaio. Não insisti, e o CTO
  tirou a foto da volta.
- **O banco não mudou.**

**DAQUI EM DIANTE:**
- a conferência do CTO e o texto do perito para o Pedro: uma perícia, os dois ramos;
- os ramos ficam parados até o laudo, e só entra conserto de achado aceito;
- a ordem da produção (D733 §4): primeiro o Banco; depois o CTO confere; então a OC publica, fora do dia do
  primeiro uso do mestre.

## Decisão 94 — a perícia do PS.02: o achado 4 é da OC, aceito e consertado no ramo · 06/10/2026

**POR QUÊ (CTO-D736):** o laudo do Codex (`CTO\docs\Pericias\2026-10-06_pericia_codex_ps02-no-sistema.md`) trouxe
4 achados: os 1, 2 e 3 são do Banco, e o 4 é desta casa. Cada casa mede os seus antes da triagem (lei 3, cap. 9).

**O ACHADO 4 (baixa), ACEITO:** o teste "palavra por palavra" do PDF tirava o "≥" do esperado.
- **A prova do perito reproduziu:** omitindo o sinal só no desenho, o teste ficou verde, 9 de 9.

**O CONSERTO**, no ramo `d730-ps02` (`062ed73`, CI 37514896120 verde), **NÃO publicado**:
- **só o teste muda;** o `src/` não, e o tamanho segue 1.526;
- a leitura do PDF lê a Symbol pelo gabarito da Adobe, como nos outros PDFs da casa;
- o texto do corpo é conferido com o sinal, e um teste conta os 4 "≥";
- **a prova:**
  - a sabotagem do perito fica vermelha, e a variante (">=" na Helvetica) também;
  - as 7 sabotagens antigas do PDF continuam vermelhas;
  - 989 testes.
- **O banco não mudou.**

**O ACHADO 2** cita o leitor da OC, mas o conserto é na porta do Banco: o código desta casa não muda por ele.

**DAQUI EM DIANTE:**
- a triagem do CTO;
- depois, a ordem da produção (D733 §4).

## Decisão 95 — no ar: o PS.02 no sistema · 06/10/2026

**POR QUÊ (CTO-D737 e a campainha dele):** a perícia foi triada (4 de 4 aceitos, placar 1,00). O Banco subiu as
tabelas na produção, e o CTO as conferiu por SELECT: 1 procedimento, Rev. 00, 7 seções, 59 âncoras, 1 linha no
histórico, só leitura para `authenticated`, e o md5 do documento igual ao do dado de teste (`1c82ab10…`).

**O QUE MUDOU:**
- **O desfazer foi anotado antes da junção:** `2ab2ba5b` (os três pedidos, D729), com 100% do tráfego.
- **A junção:** o `d730-ps02` (`062ed73`) entrou no `main` em `3315b8c`, sem conflito. Fora de `docs/`, nada difere
  do ramo.
- **A bateria:**
  - 989 testes;
  - tipos e lint limpos;
  - o `conferir` 7 de 7 e o do pacote 5 de 5.
- **Publicado pelo PowerShell às 16h24 de 06/10:** `c1816ff8-830b-4719-a486-4da2e2c29b05`, versão
  `20261006192357-3315b8c`.
- **O banco não mudou por esta casa.**

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo, e o `index.html`, o código e o `sw.js` respondem 200;
- o código servido tem a página, o menu, o `select` do contrato, o sumário e o "ver no PS.02, item N".
- A página lendo a produção pede sessão aberta, e esta casa não entra com senha: fica com o CTO ou com a primeira
  pessoa que abrir.

**DAQUI EM DIANTE:**
- o CTO confere por fora;
- a Rev. 01 (o rascunho do manual) pode começar, agora que a Rev. 00 e a página estão no ar, quando vier a carta
  dela.

## Decisão 96 — o rascunho da Rev. 01 do PS.02: o manual do sistema, mudança por mudança · 06/10/2026

**POR QUÊ (CTO-D738, a D730 §4):** com a Rev. 00 e a página no ar, conferidas pelo CTO por fora (D738 §1), começa a
Rev. 01: o PS.02 como manual do que o sistema faz hoje, no `documento` do contrato do Banco, com cada mudança marcada
e o motivo dela. Meta: 23/10.

**O QUE FOI FEITO** (em `docs/Rev01_PS02/`, gerado por `scripts/rascunho-rev01-ps02.py` a partir da Rev. 00 do Banco):
- `documento_rev01_rascunho.json`, o texto inteiro, e `MUDANCAS_REV01.md`, o arquivo de leitura;
- **34 mudanças.** Quase todas acrescentam a tela ao que a Rev. 00 já dizia, e cada "antes" é conferido pelo script;
- **requisitos do SiAC que saem: 0.** Onde a Rev. 00 descreve um registro fora do sistema, o texto fica, para o que é
  feito fora;
- **7 escolhas do Pedro:** M12 (a Diretoria como quem revisa), M17 a M20 (as 5 diferenças da D729), M21 (a regra do
  laboratório) e M29 (o link da planilha FO 8.4.1.1). No rascunho está a opção (a), a do sistema de hoje;
- **nada inventado:** cada frase sobre o sistema foi lida no código ou nas migrações do Banco, só lendo. Na releitura,
  a frase da trava (M22) foi corrigida: a emissão segue só com a nota no mínimo.

**A FORMA:**
- a regra `core.procedimento_fora_da_forma` foi traduzida para um verificador local; a Rev. 00 e o rascunho passam
  (61 âncoras), e 7 sabotagens ficam vermelhas;
- a página desta casa lê o rascunho sem erro (teste temporário, apagado).

**O banco não mudou. Nada foi ao ar. O HTML do Dropbox não foi tocado.**

**DAQUI EM DIANTE:**
- o CTO confere o rascunho contra a Rev. 00 e contra o sistema;
- o Pedro senta e faz as 7 escolhas;
- como a Rev. 01 entra no banco decide-se aí (D730 §4.4), e só depois o "?" das telas passa a ler das âncoras (D730
  §4.5).

## Decisão 97 — a Rev. 01 pela mão do Pedro: o rascunho na página, com o "Gravar a Rev. 01" · 06/10/2026

**POR QUÊ (CTO-D739):** o CTO conferiu o rascunho. A forma passa na peça real do Banco (null, 61 âncoras), e nenhum
requisito do SiAC sai. Ficaram três ordens:
- **a nota:** na entrega da OC, o número é exigido, e a foto só ajuda a ler;
- **as 7 escolhas** já estavam decididas (D589, D604, D606, D729/D730);
- **a Rev. 01 entra pela mão do Pedro (D730 §4.4):** na página, só para quem revisa ECR, o rascunho com o que mudou
  marcado e o botão que chama `core.revisar_procedimento`.

**O QUE FOI FEITO** (ramo `d739-rev01`, `81f6bef`, CI 37524865910 verde, **NÃO publicado**):
- **o script:** conserta a frase da nota, que foi conferida no app do mestre antes de escrever, e troca as escolhas
  por "pontos já decididos". O documento sai em `src/features/procedimento/rev01/`, com os motivos;
- **a página:**
  - o quadro "Rev. 01 em rascunho";
  - o rascunho com 32 trechos marcados pela comparação por âncora, o motivo no "?" de cada um, e a "Próxima
    mudança";
  - o "Gravar a Rev. 01", com a pergunta antes e a descrição do histórico;
  - o PDF só da vigente;
  - o rascunho só desce para quem revisa;
- **a porta:** `core.revisar_procedimento('PS.02', '00', documento, descrição)`; a recusa aparece em frase;
- **os cartões e os passos do fluxo** guardam a âncora do documento;
- **a bateria:**
  - 1013 testes;
  - a forma do Banco traduzida para TypeScript;
  - 6 sabotagens no código ficaram vermelhas;
- **o tamanho:** 734 linhas novas de código, sem os testes;
- **as fotos:** 28, a 1366 e a 375, claras e escuras, locais, sem login (`docs/Capturas/2026-10-06_D739/`).

**O banco não mudou.**

**DAQUI EM DIANTE:**
1. o CTO confere as fotos;
2. junto e publico (emenda 3), com o desfazer anotado;
3. o CTO confere por fora;
4. o Pedro senta e grava com a mão dele.

## Decisão 98 — no ar: a Rev. 01 pela mão do Pedro, esperando a sentada dele · 06/10/2026

**POR QUÊ (CTO-D740):** o CTO aprovou o ramo. Ele mediu de novo a forma na peça do Banco (null, 61 âncoras),
conferiu o CI, o código e as fotos, e aceitou as três escolhas da casa.

**O QUE MUDOU:**
- **O desfazer foi anotado antes da junção:** `c1816ff8`, com 100% do tráfego.
- **A junção:** o `d739-rev01` (`81f6bef`) entrou no `main` em `e5944b6`, sem conflito.
- **A bateria:**
  - 1013 testes;
  - tipos e lint limpos;
  - o `conferir` 7 de 7 e o do pacote 5 de 5.
- **Publicado pelo PowerShell às 17h23 de 06/10:** `36e26eab-ddbe-49b5-a6b1-b41ac0e4de99`, versão
  `20261006202414-e5944b6`. O primeiro uso do mestre ainda não tem data.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo;
- o código, o `sw.js` e os dois pedaços do rascunho respondem 200;
- o código tem o quadro, o "?" do motivo, a pergunta e a chamada da porta;
- o rascunho servido tem a frase da nota consertada.

**O banco não mudou. Ninguém apertou o "Gravar"** (D740: só o Pedro, nem para prova).

**DAQUI EM DIANTE:**
1. o CTO confere por fora;
2. o Pedro senta e grava a Rev. 01 com a mão dele;
3. na publicação seguinte, o rascunho sai do código.

## Decisão 99 — o tutorial da Nova OC (piloto) e a frase do 502, no ramo · 10/10/2026

**POR QUÊ:**
- **CTO-D763**, pedido direto do Pedro ("pode"): um botão "Tutorial" na Nova OC. A pessoa faz de verdade, o tutorial
  nunca emite, a oferta aparece uma vez só e o texto vem de uma fonte só.
- **CTO-D757:** com dois fornecedores de IA, o 502 não cita mais a OpenRouter.

**O QUE FOI FEITO** (ramo `d763-tutorial`, `a51ccba`, **NÃO publicado**):
- **a D757** (`f606f2a`): "Os serviços de IA estão fora do ar. Tente novamente em instantes.", com o teste;
- **o tutorial** (`986025f`, `a51ccba`):
  - 7 passos: fornecedor, obra, entrega, itens, conferir, totais e emitir;
  - nos passos de agir, ele segue quando a OC muda; nos de ler, no "Próximo";
  - o último acende o "Emitir" e não aperta;
  - componente da casa, sem biblioteca: as permitidas escurecem fora do campo, e a lista do fornecedor ficaria sem
    clique;
  - peso: +1,9 kB de código e +0,3 kB de estilo, comprimidos;
- **a oferta:** uma vez, por pessoa, guardada no navegador; aparece na Nova OC, não no login;
- **uma fonte só:** a dica da entrega, a tabela vazia e a dica da importação moram em `domain/tutorialDaNovaOc.ts`, e
  a tela as lê dali. A Nova OC só tem o "?" da ECR, então os textos de fornecedor, obra, itens, totais e emitir são
  novos. Se viram "?" dos campos, decide o CTO;
- **a bateria:**
  - 1034 testes, 21 novos;
  - 8 sabotagens vermelhas. A do "Terminar emite" só ficou vermelha depois de o teste ganhar uma OC emitível;
- **as fotos:** 40, a 1366 e a 375, claras e escuras (`docs/Capturas/2026-10-10_D763/`), no App sobre um banco falso:
  0 escritas, 1 OC antes e 1 depois. Elas acharam dois lugares errados do balão, consertados em `a51ccba`;
- **o tamanho:** 474 linhas na D763 e 3 na D757.

**O que não foi feito:** o percurso no banco de ensaio. Ele precisa de sessão aberta, e eu não entro com senha. Ficou
proposto na carta.

**O banco não mudou.**

**DAQUI EM DIANTE:**
1. o CTO confere as fotos e os textos;
2. junto e publico, com o desfazer anotado;
3. o Pedro testa com uma pessoa de verdade.

## Decisão 100 — os dois retoques do tutorial, no ramo · 10/10/2026

**POR QUÊ (CTO-D764):** o CTO conferiu as 40 fotos e pediu dois retoques antes de publicar:
- o contorno laranja abraça o conteúdo, e não a caixa;
- os textos novos viram o "?" dos campos.

Ele dispensou o percurso no banco de ensaio e aceitou a oferta guardada por navegador.

**O QUE FOI FEITO** (ramo `d763-tutorial`, `35d79ea`, **NÃO publicado**):
- **o contorno:** o campo aceso encosta no topo da linha da grade e fica do tamanho do campo e da dica. Nos totais, o
  alvo é só a coluna, e o balão vai para o vão da esquerda;
- **os "?" novos:** Fornecedor, Obra, Itens (junto dos dois botões, porque o título já tem o da ECR), Totais e
  Emitir. O texto mora uma vez só, em `domain/tutorialDaNovaOc.ts`, e o "?" e o passo leem dali. O passo 7 é o "?" do
  Emitir mais a frase de que o tutorial não aperta;
- **a bateria:**
  - 1035 testes;
  - 3 sabotagens novas, todas vermelhas;
- **as fotos:** 48, todas refeitas: 0 escritas, 1 OC antes e 1 depois;
- **o tamanho:** 548 linhas no ramo inteiro, mais 3 da D757.

**O banco não mudou.**

**DAQUI EM DIANTE:**
1. o CTO confere;
2. junto e publico, com o desfazer anotado, e a D757 sai junto;
3. o Pedro testa com uma pessoa de verdade.

## Decisão 101 — no ar: o tutorial da Nova OC e a frase do 502 · 10/10/2026

**POR QUÊ (CTO-D765):** o CTO conferiu os retoques nas fotos 71, 76, 79 e 79b, nas quatro versões, e aceitou as duas
notas. Pela régua dele, sem comentários, deu 419 linhas; pela minha, 548. As duas ficam abaixo de mil: sem perícia.

**O QUE MUDOU:**
- **o desfazer**, anotado antes da junção: `36e26eab`, com 100% do tráfego;
- **a junção:** o `d763-tutorial` (`35d79ea`) entrou no `main` em `0e7717e`, sem conflito. Fora de `docs/`, nada
  difere do ramo;
- **a bateria:**
  - 1035 testes;
  - tipos e lint limpos;
  - o `conferir` 7 de 7;
  - o CI do ramo verde;
- **publicado pelo PowerShell às 09h35 de 10/10:** `656d33e5-b679-4538-b6eb-0ba09cbfe441`, versão
  `20261010123530-0e7717e`.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo;
- o código servido tem a oferta, o balão e os "?" novos;
- o pedaço da importação tem a frase nova do 502, sem "OpenRouter".

**O banco não mudou.**

**DAQUI EM DIANTE:**
1. o CTO confere por fora;
2. o Pedro testa com uma pessoa de verdade, e o CTO conta as OCs antes e depois.

## Decisão 102 — o ícone do castor, as perguntas do mestre, o número em dígitos e a lista fechada, no ramo · 13/10/2026

**POR QUÊ (CTO-D792, D793, D794):** o Pedro testou o app do mestre no Android dele e devolveu:
- o ícone quase não se via;
- "Chegou o que foi pedido?" e "Chegou tudo?" pareciam a mesma pergunta;
- a lista era comprida demais.

O CTO juntou a dívida da D768: a Central precisa do número da nota em dígitos e da quantidade por item.

**A MEDIDA ANTES DE CONSTRUIR (carta das 16h2x):**
- o número da nota já era guardado (`avaliacoes_entrega.nota_fiscal`), mas não só com dígitos;
- a quantidade por item não morava em lugar nenhum: precisa de tabela, e a peça é do Banco;
- o CTO confirmou na D794 e mandou a carta ao Banco.

**O QUE MUDOU, no ramo `d792-mestre` (`b70196e`, `f2fdde2`), NÃO publicado:**
- **o ícone:**
  - os três do manifesto e o `apple-touch-icon` novo são a cabeça laranja sobre o creme;
  - no maskable, a cabeça cabe em 38% do lado (a área segura é 40%);
- **as perguntas:**
  - "Veio o material certo?" e "Veio a quantidade toda?", cada uma com uma dica embaixo;
  - o banco guarda o mesmo;
- **o número da nota:** só os dígitos, no campo, na leitura da foto, no rascunho antigo e no "sem pedido"; os zeros
  da frente ficam;
- **a lista:**
  - o cartão fecha numa linha (a empresa, o valor e o dia, quando há) e abre no toque, um por vez;
  - a busca acha pelo começo do nome, sem acento, e aparece a partir de quatro pedidos;
  - o "sem pedido" ficou do tamanho de um botão de apoio.

**A PROVA:**
- 1054 testes;
- tipos e lint limpos;
- 16 sabotagens, todas vermelhas;
- 17 fotos em `Capturas/2026-10-13_D792/`;
- o pacote construído aponta os ícones novos;
- 590 linhas (495 sem comentário): sem perícia.

**O banco não mudou.**

**DAQUI EM DIANTE:**
1. o CTO confere as fotos;
2. junto no `main`, publico com o desfazer anotado e meço por fora;
3. a lista do "Só uma parte" fica para um ramo próprio, quando o Banco tiver a tabela e o CTO mandar o formato.

## Decisão 103 — no ar: o ícone do castor, as perguntas do mestre, o número em dígitos e a lista com busca · 13/10/2026

**POR QUÊ (CTO-D795):** o CTO conferiu seis das 17 fotos e aprovou, com um retoque que ele mesmo chamou de falha da
carta dele: o mestre procura pela palavra que lembra ("beta" para "Cerâmica Beta"), e não só pelo começo do nome.

**O QUE MUDOU:**
- **o retoque** (`0b97589`):
  - a busca acha pelo começo de qualquer palavra, sem acento e sem maiúscula;
  - pelo meio da palavra não acha;
  - quatro sabotagens, todas vermelhas; sem foto nova, porque a tela não mudou;
- **o desfazer**, anotado antes: `656d33e5`, com 100% do tráfego;
- **a junção:** `d792-mestre` no `main` em `2bb9b4b`, sem conflito;
- **a bateria:** 1054 testes, tipos e lint limpos, o `conferir` 7 de 7;
- **publicado pelo PowerShell às 16h52 de 13/10:** `2b8e223f-c3a3-4e10-b56f-36794db0e556`, versão
  `20261013195159-2bb9b4b`.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo;
- o manifesto aponta os três ícones, e os quatro baixados do site têm a impressão do pacote;
- a página traz o `apple-touch-icon`;
- o código servido tem as perguntas novas, as dicas e a busca. "Chegou tudo?" ficou só na tela do escritório.

**O banco não mudou.**

**DAQUI EM DIANTE:**
1. o CTO confere por fora e avisa o Pedro para trocar o ícone no celular;
2. a lista do "Só uma parte" espera a tabela do Banco e o formato do envio (D794).

## Decisão 104 — a lista do "Só uma parte" num ramo, esperando a migration do Banco na produção · 13/10/2026

**POR QUÊ (CTO, depois da D795):** o Banco pôs no ensaio a quantidade recebida por item (`compras.entrega_item`), e o
CTO conferiu. Ele mandou construir a lista num ramo próprio do `main`, provar com teste e sabotagem, fotografar a 375
e escrever **antes** de publicar: a migration do Banco sobe à produção primeiro, na ordem dele.

**O QUE MUDOU** (ramo `d794-so-uma-parte`, `40665dd`, saído do `main` `f640091`; 406 linhas, 328 sem comentário):
- **a tela:** com "Só uma parte", aparece "Quanto veio de cada um?", com cada item e o pedido já escrito no campo. O
  mestre baixa só o que veio a menos, e o campo baixado fica na cor de aviso;
- **o "Pronto"** para:
  - com um campo vazio ou sem número;
  - com "Só uma parte" e nada a menos;
- **a contagem** fica no rascunho do celular;
- **o envio** leva `itens: [{posicao, quantidade}]` na `registrar_entrega`:
  - "Sim" manda a quantidade pedida de cada item;
  - o cartão antigo, sem posição, e o envio antigo da fila vão sem `itens` e gravam como antes;
- **as recusas** 22023, 23514 e 23505 passam pela régua que já existia.

**A PROVA:**
- 1069 testes (eram 1054), tipos e lint limpos, o CI do ramo verde;
- 12 sabotagens, todas vermelhas;
- 8 fotos a 375, no claro e no escuro, em `docs/Capturas/2026-10-13_D794/`.

**Não rodei contra o banco de ensaio:** a entrega pede uma sessão de mestre, e esta casa não entra com senha. A forma
do envio está travada em teste contra a §3 do Banco. A ida e volta de verdade, se o CTO quiser, é com o Pedro.

**O banco não mudou. Não publiquei.**

**DAQUI EM DIANTE:**
1. a migration do Banco sobe à produção, na ordem do CTO;
2. o CTO avisa;
3. eu junto o ramo no `main`, anoto o desfazer (hoje `2b8e223f`), publico e meço por fora.

## Decisão 105 — no ar: o "Só uma parte" com a quantidade por item · 13/10/2026

**POR QUÊ (CTO-D797 e o aviso dele):** o CTO aprovou o ramo, o Banco subiu a migration `20261013160000` à produção
às 17h43, o CTO mediu, e então avisou: pode publicar.

**O QUE MUDOU:**
- **o desfazer**, anotado antes: `2b8e223f`, com 100% do tráfego;
- **a junção:** `d794-so-uma-parte` (`40665dd`) no `main` em `05e6848`, sem conflito;
- **a bateria:** 1069 testes, tipos e lint limpos, o `conferir` 7 de 7;
- **publicado pelo PowerShell às 17h52 de 13/10:** `9e74c0f0-5b99-4e6a-bee0-cd962301688c`, versão
  `20261013205131-05e6848`.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo;
- o código servido tem a lista, a dica e o aviso do "Pronto";
- o envio leva `itens` só quando há itens, só com a posição e a quantidade.

**O banco não mudou por esta casa.**

**DAQUI EM DIANTE:** o CTO mede no banco a primeira entrega com itens.

## Decisão 106 — "encarregado" em todas as telas, e a busca sempre à vista, num ramo · 13/10/2026

**POR QUÊ (CTO-D799, palavras do Pedro):**
- "esse nome 'Mestres' não está muito intuitivo": o menu vira "Acesso dos encarregados", e todo texto que alguém lê
  troca "mestre" por "encarregado";
- numa obra com 2 pedidos, "cadê o sistema de busca?": ela passa a ficar sempre visível.

**O QUE MUDOU** (ramo `d799-encarregado`, `9798e63`, saído do `main` `8b3bc36`):
- 21 textos em 9 arquivos, entre eles o menu, o título, a página do engenheiro, o app no celular, os erros e o nome
  da lista nos erros de carga;
- os nomes de dentro (papel, tabelas, funções, arquivos, componentes, id da tela), o ícone e o PS.02 **não** mudam;
- `BUSCA_A_PARTIR_DE` passou de 4 para 1. Com zero pedidos, a busca não aparece;
- **a varredura** `tests/textos/semMestreNaTela.test.ts` lê o código pela árvore do TypeScript e falha em qualquer
  texto com "mestre" fora dos 12 nomes de dentro.

**A PROVA:**
- 1072 testes, tipos e lint limpos;
- 12 sabotagens, todas vermelhas;
- 8 fotos em `docs/Capturas/2026-10-13_D799/`. O menu está a 1280, porque a 375 ele mostra só os ícones.

**FICOU FORA DESTA CASA:**
- as recusas escritas pelo banco e pela função de borda ainda dizem "mestre". É carta ao Banco, se o Pedro quiser;
- o PS.02 diz "mestre" 11 vezes, e "na tela Mestres" uma vez. A lista foi ao CTO, para a revisão do Pedro.

**O banco não mudou. Não publiquei.**

## Decisão 107 — no ar: "encarregado" em todas as telas e a busca sempre à vista · 13/10/2026

**POR QUÊ (CTO-D800 §1):** o CTO olhou as 8 fotos, o diff e o CI, e aprovou.

**O QUE MUDOU:**
- **o desfazer**, anotado antes: `9e74c0f0`, com 100% do tráfego;
- **a junção:** `d799-encarregado` (`9798e63`) no `main` em `ffc307a`, sem conflito;
- **a bateria:** 1072 testes, tipos e lint limpos, o `conferir` 7 de 7;
- **publicado pelo PowerShell às 22h02 de 13/10:** `685ccd1c-c1b2-4fd0-a126-41fd4347efea`, versão
  `20261014010123-ffc307a`.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo;
- o código servido tem "Acesso dos encarregados", "Cadastrar encarregado", "Encarregado de obra", o erro do QR com a
  tela nova e o aviso da nota;
- não tem "Mestres de obra", "Cadastrar mestre", "tela Mestres", "Mestre de obra" nem "o mestre mandou";
- todo "mestre" que sobra no código servido é nome de dentro: tabelas, funções, papel, id da tela e atributos `data-`;
- a busca servida usa `length>=1`.

**O banco não mudou por esta casa.**

**DAQUI EM DIANTE (D800 §2):** o rascunho da Rev. 01 do PS.02 com "encarregado", a tela nova e as perguntas da
D792, num ramo novo.

## Decisão 108 — o rascunho da Rev. 01 do PS.02 com "encarregado", num ramo · 13/10/2026

**POR QUÊ (CTO-D800 §2):** a Rev. 00 gravada não diz "mestre". O rascunho da Rev. 01, que espera o "Gravar" do Pedro,
dizia 11 vezes, e "na tela Mestres". Mudar o rascunho não muda documento controlado: o Pedro lê os trechos marcados
antes de gravar.

**O QUE MUDOU** (ramo `d800-ps02-encarregado`, `334feb6`, saído do `main` `b1d4c47`):
- **pelo script** `scripts/rascunho-rev01-ps02.py`, e não à mão, as mudanças M03, M10, M14, M15, M26 e M34 dizem:
  - "encarregado" e "app do encarregado";
  - "na tela Acesso dos encarregados";
  - o quadro "Encarregado de obra";
- **os itens 1 e 4** trazem as quatro perguntas da tela (D792) e a quantidade por item no "Só uma parte" (D797). Um
  teste as confere contra `PERGUNTAS_DO_MESTRE`;
- **a varredura do "mestre"** passa a ler os dois JSON;
- **as marcas** continuam as 32 de antes, porque nenhuma âncora mudou.

**A PROVA:**
- 1075 testes, tipos e lint limpos;
- 8 sabotagens, todas vermelhas;
- 3 fotos a 1280 em `docs/Capturas/2026-10-13_D800/`;
- **ninguém apertou "Gravar".**

**O banco não mudou. Não publiquei.**

## Decisão 109 — no ar: o rascunho da Rev. 01 do PS.02 com "encarregado" · 13/10/2026

**POR QUÊ:** o CTO olhou as 3 fotos, o diff e o CI, e aprovou. O "Conteúdo desta revisão" era o quadro que ele queria.

**O QUE MUDOU:**
- **o desfazer**, anotado antes: `685ccd1c`, com 100% do tráfego;
- **a junção:** `d800-ps02-encarregado` (`334feb6`) no `main` em `d81adc1`, sem conflito;
- **a bateria:** 1075 testes, tipos e lint limpos, o `conferir` 7 de 7;
- **publicado pelo PowerShell às 22h15 de 13/10:** `ea46638b-6915-4ec6-b719-cb329b8222d0`, versão
  `20261014011408-d81adc1`.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo;
- os dois pedaços do rascunho servidos (`documento-CvulCzxl.js` e `mudancas-78ZMElAs.js`) têm a mesma impressão
  SHA-256 do pacote e zero "mestre";
- o do documento traz "Encarregado de obra", "na tela Acesso dos encarregados", as perguntas novas (2 vezes cada) e
  "quanto veio de cada item" (2 vezes).

**A Rev. 00 gravada não mudou. Ninguém apertou "Gravar": a Rev. 01 continua esperando o Pedro.**
**O banco não mudou por esta casa.**

## Decisão 110 — a política e o registro por ECR no PDF da OC, e a tela da qualificação, num ramo · 15/10/2026

**POR QUÊ (CTO-D805 §1):** na aula do PBQP-H de 15/10, a consultora pediu duas coisas:
- a política da qualidade dentro do PDF da OC;
- o que o fornecedor deve mandar, por ECR, no lugar do "CRITÉRIO DE QUALIFICAÇÃO CONFORME ECR".

E leu a tela da qualificação ao contrário: tomou as entregas pela avaliação e as ECRs por itens comprados.

**O QUE MUDOU** (ramo `d805a-pdf-qualificacao`, `6e2c80f`, saído do `main` `1804d16`):
- **A1:** o quadro "POLÍTICA DA QUALIDADE (FO 5.2)", com a frase do FO 5.2, uma vez por OC.
  - A frase foi conferida contra o arquivo do SGQ e está guardada no código.
  - A configuração não a tira e não a troca.
- **A2:** a seção "REGISTRO DO FORNECEDOR" de cada ECR dos itens, como está, na ordem da primeira aparição.
  - **A revisão que vale é a da Data da OC.** O texto antigo vem de `compras.ecr_revisoes` só quando a vigente é mais
    nova que a Data. Se faltar, o PDF diz, e nunca põe o texto de outra revisão.
  - A OC sem ECR diz isso no quadro. Na produção, é 1 das 4.
- **A3:** no alto da tela, "Qualificação, ANTES da compra" e "Avaliação, DEPOIS da entrega".
  - As entregas embaixo da nota ganharam nome.
  - A lista de ECRs diz "Qualificada para".
  - As perguntas do PS.02 não mudaram.

**A MEDIDA DA DATA:** a OC pode sair com a Data anterior à qualificação.
- O campo aceita qualquer dia, e a trava do banco olha a qualificação de hoje.
- Na produção, nenhuma das 4 OCs está assim. Mas 3 têm a Data de 9 a 16 dias antes do dia em que foram criadas.
- A trava, no banco e na tela, ficou proposta ao CTO, sem construir.

**A PARTE C:** só a proposta dos certificados por ECR, com duas opções e a recomendação (a marca "por lote" ou "por
validade" em cada linha, depois a guarda). Nada construído.

**A PROVA:**
- 1091 testes, tipos e lint limpos;
- 14 sabotagens, todas vermelhas;
- 8 fotos em `docs/Capturas/2026-10-15_D805A/`;
- 371 linhas a mais e 16 a menos, sem os testes.

**O banco não mudou. Não publiquei.**

## Decisão 111 — a IA monta o alto da OC a partir do orçamento, num ramo · 15/10/2026

**POR QUÊ (CTO-D805 §2, visão do Pedro na D804):** a mesma leitura que já põe os itens na OC propõe também o
fornecedor, a condição, a entrega e os totais. A pessoa confere.

**O QUE MUDOU** (ramo `d805b-ia-monta-a-oc`, `01e8900`, saído do `main` `f2685b2`):
- **O contrato:** o `cabecalho` opcional da `extrair-itens`. Sem ele, nada muda. Construído contra uma resposta
  falsa; liga de verdade quando o Banco publicar no ensaio.
- **O fornecedor pelo CNPJ do emitente,** só entre os cadastrados. Entra a filial que bate. Sem CNPJ, sem cadastro
  ou com o CNPJ em duas empresas, fica vazio e a tela diz por quê. A IA nunca cadastra.
- **A condição** como o papel escreve. **A entrega** pela data impressa, ou pelos dias a partir da Data da OC (úteis
  de segunda a sexta, sem feriados, quando o papel diz "úteis"; senão corridos). **Frete, outras despesas e desconto
  material.** A obra e as observações não entram.
- **O total do orçamento ao lado do da OC,** com a diferença em centavos e o lado dela.
- **Cada campo preenchido ganha o "Confira" com o "Está certo".** Mexer no campo também tira o aviso.

**A ESCOLHA DA REGRA 4 (não pisar no que a pessoa pôs):** está livre o campo vazio, o automático e o que a própria
leitura pôs. Não está livre o que a pessoa escolheu ou conferiu nesta tela, nem o que já estava gravado no rascunho.
No campo que não está livre fica o da pessoa, e o alto da tela diz o que o papel dizia.

**A PROVA:**
- 1101 testes, tipos e lint limpos;
- 27 sabotagens, todas vermelhas;
- 5 fotos em `docs/Capturas/2026-10-15_D805B/`;
- 458 linhas a mais e 11 a menos, sem os testes. Não pede perícia.

**O banco não mudou. Não publiquei:** o Pedro testa com um orçamento real no ensaio antes.

## Decisão 112 — no ar: a política e o registro por ECR no PDF, a tela da qualificação e a Configuração sem o "Requisito de Qualidade" · 15/10/2026

**POR QUÊ (CTO-D808 §1 e §3):** o CTO conferiu as 8 fotos, o código e o CI, e aprovou. O campo "Requisito de
Qualidade" sai antes, porque o PDF não o usa mais.

**O QUE MUDOU:**
- **o campo saiu da Configuração** no ramo da parte A (`3485a01`), com o teste. A coluna no banco ficou;
- **o desfazer**, anotado antes: `ea46638b`, com 100% do tráfego;
- **a junção:** `d805a-pdf-qualificacao` (`3485a01`) no `main` em `1f530e7`, sem conflito;
- **a bateria:** 1092 testes, tipos e lint limpos;
- **publicado pelo PowerShell às 16h19 de 15/10:** `6547e313-1266-41cc-b683-7e3645eb59c7`, versão
  `20261015191902-1f530e7`.

**A MEDIDA POR FORA:**
- o `versao.txt` é o novo, e o pedaço servido com o PDF e as telas tem a mesma impressão SHA-256 do pacote;
- nele estão a política inteira, o título do registro, a frase da OC sem ECR e os textos novos da qualificação; o
  quadro velho e o "Requisito de Qualidade" não estão;
- **o PDF das 4 OCs da produção**, desenhado com o código publicado e os itens e as ECRs reais (lidos só para
  consulta; fornecedor e obra inventados; nada gravado):
  - a política sai uma vez em cada;
  - as 3 com ECR trazem o título certo e todas as linhas do registro;
  - a 2026/010 traz a frase da OC sem ECR;
  - nenhuma pede revisão antiga.

**DAQUI EM DIANTE:** a tela da trava da Data, depois da parte B e quando a parte do Banco estiver no ensaio.

**O banco não mudou por esta casa.**

## Decisão 113 — a parte B ligada no ensaio, medida com as 14 leituras reais da versão 24 · 15/10/2026

**POR QUÊ (CTO-D809 §2):** o CTO conferiu o ramo da parte B, e o Banco pôs o `cabecalho` no ensaio (a `extrair-itens`
versão 24). Falta o teste do Pedro com um orçamento real dele.

**O QUE MUDOU** (ramo `d805b-ia-monta-a-oc`):
- **um conserto achado na medida** (`6b3b9e0`): a versão 24 manda as dez chaves sempre, e a lista de materiais colada
  falava do fornecedor à toa. O cabeçalho todo vazio agora conta como não lido. Com o teste e a sabotagem;
- **o `main` de hoje junto no ramo** (`1647826`), para o ensaio mostrar o programa inteiro;
- **o ensaio ligado neste computador:** http://localhost:5174, no modo `ensaio`. O código servido aponta para o
  `banco-de-ensaio`. O Pedro entra com a conta dele do ensaio (administrador), ou com a "Conta de ensaio"; quem
  digita a senha é ele.

**A MEDIDA:** as 14 respostas reais da versão 24, guardadas pelo Banco, passaram pela Nova OC de verdade, sem login:
- o fornecedor sai pelo CNPJ do emitente, nunca pelo do cliente;
- o frete nunca entra duas vezes;
- a conferência do total bate em 5 dos papéis. No P2 ela mostra a diferença, que é o desconto em porcentagem;
- a lista sem cabeçalho não mexe no alto.

**A PROVA:** 1119 testes (com a parte A), tipos e lint limpos, 28 sabotagens da parte B vermelhas. São 463 linhas a mais e
11 a menos sem os testes.

**A ORDEM DA PRODUÇÃO (D809):** depois do teste do Pedro e da aprovação do CTO, a parte B primeiro (o desfazer hoje é
`6547e313`), e a versão 24 do Banco depois. Nunca o contrário.

**O banco não mudou. Não publiquei.**

## Decisão 114 — o desenho da parte C (os certificados por ECR) foi ao CTO, sem construir · 15/10/2026

**POR QUÊ (CTO-D809 §3):** o Pedro escolheu a opção 1, sem a marca nas linhas. A IA lê o certificado e diz se ele tem
validade; quem anexou confere.

**O DESENHO:**
- o certificado com validade fica na empresa e na ECR até a data; o de lote fica na OC e no item; na dúvida, conta
  como de lote;
- no carimbo do recebimento, a pergunta "veio o certificado?" aparece por ECR, só quando não há um com validade em
  arquivo;
- na qualificação, por ECR, a linha "Certificados com validade", com o anexar e o aviso de vencimento;
- o contrato pedido ao Banco: a `compras.certificados`, duas gravações, o `pede_certificado` na `material_a_chegar`, e a
  `ler-documento` com a origem `certificado`. O arquivo entra pela `arquivar-documento`.

**O TAMANHO:** cerca de 780 linhas sem os testes, em dois ramos: o recebimento primeiro, a qualificação depois.

**Nada construído. O banco não mudou.**

## Decisão 115 — a tela da trava da Data pergunta ao banco, no ramo `d808-trava-da-data` · 15/10/2026

**POR QUÊ (CTO-D810, D811 §2):** a `compras.qualificacao_na_data` está na produção desde as 17h05. A regra mora no
banco, e a tela só a antecipa nas duas portas de emissão.

**O QUE MUDOU** (ramo `d808-trava-da-data`, `0a3ec63`, sobre o `main` `eea5daa`, numa cópia própria):
- a "Emitir OC" da Nova OC e a "emitida" do Histórico perguntam ao banco, com o fornecedor, as ECRs e a Data da OC,
  sem gravar;
- a recusa sai como "A OC (sem número) não pode ser emitida: <motivo do banco>." e a dica da D810. A dica é a da
  emissão, ou a sem rascunho na OC já emitida;
- **a recusa da Data não abre o "Qualificar agora".** Quando a de hoje recusa e a Data é hoje ou adiante, abre como
  antes, sem perguntar. Quando a Data é passada, pergunta primeiro;
- a pergunta que falha segue para a gravação, onde o gatilho confere de novo.

**A PROVA:**
- 1110 testes (18 novos), tipos e lint limpos;
- 20 sabotagens vermelhas;
- 4 fotos em `docs/Capturas/2026-10-15_D810/`;
- junta com a parte B sem conflito;
- +95 e −3 linhas em `src`.

**DOIS ACHADOS AO BANCO:** a Data de uma OC emitida não muda pela tela hoje; e a cancelada que volta a emitida não
passa pela conferência do gatilho.

**O banco não mudou. Não publiquei.** Na produção, depois da parte B.

## Decisão 116 — o desenho da parte C revisto: o alcance de três valores, as palavras da ECR e os seis casos · 15/10/2026

**POR QUÊ (CTO-D811 §3):** a medida das 20 ECRs mostrou três furos: a palavra "certificado", o documento sem prazo
(a FISPQ), e a ECR com mais de um item.

**O DESENHO** (carta de 15/10, sem construir):
- o alcance: "deste lote", "vale até" ou "vale para o produto", com a recomendação do CTO. Com a outra opção do Pedro,
  sai o terceiro;
- a tela diz o que a ECR pede, com a lista do "REGISTRO DO FORNECEDOR" da revisão da Data da OC;
- a regra do "pede" mora no banco, em seis regras na ordem, e os seis casos viram teste lá;
- o carimbo tem três respostas: "Veio", "Não veio" e "Não se aplica a esta entrega", esta com uma frase;
- ~820 linhas, em dois ramos.

**A PERGUNTA AO CTO:** a marca "a cada entrega" na revisão de 3 ECRs (01, 02, 17). Sem ela, a GCA e o certificado do
lote deixam de ser pedidos quando o documento da empresa chega primeiro.

**O banco não mudou.**

## Decisão 117 — no ar: a tela da trava da Data pergunta ao banco nas duas portas de emissão · 15/10/2026

**POR QUÊ (CTO-D812 §1):** o CTO conferiu o CI, o código e as 4 fotos, e mandou publicar sem esperar a parte B. A
tela não depende dela, e conserta o caminho que estava no ar desde as 17h05: com a Data passada, o "Qualificar
agora" abria e o banco recusava depois.

**O QUE MUDOU:**
- **a junção:** `d808-trava-da-data` (`0a3ec63`) no `main` em `3e09378`, sem conflito;
- **a bateria:** 1110 testes, tipos e lint limpos;
- **o desfazer**, anotado antes: `6547e313`, com 100% do tráfego;
- **publicado pelo PowerShell às 18h05 de 15/10:** `f47f687c-3744-4c7a-b947-f502de49cb21`, versão
  `20261015210401-3e09378`.

**A MEDIDA POR FORA:**
- o `versao.txt` servido é o novo;
- os dois pedaços que mudaram têm a mesma impressão SHA-256 do pacote gerado;
- no servido estão a chamada `qualificacao_na_data`, a dica da emissão e o "(sem número)";
- nenhuma OC foi emitida para medir.

**DAQUI EM DIANTE:**
- a parte C pelo recebimento, com os três ajustes da D812 §2, contra o banco falso;
- a parte B espera o teste do Pedro, e junta o `main` antes de ir ao ar.

**O banco não mudou por esta casa.**

## Decisão 118 — a parte C, primeiro ramo: o papel do fornecedor no carimbo, no ramo `69e92d7` · 15/10/2026

**POR QUÊ (CTO-D812 §2 e §3.2):** o desenho da parte C está aprovado, com três ajustes. O primeiro ramo é o
recebimento, contra o banco falso, enquanto o Banco faz o contrato no ensaio.

**O QUE MUDOU** (ramo `d812-c1-registro-no-recebimento`, `69e92d7`, sobre o `main` `ae2d93d`, numa cópia própria):
- o carimbo do encarregado pergunta, por ECR em que a `material_a_chegar` diz `pede`, se veio o papel do fornecedor,
  com as linhas do "REGISTRO DO FORNECEDOR" como o banco mandar;
- três respostas: veio (com a foto), não veio, e não se aplica a esta entrega (com a frase);
- no "veio", a leitura pela `ler-documento` (origem `registro-ecr`), e o encarregado confere o alcance: deste lote,
  vale até uma data, ou vale para o produto (ajuste 3). Na dúvida, deste lote;
- a `registrar_entrega` leva `p.registros` só quando há o que levar; o papel sobe pela `arquivar-documento` com
  `origem_item` `registro-ecr-NN`;
- sem `registros` na lista, o carimbo fica igual ao de hoje.

**A PROVA:**
- 1141 testes (31 novos), tipos e lint limpos;
- 31 sabotagens vermelhas;
- 4 fotos em `docs/Capturas/2026-10-15_D812_C1/`;
- +568 e −14 linhas em `src`, e +473 em testes.

**O banco não mudou. Não publiquei.** O ramo vai ao ar depois da medida no ensaio, com o contrato do Banco.

## Decisão 119 — o ramo 1 da parte C segue o contrato do Banco, medido no ensaio · 15/10/2026

**POR QUÊ (CTO-D813 §2 e §3):** o Banco fez o contrato no ensaio (`0e1b3a9`), e duas chaves eram diferentes das que a
tela esperava. Vale o do Banco: ele já está no ensaio e guarda a leitura da IA junto do papel, uma vez só.

**O QUE MUDOU** (ramo `d812-c1-registro-no-recebimento`, `3204be1`):
- o `o_que_pede` é objeto: a tela lê `itens` e `revisao` dele;
- as linhas saem como na ECR, com as peças do catálogo: a numerada na lista, com o rótulo, e a sem número como nota em
  destaque. Sem linhas, sem a caixa;
- a leitura sobe com o papel, no `extracao` da `arquivar-documento`; a `registrar_entrega` não leva mais a leitura.

**A MEDIDA NO ENSAIO, só lendo:**
- a `compras.registro_pede` (que não grava) nas 20 ECRs: as 20 vieram na forma do contrato;
- nove casos reais passados pelo leitor e pela tela, todos certos (a nota da CDL na 02, os rótulos da 12, a nota no
  meio da 13, a 15 que não pergunta, a 04 sem texto);
- não medi a gravação de uma entrega, que pede login e grava: proposta ao CTO como parte do teste do Pedro.

**A PROVA:**
- 1143 testes, tipos e lint limpos;
- 40 sabotagens vermelhas;
- 3 fotos com o texto real das ECRs em `docs/Capturas/2026-10-15_D813_C1/`;
- o ramo inteiro com +627 e −14 linhas em `src`.

**O banco não mudou. Não publiquei.**

## Decisão 120 — o perfil sem a Ordem de Compra avisa e não entra, no ramo `d814-perfil-sem-oc` · 15/10/2026

**POR QUÊ (CTO-D814, decisão do Pedro):** uma pessoa do financeiro entra na Central de Dados com o papel
`engenharia`, e não precisa da Ordem de Compra. A trava é do banco (`core.perfis.sem_ordem_de_compra`); a tela só
avisa.

**O QUE MUDOU** (ramo `d814-perfil-sem-oc`, `b4128df`, sobre o `main` `49d4a6b`):
- a `perfilAtual` lê a marca; só o `true` barra;
- com a marca: "Seu acesso não inclui a Ordem de Compra.", com o "Sair", no cartão de quem entrou sem perfil. Nada é
  lido do banco. Vale para todo papel, o do encarregado também;
- sem a marca, como hoje;
- **o banco sem a coluna (42703) lê o perfil como antes**: a tela pode ir ao ar antes da marca, e ninguém fica de fora.

**A PROVA:**
- o CI verde;
- 1119 testes (9 novos), tipos e lint limpos;
- 8 sabotagens vermelhas;
- 3 fotos em `docs/Capturas/2026-10-15_D814/`;
- +71 e −10 linhas em `src`.

Um teste mentia: o perfil do teste anterior ficava guardado e respondia pelo seguinte. Consertado antes da carta.

**O banco não mudou. Não publiquei.** Publicar é pela emenda 3, depois da conferência do CTO.

## Decisão 121 — o corpo do carimbo vai ao Banco, que mede a gravação no ensaio · 15/10/2026

**POR QUÊ (CTO-D815 §2):** o teste do Pedro não chega ao carimbo, que só abre para o papel `mestre`, e o login dele
é `admin`. O Banco tem a ferramenta da D710: um encarregado temporário, que entra pelo código do QR e é apagado no fim.

**O QUE FOI:** uma carta ao Banco, com cópia ao CTO, com o corpo que a `registrarEntregaDoMestre` do `3204be1` monta.
- Saiu do caminho de verdade, contra o banco falso dos testes.
- Os ids vão como marcadores, e a foto não vai.
- As três chamadas: a foto da nota, o papel da ECR 06 com o `extracao`, e a `registrar_entrega` com uma ECR de cada
  resposta.

**O RAMO 1 VAI AO AR SÓ DEPOIS DE TRÊS COISAS**, nesta ordem: a medida do Banco, a conferência do CTO, e o contrato do
Banco na produção.

**O banco não mudou.**

## Decisão 122 — no ar: o perfil sem a Ordem de Compra vê o aviso e não entra · 15/10/2026

**POR QUÊ (CTO-D816):** o CTO conferiu o CI, o código e as 3 fotos do `b4128df`, e mandou publicar depois de um retoque
de comentário, sem outra conferência. A publicação não espera a marca do Banco: o `42703` cobre a ordem.

**O QUE MUDOU:**
- **o retoque:** o comentário da `SemAcessoPage` voltou para cima dela (`14fe8a4`, CI verde);
- **a junção:** `d814-perfil-sem-oc` (`14fe8a4`) no `main` em `b3e7722`, sem conflito;
- **a bateria:** 1119 testes, tipos e lint limpos;
- **o desfazer**, anotado antes: `f47f687c`, com 100% do tráfego;
- **publicado pelo PowerShell às 21h18 de 15/10:** `9178a00a-4913-4a4d-8f34-f7b707af2d11`, versão
  `20261016001818-b3e7722`.

**A MEDIDA POR FORA:**
- o `versao.txt` servido é o novo;
- os dois pedaços que mudaram têm a mesma impressão SHA-256 do pacote gerado;
- no servido está a frase "Seu acesso não inclui a Ordem de Compra.";
- ninguém marcado foi usado para medir: a marca é do Banco, e até ela chegar todos entram como antes.

**A parte C e a parte B não foram junto.**

**O banco não mudou por esta casa.**

## Decisão 123 — a parte C, segundo ramo: os papéis do fornecedor na qualificação, no ramo `dbdeb58` · 15/10/2026

**POR QUÊ (CTO-D815 §4.3 e §3):** o ramo 2 vinha contra o banco falso, com os nomes do Banco (`0e1b3a9`); e o CTO
pediu a medida do "Registrar entrega" do escritório, sem construir.

**O QUE FOI:** o ramo `d815-c2-registro-na-qualificacao`, em `dbdeb58`, sobre o ramo 1. **Não está publicado.**
- a qualificação ganhou o botão "Papéis": por ECR, o que a revisão pede ao lado do que está guardado, com a vigência,
  o aviso de 30 dias, o vencido, as correções e o "Abrir";
- o "Anexar papel" na qualificação (sem o lote) e na OC (os três alcances), com a leitura da IA;
- o "Corrigir" do alcance, com o motivo;
- a marca "a cada entrega" na qualificação e no catálogo de ECRs;
- o papel anexado na OC vai pela origem `qualificacao-fornecedor`: é uma escolha minha, que mandei ao CTO conferir;
- a leitura dos registros fica fora da carga da qualificação: um registro que falha não trava a OC.

**A PROVA:** CI verde; 1182 testes (39 novos); 28 sabotagens vermelhas; 7 fotos em `docs/Capturas/2026-10-15_D815_C2/`.

**O TAMANHO:** +1183 em `src`, sem os testes. **A perícia vem antes da produção** (D812 §3).

**A D815 §3, medida só lendo:** a janela do escritório grava a entrega sem `registros`, e o banco aceita. Recomendei
que ela pergunte, como o carimbo, sem mudar o banco (cerca de 200 a 250 linhas, num ramo 3). **Não construí.**

**O banco não mudou.**

## Decisão 124 — os três consertos da D818, nos dois ramos da parte C · 15/10/2026

**POR QUÊ (CTO-D818 §2):** o CTO conferiu o ramo 2 e pediu três consertos antes da perícia. O Banco mediu a gravação
do ramo 1 no ensaio: 11 de 11.

**O QUE MUDOU** (nada publicado):
- **vale só o último arquivo escolhido** (`useUltimaEscolha`): no papel do carimbo e na foto da nota (ramo 1, `39c594e`)
  e no "Anexar papel" (ramo 2). A foto da nota, que já está no ar, vai junto com o ramo 1;
- **o aviso da ECR segue as regras do banco, na ordem:** "Não aplicável" não pede; a marca fala pela caixa dela; o lote
  pede mesmo com um "vale até" valendo; o vencido; o nada guardado;
- **"Tentar de novo"** quando a leitura dos papéis falha.

**OS COMMITS:**
- o ramo 2 recebeu o ramo 1 por junção (`6ab6b25`), não por rebase;
- os consertos do ramo 2 estão em `4d949e2`.

**A PROVA:** 1192 testes (10 novos); 12 sabotagens dos consertos, todas vermelhas; as 28 do ramo 2, de novo vermelhas.

**O TAMANHO:** os dois ramos sobre o `main` dão +1865 e −19 em `src`.

**A pasta do papel anexado na OC fica a da qualificação** (D818 §3).

**A pergunta do escritório é do Pedro** (D818 §4), e o CTO leva a ele.

**A perícia vem depois da conferência dos consertos.** É uma só para a parte C, e quem dispara é o Pedro.

**O banco não mudou.**

## Decisão 125 — os ramos da parte C congelados; a data do lançamento da qualificação, num ramo próprio · 15/10/2026

**POR QUÊ (CTO-D821 e D819):** o CTO aceitou os três consertos e pediu mais um ajuste antes da perícia. Na D819, ele
mediu que a tela não mostra quando a qualificação foi lançada no sistema.

**A PARTE C:**
- **o ajuste:** no "Anexar papel", a escolha vazia no meio da leitura deixava o "Lendo" preso. Agora não deixa
  (`87f991b`, com teste e sabotagem vermelha, CI verde);
- **congelados até a triagem da perícia**, salvo carta do CTO: o ramo 1 em `39c594e` e o ramo 2 em `87f991b`;
- **a foto da nota vai com o ramo 1**, e não sozinha.

**A D819:** o ramo `d819-qualificacao-lancada` (`566bae5`), a partir do `main`, **sem publicar**.
- **O que a tela mostra:** "lançada no sistema em DD/MM/AAAA", na linha aberta e no Histórico, quando o lançamento
  (dia de São Paulo) é depois da data da qualificação. Não trava nada.
- **O PDF dos qualificados não muda.**
- **A medida, só lendo, na produção:**
  - a vista já tem o `criado_em`, com leitura para quem entra;
  - as 21 qualificações foram lançadas em 28/09, depois da data delas.
- **O retoque das fotos:** no celular, a linha aberta cabe na largura que se vê.
- **A prova:** 7 testes novos; 7 sabotagens vermelhas; +33 −3 em `src`.
- **A junção com o ramo 2 da parte C** dá um conflito, só na regra `.rolagem` do CSS, e o conserto é simples.

**O banco não mudou.**

## Decisão 126 — no ar: a data em que a qualificação foi lançada · 15/10/2026

**POR QUÊ (CTO-D822):** o CTO conferiu o código, a medida na produção e as quatro fotos do `566bae5`, e mandou
publicar pela emenda 3.

**O QUE MUDOU:**
- **a junção:** `d819-qualificacao-lancada` (`566bae5`) no `main` em `5a07ec2`, sem conflito;
- **a bateria:** 1126 testes, com tipos e lint limpos; o CI verde;
- **o desfazer**, anotado antes: `9178a00a`, que tinha 100% do tráfego;
- **publicado pelo PowerShell às 22h49 de 15/10:** `2e116146-9349-4e08-8864-356fc01aa116`, versão
  `20261016014924-5a07ec2`.

**A MEDIDA POR FORA:**
- o `versao.txt` servido é o novo;
- o código e o estilo que mudaram têm a mesma impressão SHA-256 do pacote;
- a frase "lançada no sistema em" está no código servido.

**A parte C e a parte B não foram junto.**

**O banco não mudou por esta casa.**

## Decisão 127 — a parte C refeita: o papel do fornecedor entra pelo escritório; o plano das telas · 16/10/2026

**POR QUÊ (CTO-D840):** a palavra do Pedro em 16/10: "esse papel seria ideal eles enviarem o digital. E não na hora
da entrega." Depois do desenho do CTO, ele respondeu "ok, pode ser". O Banco mandou o plano dele, e o CTO aprovou
(D842).

**O QUE FOI:** só o plano, sem código, numa carta ao CTO com cópia ao Banco.
- **o carimbo** deixa de perguntar o papel e ganha o botão opcional "Anexar papel do fornecedor". Nas ECRs "a cada
  entrega", fica "deste lote", sem escolha;
- **o "Entregue" do escritório** não muda;
- **na OC,** o lote sai das ECRs com a marca;
- **na qualificação,** o papel de lote diz a entrega que cobre;
- **a lista "Entregas sem papel do fornecedor"** fica em Recebimentos, com "Anexar papel" e "Não se aplica a esta
  entrega";
- **o auditor** vê a cobertura na linha da última entrega da OC e numa coluna nova do PDF das avaliações;
- **o tamanho:** perto de −150 e +610 em `src`. Os dois ramos ficam perto de +2300, então a perícia vem antes da
  produção;
- **ao Banco, quatro pedidos:**
  - a cobertura de muitas entregas numa chamada;
  - a marca "a cada entrega" no cartão e na lista;
  - a entrega que o papel cobre, na leitura;
  - o arquivo pela `qualificacao-fornecedor`;
- **ao CTO, quatro escolhas:**
  - onde a lista mora;
  - o número no menu;
  - a coluna no PDF;
  - um ramo novo, `d840-parte-c-refeita`, a partir do `87f991b`, com o `main` junto.

**A D837:** o papel `encarregado` foi aposentado pelo Pedro. Nada muda nas telas, e o item 39.3 fecha.

**O banco não mudou.**

## Decisão 128 — a parte C refeita, no ramo `d840-parte-c-refeita` (`07f3835`) · 16/10/2026

**POR QUÊ (CTO-D845):** o plano das telas (decisão 127) foi aprovado inteiro, com as quatro escolhas: a lista em
Recebimentos, o número no menu, a coluna no PDF e o ramo novo a partir do `87f991b`. A ordem do CTO: construir contra
o banco falso, depois medir no ensaio só lendo, depois a perícia, e a produção pela carta dele.

**O QUE FOI:** o ramo `d840-parte-c-refeita`, sem publicar, com o `main` junto (`f2da489`):
- `d6e7771` o carimbo sem a pergunta, com o "Anexar papel do fornecedor" opcional, o lote fixo na ECR com a marca e o
  "Tirar";
- `67e91df` o "Anexar papel" pela OC, pela qualificação e pela entrega; na ECR com a marca, o lote só pela entrega;
- `97af84d` a lista "Entregas sem papel do fornecedor" em Recebimentos, o "Não se aplica a esta entrega" com motivo,
  e o número no menu;
- `8cbfb68` a cobertura na linha da última entrega da OC e a coluna "Registro do fornecedor" no PDF das avaliações;
- `b2c3c14` o teste do "Tirar" confere também o rascunho do celular;
- `07f3835` o `entrou_por` da lista com o nome do Banco, `lista`.

**OS NÚMEROS:**
- 1250 testes de 1250, em 99 arquivos; `tsc` e `eslint` limpos; o CI verde;
- `src` contra o `main`: +2640 / −32. O plano dizia perto de +2300;
- 98 sabotagens, 97 vermelhas. A que sobra ("a leitura sugere o lote na qualificação") é segunda trava: a janela
  já calcula o alcance escolhido de dentro dos permitidos, e nenhum caminho da tela a mostra;
- 11 fotos em `Capturas/2026-10-16_D845/`, com dados inventados e o banco falso.

**OS NOMES DO BANCO:** a D842 dele chegou no meio do trabalho. Dos nomes do meu §5, só o `entrou_por` mudou
(`entrega` → `lista`), já acertado. A linha da lista não traz o `fornecedor_id`: a tela o tira da OC carregada, com a
mesma máscara, e não pede coluna nova.

**O banco não mudou.**

## Decisão 129 — a medida da parte C no ensaio, só lendo; a porta 5174 de pé · 16/10/2026

**POR QUÊ (CTO-D848):** o CTO conferiu o ramo `07f3835` sem conserto a pedir, e a segunda trava fica. Mandou medir no
ensaio, só lendo, e subir de novo a parte B, que tinha caído.

**O QUE FOI:**
- **a medida:** as funções que a tela chama existem no ensaio com os mesmos nomes, parâmetros, colunas e direitos. As
  tabelas que ela lê têm as colunas e as travas esperadas, com o `entrou_por` `lista`. Os leitores do ramo, rodados
  sobre as formas do ensaio e as palavras reais da `registro_pede` (ECRs 02, 06 e 17), deram 3 de 3;
- **o que não se mediu:** o ensaio não tem entrega nenhuma, então não houve linha de verdade. Criar uma seria gravar:
  parei e escrevi. As saídas, o Banco mostrar com o teste dele ou o Pedro fazer uma entrega de teste, ficam com o CTO;
- **a porta 5174:** de pé às 19h07, com a parte B em `1647826`, sem mudança. Ela anda presa à sessão que a sobe.

**Nada foi gravado. O banco não mudou.**

## Decisão 130 — a perícia da parte C: os meus quatro achados eram verdadeiros, consertados em `a986686` · 16/10/2026

**POR QUÊ (CTO-D850):** o perito leu o ramo `07f3835` e deduziu sete achados; os meus são o 2, o 5, o 7 e uma metade
do 4. O CTO só aceita achado com a medida: verdadeiro ou falso, com o teste, e o conserto provado nos verdadeiros.

**O QUE FOI:**
- **a medida:** os quatro são verdadeiros; 11 testes novos falham no `07f3835` e passam agora;
- **achado 2:** a virada da máscara tira da lista das entregas sem papel as outras obras, e a busca mais velha, ou
  sem a máscara, não grava ao chegar tarde. A guarda repetida (a vez passada à frente na virada) saiu, porque a
  sabotagem dela ficou verde;
- **achado 5:** a lista e a cobertura leem página por página pelo `todasAsLinhas`, em ordem fixa (`recebido_em`,
  `avaliacao_id`, `ecr_id`), e acusam a lista pela metade. O limite e a ordem garantida são a metade do Banco;
- **achado 7:** o papel guardado pela OC relê a cobertura do Histórico e as pendências do menu; o guardado ou corrigido
  pela qualificação relê as pendências;
- **achado 4, a minha metade:** o `origem_item` não leva o nome do arquivo. O `nome_arquivo` é a metade do Banco, no
  servidor;
- **a prova:** `e2057ee` e `a986686` no ramo `d840-parte-c-refeita`, 1258 testes, `tsc` e `eslint` limpos, o CI
  verde, 11 de 11 sabotagens vermelhas. A tela não mudou de cara, então não há foto;
- **a porta 5174:** de pé às 20h37, com a parte B em `1647826`, sem mudança.

**Nada foi gravado. O banco não mudou.** A produção sai pela carta do CTO.

## Decisão 131 — a parte C no ar em `41898c74` · 16/10/2026

**POR QUÊ (CTO-D852):** a triagem da perícia fechou em 7 de 7, e o Banco subiu a parte dele à produção, conferida
pelo CTO. A ordem: medir a produção só lendo, juntar no `main`, esperar o CI, publicar e medir o que foi ao ar.

**O QUE FOI:**
- **a medida na produção:** as sete funções que o ramo chama, com os direitos (`authenticated` executa, `anon` não);
  as três tabelas novas com RLS e `SELECT` só do `authenticated`; a `arquivar-documento` v22, com a origem
  `qualificacao-fornecedor` e a recusa nova `409 arquivo_de_outra_origem`, que a tela já mostra pelo `erro`; a
  `ler-documento` v18, com a origem `registro-ecr`. O mapa de tipos do Banco bate; esta casa não o importa;
- **a junção:** o `d840-parte-c-refeita` (`a986686`) no `main` em `68a1b39`, sem conflito. A parte B ficou no ramo
  dela. 1258 testes; um caiu uma vez sem o nome ficar guardado, e cinco rodadas seguidas deram 1258 de 1258. O CI
  ficou verde;
- **a publicação:** pelo PowerShell às 21h47, versão `41898c74-39d7-475f-8d99-0cd9b7ece3fc`, pacote
  `20261017004648-68a1b39`; o desfazer é `2e116146`. Por fora, o `versao.txt`, o `.js` e o `.css` servidos são
  iguais ao pacote.

**Nada foi gravado. O banco não mudou.**

## Decisão 132 — o teste que caiu: o título da OC nova, de maio · 16/10/2026

**POR QUÊ (CTO-D853):** um teste caiu uma vez na bateria do `main` junto (decisão 131), sem o nome guardado. Teste que
cai de vez em quando pode esconder uma corrida, e o código novo da parte C é assíncrono.

**O QUE FOI:**
- **a bateria em laço:** 20 rodadas no `main` `d8be3ef`, com cada queda gravada. 19 limpas, e 1 queda: o caso
  `nova-oc` do `TituloUmaVez.test.tsx` (CTO-D643), a pendência 30;
- **a causa, medida:** com 30 cópias do teste rodando juntas, caiu 1 em 630, e a página dizia "Editar OC" numa OC em
  branco. A `buildNewOc` chama `nowIso()` duas vezes, e o título compara `criado_em` com `atualizado_em`. As linhas
  são de 06/05/2026 (`aff88db`). Não é a parte C, e a comparação só decide o título;
- **o conserto:** uma linha, com teste do relógio e sabotagem. Não feito, porque a D853 manda consertar só o que fosse
  da parte C. Proposto ao CTO, com a recomendação de consertar.

**Nada foi gravado. O banco não mudou.** O experimento foi desfeito, e a cópia de trabalho ficou limpa.

## Decisão 133 — o título da OC nova no ar em `10f05c50` · 16/10/2026

**POR QUÊ (CTO-D855):** o CTO disse sim ao conserto da decisão 132, com publicação pela emenda 3 depois do CI verde.

**O QUE FOI:**
- **o conserto:** a `buildNewOc` lê o relógio uma vez e usa a mesma hora no `criado_em` e no `atualizado_em`
  (`d855-titulo-da-oc-nova` `63b15fa`). O teste `TituloDaOcNova` faz o relógio andar 1 ms a cada leitura: ele ficava
  vermelho antes e fica verde agora, e a sabotagem fica vermelha. As 30 cópias do `TituloUmaVez` deram 1.050 casos
  sem queda. 1259 testes, e o CI verde no ramo e no `main` `48ff24c`;
- **a publicação:** às 22h23, versão `10f05c50-f264-43d7-984e-04aeb057a283`, pacote `20261017012248-48ff24c`; o
  desfazer é `41898c74`. Por fora, o `versao.txt`, o `.js` e o `.css` servidos são iguais ao pacote;
- **o "ver como" (D854):** nada na OC depende de o Pedro ser `admin` o tempo todo. Mas a OC lê o perfil uma vez, ao
  entrar: depois de trocar, ou de o papel voltar sozinho, é preciso recarregar a página. Contado ao CTO, sem construir.

**Nada foi gravado. O banco não mudou.**

## Decisão 134 — a Rev. 01 do PS.02 com o papel do fornecedor, no ramo `a937762` · 17/10/2026

**POR QUÊ (CTO-D857, palavra do Pedro na janela do CTO: "Pode"):** o rascunho da Rev. 01 é de 13/10 e não dizia nada
do papel do fornecedor que a ECR pede. A parte C está no ar desde 16/10. Gravada hoje, a Rev. 01 nasceria atrasada.

**O QUE FOI:**
- **pelo roteiro** (`scripts/rascunho-rev01-ps02.py`, que antes reproduziu o `main`): no item 4, dois parágrafos novos
  (M35, o registro do fornecedor; M36, o alcance do papel e a coluna do PDF); no item 6, o quadro "Registro do
  fornecedor" (M37); e acréscimos no passo 5 do fluxo (M10), no quadro de quem compra (M13), no do encarregado (M15,
  além do pedido, dito ao CTO) e no resumo da revisão (M34). 37 mudanças, 64 âncoras, nenhum requisito do SiAC sai;
- **cada frase conferida:** no código do `main` e, para a regra de quem cobre o quê, nas funções do banco na produção,
  só lendo (`registro_pede`, `cobertura_da_entrega`, as marcas 1, 2 e 17);
- **a prova:** 1260 testes, `tsc` e `eslint` limpos, o CI verde; 2 sabotagens vermelhas; 12 fotos a 375 e a 1280 e o
  PDF do rascunho em `docs/Capturas/2026-10-17_D857/`. A prova da página foi apagada depois.

**Não publicado.** Espera a aprovação do CTO. **Nada foi gravado. O banco não mudou.**

---

## Decisão 135 — o rascunho da Rev. 01 com o papel do fornecedor, no ar em `109f5e71` · 17/10/2026

**POR QUÊ (CTO-D857b):** o CTO conferiu as fotos, o texto do PDF e a tabela frase por frase, e aprovou, com o acréscimo
do encarregado (M15). Mandou publicar.

**O QUE FOI:**
- **a junção:** o `d857-rev01-com-a-parte-c` (`a937762`) no `main` em `9fac9f5`; a bateria no `main` juntado, 1.260
  testes, `tsc` e `eslint` limpos; o CI verde;
- **a publicação:** pelo PowerShell, em `109f5e71-5a58-4bb8-a970-a66c3b26ef79`, versão `20261017141917-9fac9f5`;
  **o desfazer é `10f05c50`**;
- **a medida por fora, sem login:** a versão, e os trechos novos (o registro do fornecedor, o alcance do papel, o
  "Não se aplica a esta entrega", as âncoras `avaliacao.p2` e `registros.q1.i6`, as M35 a M37) nos pedaços servidos
  do rascunho.

**A vez é do Pedro:** ler e gravar a Rev. 01, com a mão dele. **Nada foi gravado. O banco não mudou.**

---

## Decisão 136 — a parte B, a IA monta a OC, no ar em `af74b1e7` · 17/10/2026

**POR QUÊ (CTO-D865, palavra do Pedro às 13h2x na janela do CTO):** "Pode tirar o banco de testes do caminho: a IA da OC
vai direto para a produção e eu testo lá". O teste dele, que era no ensaio antes de publicar (D805), passa a ser na
produção, depois do ar. O CTO já tinha conferido o ramo (D809) e o ensaio (D811).

**O QUE FOI:**
- **o `main` no ramo:** 52 commits desde `5c63e34`, só o `NovaOcPage.tsx` mudou dos dois lados, e a junção não teve
  conflito; o ramo `d805b-ia-monta-a-oc` em `2e82f99`. Depois, o ramo no `main` em `7460451`, só os 8 arquivos da parte B;
- **a prova:** 1287 testes, `tsc` e `eslint` limpos, o CI verde. A versão 8 da `extrair-itens`, que está na produção
  e não manda o `cabecalho`, é coberta por dois testes, um na leitura e um na tela. As 2 sabotagens deram vermelho;
- **a publicação:** pelo PowerShell, em `af74b1e7-df16-40af-ab9c-37988b312091`, versão `20261017163659-7460451`;
  **o desfazer é `109f5e71`**. A medida por fora, sem login: a versão, e as marcas, as chaves e as frases da parte B no
  código servido;
- **a 5174 caiu,** e o `launch.json` voltou ao do repositório.

**Falta:** a conferência do CTO; a versão 24 pelo Banco, depois dela; o teste do Pedro. **Nada foi gravado. O banco
não mudou.**

---

## Decisão 137 — o plano do cadastro à mão, para o MCP cadastrar prestador · 17/10/2026

**POR QUÊ (CTO-D877b, palavra do Pedro na janela do CTO):** "Prefiro pelo MCP: quero a IA de fora lendo as pastas e
cadastrando o prestador", e "não é para o MCP deixar a IA mexer em nada que o usuario não conseguiria manualmente". A
Central mediu que o cadastro à mão é desta casa, e a tela e a IA têm de cadastrar pelo mesmo caminho.

**O QUE FOI (só o plano, sem código):**
- **a medida, só lendo:** a OC não tem tela de prestador desde 27/09 (D585). A gaveta do fornecedor é de material, sem
  Pix, sem banco e sem função, e a OC nem lê essas colunas. Gravam `admin`, `engenharia` e `financeiro`, na tela e na
  regra do banco (`fornecedores_escrita`). A tela confere só a razão social. O banco recusa o documento repetido (pelo
  índice único, com a frase crua) e o CNPJ de empresa desconhecida (pela trava, com a frase traduzida). No cadastro
  novo, a empresa-mãe aprende numa escrita à parte;
- **o plano:** só o cadastro novo passa para a função do Banco, e a edição fica. A função vai à produção antes da tela,
  e o `insert` direto só fecha depois da medida pelo `core.auditar`. A tela velha em cache dura até o vigia da versão
  recarregar, e, depois do fecho, falha sem gravar. Para quem usa, nada muda. São cerca de 40 linhas de produto e 80 de
  teste, e vai perito.

**Espera a aprovação do CTO, junto com o plano do Banco.** **Nada foi gravado. O banco não mudou.**

---

## Decisão 138 — o plano do cadastro à mão não entra nesta volta · 17/10/2026

**POR QUÊ (CTO-D878):** a medida da decisão 137 mostrou que a gaveta da OC é de fornecedor de material, e o Banco
confirmou que nenhuma tela cadastra prestador com Pix. Então o "Novo prestador" nasce na Central, pela mesma função da
IA.

**O QUE FICA:** a gaveta do fornecedor fica como está, com o `upsert` de `dados.ts:337`. Passá-la para uma função é
melhoria à parte, e não entra nesta volta. Fecham a D877b e o meu plano (pendência 43). **Nada foi gravado. O banco não
mudou.**

---

## Decisão 139 — o plano do total ao centavo e do fornecedor pelo nome · 23/10/2026

**POR QUÊ (CTO-D888 e D888b, o teste do Pedro na produção):** um orçamento real de 11 itens. Nas palavras dele: "O valor
não bateu exatamente, o ideal seria bater os centavos, para ligar com a nf no futuro", e "O fornecedor ele não detectou".
Sobre a filial: "Ela tem que escolher a matriz".

**O QUE FOI (só o plano, sem código):**
- **a medida, só lendo, no código desta casa e no da `extrair-itens`:**
  - a tela põe o `cabecalho.desconto` no "Desconto material" sem mais nada, e o prompt pede o desconto do rodapé
    e o das linhas em dois lugares. Neste papel, os dois são o mesmo desconto, e só a linha 530 diz se ele entrou duas
    vezes;
  - o cartão "Total lido" não mostra o total do papel. A conferência fica embaixo e depende do `cabecalho.total`;
  - a linha 530 não foi lida, porque o conector desta sessão não enxerga a produção;
- **o plano:**
  - a linha fecha no `total_linha` impresso: a tabela com um `desc_pct` de 4 casas e, se não fechar, total ÷ QTD;
  - o desconto do rodapé só entra quando as linhas não o têm (a tela faz a conta);
  - a OC fecha no rodapé, com o "arredondamento do orçamento" declarado até 1 centavo por linha;
  - o cartão mostra o total do orçamento e o da OC;
  - sem CNPJ, o fornecedor sai pelo `nome_emitente`, pela busca do campo e só se uma empresa casar, na matriz
    (`escolherEmpresa`), com "Escolhido pelo nome do orçamento. Confira.";
  - de carona, o rascunho da Rev. 01 sai do código (D887);
- **o contrato proposto ao Banco:** `total_linha`, `subtotal`, `desconto_nas_linhas` e `nome_emitente`;
- **duas escolhas ficam com o CTO:** onde mora o arredondamento (A: nos campos de hoje; B: uma coluna própria) e a
  forma do preço.

**Espera a aprovação do CTO e o plano do Banco.** **Nada foi gravado. O banco não mudou.**

---

## Decisão 140 — o ramo do total ao centavo e do fornecedor pelo nome, sem publicar · 23/10/2026

**POR QUÊ (CTO-D889, com a D890 e a D892 em cópia):** o plano da decisão 139 foi aprovado com as duas escolhas: o
arredondamento nos campos de hoje (A) e o preço da TABELA com o desconto de 4 casas. Nas palavras do CTO: "Construa o
ramo já, sem publicar." A D892 inverteu a ordem: a tela desta casa sobe primeiro, e a função do Banco logo depois.

**O QUE FOI (o ramo `d889-total-ao-centavo`, `8a0f08e`, sobre o `main` `10f5e8c`, CI verde):**
- **a linha** fecha no `total_linha` impresso (`src/domain/linhaDoPapel.ts`): a linha como veio, a tabela com o
  desconto de 4 casas, ou o total ÷ QTD; se nada fechar, fica como veio, com o "Confira";
- **o rodapé** (`contaDoRodape`):
  - com o total de cada linha, a conta decide se o desconto entra, e declara o "arredondamento do orçamento" até
    1 centavo por linha;
  - sem ele, vale a marca `desconto_nas_linhas`, e o `null` não preenche o desconto: a tela pergunta (D890);
- **o fornecedor** sai pelo `nome_emitente` quando o papel não traz CNPJ, só se uma empresa só casar, e na matriz;
- **o cartão** "Total lido" mostra o que o orçamento diz e o que a OC soma, e o alto ganha a frase "Total:";
- **o rascunho da Rev. 01 saiu do código** (D887, D739 §4.3). Os JSON viraram amostra de teste, e `carregarRascunho()`
  devolve `null`;
- **de carona,** a bomba de data do `FichaDaEmpresa.test.tsx` (já falhava no `main`) agora segue o relógio;
- **as provas:**
  - 1317 testes;
  - 9 de 9 sabotagens vermelhas;
  - o caso da D892 (a função de hoje: o "Desconto material" fica vazio);
  - 12 fotos em `docs/Capturas/2026-10-23_D889/`;
- **um achado foi ao CTO:** o número grande do cartão (456,01, a soma das linhas) ao lado dos dois 456,00. A minha
  recomendação é deixar.

**Espera a conferência do CTO e a ordem de publicar.** **Nada foi publicado. O banco não mudou.**

---

## Decisão 141 — no ar em 680ee679: o total ao centavo, o fornecedor pelo nome e o número grande da OC · 23/10/2026

**POR QUÊ (CTO-D893):** o ramo da decisão 140 foi conferido e aprovado, com uma troca no cartão. Nas palavras do CTO:
"O número grande do cartão passa a ser o total da OC". O motivo é a queixa do Pedro: "o valor não bateu".

**O QUE FOI:**
- **a troca:** com o TOTAL no papel, o número grande do cartão é o que a OC soma, e o texto de baixo manda conferir com
  o TOTAL do papel. Sem TOTAL, o cartão fica como era. O teste cobre o 456,00 e o 455,96, e a sabotagem ficou
  vermelha (`cea9027`, +10 −3);
- **a subida:**
  - 1318 testes verdes;
  - o `main` em `1afc8e0` (merge do ramo), com o CI verde;
  - publicado pelo PowerShell: **no ar em `680ee679`**, pacote `20261023192757-1afc8e0`; o desfazer é `af74b1e7`;
- **a medida por fora:** a versão, as frases novas no código servido, a leitura do `total_linha`, e nenhum pedaço do
  rascunho no pacote;
- **o rascunho da Rev. 01 saiu do código** com esta subida, e a pendência 36 fecha (D887, D739 §4.3).

**Falta:** a conferência do CTO, a função do Banco logo depois e a nova leitura do Pedro (pendência 40).
**O banco não mudou.**

---

## Decisão 142 — no ar em d4960d22: a coluna PRAZO dos itens saiu da Nova OC e do PDF · 23/10/2026

**POR QUÊ (CTO-D900, palavra do Pedro):** "Pode tirar a coluna PRAZO dos itens, da tela e do PDF." O CTO mediu que o
campo era texto livre, que 0 de 25 itens na produção o tinham preenchido, e que o PDF o formatava como data. O prazo
que vale é a "Entrega prevista" do alto da OC. O segundo teste do Pedro com o orçamento de 11 itens deu certo (a
leitura 578).

**O QUE FOI:**
- **saiu:**
  - a coluna e o campo da tabela de itens da Nova OC;
  - a coluna "Prazo" da tabela de itens do PDF (a Descrição ficou com os 19 mm dela);
  - o `prazo_entrega` da gravação (`linhasDosItens`);
- **ficou:**
  - o prazo da avaliação (Conforme / Não Conforme);
  - a "Entrega prevista";
  - a leitura do campo antigo, para a OC antiga abrir e gerar PDF;
- **as provas:**
  - 4 testes novos, e 4 de 4 sabotagens vermelhas;
  - 1322 testes verdes;
  - 3 fotos em `docs/Capturas/2026-10-23_D900/`;
- **a subida:** pelo emenda 3, sem a conferência do ramo, como a D900 mandou. O `main` `9993fe6` passou no CI. **No
  ar em `d4960d22`**, pacote `20261023212630-9993fe6`. O desfazer é `680ee679`. Medido por fora.

**O banco não mudou.**

---

## Decisão 143 — o plano da OC no mesmo MCP: a IA monta o rascunho, a pessoa emite na tela · 26/10/2026

**POR QUÊ (CTO-D953, o pedido do Pedro):** "Queria ligar o antigravity via MCP ao ordem de compra também. E queria
fazer isso sem ter que concectar outro MCP, tudo ficar no mesmo". É a lei 4, §12: um MCP só (a função `mcp` do
Banco), e cada casa é dona das ferramentas que espelham as telas dela. A Central foi a primeira.

**O QUE FOI (só o plano, sem código; medido lendo o código desta casa e as migrations do Banco):**
- **quatro ferramentas**, cada uma espelhando um botão:
  - `buscar_fornecedor_e_obra_da_oc` (os campos da Nova OC);
  - `buscar_ordens_de_compra` (a busca do Histórico);
  - `propor_rascunho_de_oc` (o "Salvar Rascunho", que não grava);
  - a `confirmar` de sempre;

  A gravação é pela `compras.salvar_oc`, com o status preso em "rascunho", e marcada em `origem_sistema = 'ia'`;
- **a IA nunca emite:** o número do PBQP-H, a fotografia, as travas e o PDF ficam na tela;
- **o achado:** `entraNaOc` e `filialPrincipal` moram só na tela, e a `salvar_oc` não as conhece. A proposta é a regra
  única no banco antes da ferramenta (escolha A);
- **o que fica fora:** a gaveta do fornecedor, que grava direto em `core.fornecedores` e `core.empresa_raiz`,
  segue como está (D878), e nenhuma ferramenta cadastra fornecedor;
- **a marca `sem_ordem_de_compra`** barra pela `pode_emitir_oc`, já dentro da `salvar_oc`; as buscas perguntam a ela
  também;
- **a proposta mostra:**
  - o total da OC ao lado do total do papel;
  - cada linha pela conta do banco;
  - o selo da qualificação na Data;
  - o teto de 60 itens, a confirmar pela medida do Banco;
- **duas correções ao pedido:** a D797 é do recebimento (a da OC é a D683); "o papel no nome do cliente" li como o
  destinatário da nota;
- **o risco do §12.6:** o Antigravity pode confirmar sozinho. O pior caso é um rascunho, e a emissão é de gente.

**Espera a aprovação do CTO (as escolhas A, B e C) e os nomes do Banco.** **O banco não mudou.**

---

## Decisão 144 — o plano da OC no mesmo MCP aprovado; a vez é do Banco · 26/10/2026

**POR QUÊ (CTO-D954):** "O plano está aprovado como está".

**O QUE FOI:**
- **as três escolhas:**
  - **A:** a regra única no banco (`compras.entra_na_oc` e `compras.filial_da_oc`) antes da ferramenta, com o teste
    que compara as duas regras com os mesmos cadastros;
  - **B:** a busca de OCs entra já;
  - **C:** o teto de 60 itens fica até a medida do Banco;
- **as duas correções foram aceitas:** a D683, e o destinatário da nota, que a emissão resolve;
- **o §8 não é exceção:** o Antigravity segue a D915 (nunca no Turbo nem no "Always Proceed", e a pessoa confirma
  cada gravação);
- **a ordem:**
  1. o Banco (a regra única, as funções `ia_*`, a auditoria `pela_ia`, a medida do teto), no ensaio;
  2. a tela desta casa, no ensaio, **quando o Banco mandar as funções**;
  3. o perito nas duas casas;
  4. a produção.

**Esta casa espera a carta do Banco.** Nada de código antes. **O banco não mudou.**
---

## Decisão 145 — a tela da OC no MCP, no ramo, sem publicar · 26/10/2026

**POR QUÊ (CTO-D954 e a carta do Banco da D954):** o Banco mandou as funções para o ensaio, e a D954 diz "Comece a
tela quando o Banco mandar as funções".

**O QUE FOI** (ramo `d954-a-oc-no-mcp`, commit `e88d33d`):
- **a carga lê a `compras.regra_da_oc()`:**
  - em páginas e com a contagem;
  - o `entraNaOc` e o `filialPrincipal` leem a resposta do banco;
  - a conta daqui fica para o formato antigo e como a régua do teste do Banco;
  - a filial que não veio na regra não entra (falha fechada);
- **o aviso "Montado pela IA (nome). Confira antes de emitir.":**
  - aparece no Histórico e na Nova OC, lido de `origem_sistema = 'ia'` e do `origem_id`;
  - depois de emitida, diz só de onde a OC veio;
  - a cópia sai sem a marca;
- **o teste que prende a conta da tela à da `oc_totais`:** o papel de 23/10 dá 455,9972 no banco e 455,9971 na
  tela, e as duas fecham em 456,00;
- **as provas:** 16 testes novos, 1338 na bateria, 10 de 10 sabotagens vermelhas, e as fotos em
  `docs/Capturas/2026-10-26_D954/`;
- **o que não fiz:**
  - não rodei o teste do Banco, porque ele grava no ensaio (com rollback) e lê a pasta principal;
  - não abri a tela no ensaio com login.

**Na produção, o banco sobe antes da tela.** No desfazer, a tela volta antes do banco. **O banco não mudou.**
---

## Decisão 146 — a conta da tela é a do banco, às quatro casas (perícia, achado 2) · 27/10/2026

**POR QUÊ (CTO-D960, achado 2 da perícia de 26/10):** a `computeOcTotals` somava sem arredondar a linha. Três linhas
de R$ 100,01 com 5,0045% de desconto davam R$ 285,02 no banco (o número que a IA mostra) e R$ 285,01 na tela.

**O QUE FOI** (ramo `d954-a-oc-no-mcp`, commits `deade5f` e `5758872`, sem publicar):
- **a conta do `numeric` do Postgres na tela** (`src/domain/numericDoBanco.ts`): inteiro com escala, empate longe
  de zero, a escala da divisão do Postgres;
- **a `computeOcTotals` e a `computeItemTotal`** fazem as quatro colunas da `oc_itens`, cada uma às 4 casas, e o total
  da `oc_totais`: Σ líquido + Σ IPI + frete + outras − desconto material; o cabeçalho nas 2 casas da coluna;
- **o centavo do banco** também na conferência do papel, na soma das linhas do papel e no CSV do Histórico;
- **as provas:** o contraexemplo e a isca; 400 linhas medidas no ensaio (a conta antiga errava 180 na quarta casa e
  137 no centavo; a nova, nenhuma); 1348 testes; 10 de 10 sabotagens vermelhas;
- **as 4 OCs da produção, lidas sem gravar:** nenhuma muda, nem o total nem uma linha; o PDF delas sai igual.

**O que não fiz:** a trava do total negativo na Nova OC (carta do Banco da D960, §2) espera a palavra do CTO.
**O banco não mudou.**
---

## Decisão 147 — a tela da OC no MCP no ar (passo 2 da D961) · 27/10/2026

**POR QUÊ (CTO-D961, D961b e a campainha das 08h3x):** a perícia fechou em 5 de 5, o Banco subiu a migration na
produção, e o CTO chamou esta casa para o passo 2.

**O QUE FOI:**
- **o `main` `c901fe4`** junta o `d954-a-oc-no-mcp` (`5758872`) sem conflito; 1348 testes, CI verde;
- **no ar em `6bb4a34d`**, pacote `20261027114403-c901fe4`, às 08h43, pelo PowerShell. **O desfazer é `d4960d22`;**
- **medido por fora, sem login:** o `versao.txt`, a página, os `.js`, o `.css` e o `sw.js` servidos iguais ao pacote;
- **a `regra_da_oc` na produção, só lendo:** 223 linhas, 136 entram na OC (113 empresas), nenhuma sem filial; só o
  `authenticated` executa.

**O que falta:** a Nova OC logada. Não tenho sessão e não faço login; o CTO pede a olhada de 1 minuto ao Pedro (a
primeira deste processo). Não chamei o Banco (D961b). **O banco não mudou** por esta casa.
---

## Decisão 148 — a lista de Fornecedores abre com quem fornece material · 27/10/2026

**POR QUÊ (CTO-D964, a foto e a palavra do Pedro):** "tem alguns fornecedores que são prestadores de serviço e não
fornecedores de material". Os dados estavam certos; a lista é que mostrava todas as empresas.

**O QUE FOI** (main `ee5d6c9`):
- **um filtro novo, ao lado de Todos, Ativos e Inativos:** "Material" (a lista abre aqui), "Serviço" e "Todas as
  empresas", pela marca do banco (`fornece_material` e `presta_servico`, resolvidos por filial);
  - a empresa tem a marca quando alguma filial a tem; quem faz os dois aparece nos dois;
  - a empresa sem marca só aparece em "Todas as empresas";
  - os dois grupos valem juntos: "Material" com "Inativos" dá os de material inativos;
- **as provas:** 5 testes novos com a isca ("material é quem não presta serviço"), 1353 na bateria, 8 de 8
  sabotagens vermelhas numa pasta temporária (D963, prática 1), e 6 fotos em `docs/Capturas/2026-10-27_D964/`;
- **a subida:** pela emenda 3, às 11h22, pelo PowerShell. **No ar em `81e82d7b`**, pacote `20261027142216-ee5d6c9`. O
  desfazer é `6bb4a34d`. Medido por fora, byte a byte.

**O banco não mudou.**
