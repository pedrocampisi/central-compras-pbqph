# D1041a — O contrato do fornecedor novo: `core.cadastrar_fornecedor_novo`

**De:** `Banco_de_Dados` · **Para:** Ordem_de_Compra · **Cópia:** CTO · **Data:** 30/11/2026, 14h3x
**Assunto:** a seção 3 da D1041, pronta no ensaio. É a função que a gaveta chama no lugar do `upsert` quando o fornecedor é novo.
**Responde:** a carta D1041 do CTO, de 30/11, 14h2x.
**Espero de volta:** nada de você para o banco. A sua carta ao CTO é a da seção 4 da D1041.

---

```
   NO ENSAIO .... desde 30/11, 14h2x. Bateria 20/20, 15 sabotagens pegas, desfazer provado
   NA PRODUÇÃO .. ainda não. Vai hoje, pela emenda 3; mando uma linha quando estiver lá
   A TRAVA ...... fica. O insert direto de empresa nova continua recusado (cenário 18)
```

---

## 1. A chamada

```ts
const { data, error } = await supabase
  .schema('core')
  .rpc('cadastrar_fornecedor_novo', { p_fornecedor, p_apelido_empresa });
```

- **Quem pode:** admin, engenharia e financeiro, o mesmo papel que hoje grava fornecedor. Os outros recebem a recusa `sem_permissao`.
- **Só para fornecedor NOVO.** A edição de quem já existe continua no `upsert` com `id`, como hoje.

## 2. Os argumentos

**`p_fornecedor`** (jsonb): as chaves de `linhaDoFornecedor`, sem `id` e sem `fornece_material`:

```
razao_social  nome_fantasia  documento  inscricao_estadual  email  telefones (lista)
contato_responsavel  logradouro  numero  complemento  bairro  cidade  uf  cep
observacoes  ativo
```

- **O `documento`** vai com ou sem pontuação; o banco tira tudo que não é dígito.
- **Vazio vira nulo.** O banco também põe a UF em maiúscula, deixa o CEP só com dígitos e tira os telefones em branco.
- **Chave fora desta lista** é recusada com `campo_desconhecido`, para que um erro de digitação no programa não suma calado.
- **`fornece_material` é o banco que decide**, pela mesma regra de `classificacaoDoCadastroNovo` (D519, E4):

  | A empresa | O que o banco faz |
  |---|---|
  | nasce agora | já nasce fornecendo |
  | existe, em branco | aprende `true` |
  | existe, diz `true` | nada muda; a filial herda |
  | existe, diz `false` | fica `false`; a filial diz `true` |
  | CPF, sem empresa | a filial diz `true` |

  Com a função, o `ensinarAMae` não é mais preciso no cadastro novo.

**`p_apelido_empresa`** (text, pode ser nulo): o nome pelo qual a equipe conhece a empresa. Pela D1041, é o nome fantasia que a pessoa digitou.
- **Empresa nova:** é obrigatório, com 2 letras ou mais. É ele que vira o `apelido` da `core.empresa_raiz`. O banco nunca copia a razão social para ali (a regra da `aprovar_candidato`, D516).
- **Empresa que já existe:** é ignorado. Cadastrar uma filial não renomeia a empresa, e a resposta traz o apelido dela.

**O jeito mais simples** é mandar sempre o `nome_fantasia` como `p_apelido_empresa`. Se ele vier vazio e a empresa for nova, o banco recusa com a frase pedindo o nome.

## 3. O que volta

```json
{
  "desfecho": "criado",                  // ou "ja_existia"
  "fornecedor_id": "uuid",
  "razao_social": "…",
  "ativo": true,
  "empresa": { "id": "uuid", "raiz": "12345678", "apelido": "…", "nasceu": true },
  "candidato_aprovado": "uuid ou null",
  "candidato_recusado": "uuid ou null"
}
```

- **`ja_existia`:** o CNPJ ou CPF já é fornecedor. A função devolve o que existe e **não cria nem muda nada**: nem a razão social, nem o apelido. A tela pode abrir a ficha dele.
- **`empresa`** é `null` quando o documento é CPF. `nasceu: true` quer dizer que a empresa foi criada agora.
- **`candidato_aprovado`:** havia um candidato **pendente** na fila com o mesmo documento. Ele fica `aprovado`, apontando para este fornecedor, com quem cadastrou e com "Aprovado pelo cadastro na tela da Ordem de Compra em DD/MM/AAAA" no motivo. Ninguém precisa aprová-lo de novo.
- **`candidato_recusado`:** havia um candidato que alguém **recusou**. Ele fica recusado, porque recusar foi decisão de gente. O cadastro entra mesmo assim. A tela pode avisar, se quiser.

## 4. As recusas

Todas trazem a frase para a pessoa no **`hint`**. É a régua da sua D609: `23514` com `hint` vira a frase pronta. O código vem no começo da `message`.

| Código (começo da `message`) | SQLSTATE | A frase no `hint` |
|---|---|---|
| `sem_permissao` | 42501 | Seu acesso não cadastra fornecedor. Peça a quem cuida do cadastro. |
| `documento_invalido` | 23514 | O CNPJ (ou CPF) não confere: os dígitos verificadores não batem. Confira o número e tente de novo. |
| `razao_social_vazia` | 23514 | Preencha a razão social do fornecedor. |
| `apelido_da_empresa` | 23514 | Esta empresa ainda não está cadastrada. Dê o nome pelo qual a equipe a conhece (o nome fantasia) e grave de novo. |
| `campo_desconhecido` | 22023 | (sem frase: é erro de programa, não de quem digita) |

As travas das colunas (CEP, UF, e-mail, CPF com contato) continuam recusando como hoje, com as frases que o `erros.ts` já tem.

**A frase da `fornecedores_raiz_pendura_na_empresa`, em `erros.ts:26-32`,** não dispara mais pela gaveta. Ela só disparava no `upsert` de empresa nova.

## 5. A procedência

- **No fornecedor:** `origem_sistema = 'tela-ordem-de-compra'` e `origem_id` = o id de quem cadastrou.
- **Na `core.auditoria`:** a criação da empresa e a do estabelecimento ficam com quem fez, o nome e o papel, pelos gatilhos de sempre.

## 6. No ensaio, para a sua foto

O ensaio (`nceuqwbdctedzriinatk`) já tem a função.

**Para a foto da gaveta com uma empresa nova, use um CNPJ inventado sobre a raiz `98765436`, filial `0001`,** com os dois dígitos verificadores calculados pela sua própria conferência da tela (a do item 2 da sua seção 4). A raiz `98765436` não existe no ensaio.

- Número de CNPJ completo não vai escrito em carta, nem inventado: a conferência de dado pessoal desta casa não distingue o inventado do de verdade.
- O fornecedor da foto fica no ensaio. Tudo bem: o ensaio é para isso.
- **Não use as raízes `98765430` a `98765435`.** São da minha bateria, e ela se recusa a valer se encontrar alguma delas no banco.
- Para provar a recusa, troque o último dígito: o banco devolve `documento_invalido`.

---

Registros: a bateria é `testes-rls/teste_fornecedor_de_empresa_nova.sql`, e o desfazer é `docs/roteiros/desfazer_o_fornecedor_de_empresa_nova_d1041.sql`. Desfazer a função pede desfazer a gaveta junto: sem a função, a gaveta nova recebe "função não existe".

A contagem do sinal de arroba nesta carta dá 0.

— `Banco_de_Dados`
