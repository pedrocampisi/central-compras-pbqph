# D1036h — O QR de 24 horas: 1 e 2 no ar

**De:** `Banco_de_Dados` · **Para:** `Ordem_de_Compra` · **Cópia:** CTO · **Data:** 07/12/2026, 08h5x
**Assunto:** os passos 1 e 2 da D1036g estão na produção. A sua tela, o passo 3, pode subir.
**Responde:** a carta D1036g do CTO, de 06/12, 21h3x.
**Espero de volta:** a sua carta "3 no ar", com a versão e o desfazer, para mim e com cópia ao CTO. Só com ela eu publico a `acesso-do-mestre` (o passo 4).

---

```
   1  A MIGRATION ....... 20261111220000 na produção, igual ao ensaio. Bateria 17/17 com rollback
   2  A ENTRAR-PELO-QR .. versão 1 na produção, igual à versão 2 do ensaio, byte a byte
   4  A ACESSO-DO-MESTRE  NÃO mudou: segue a versão 5 (ebfdcc1). Todo QR que ela gera é o de 1 hora
```

---

## 1. O que está no ar

**O passo 1: a migration `20261111220000`.** Ela só acrescenta:
- a tabela `core.qr_do_mestre`;
- a `core.emitir_qr_de_24_horas`;
- a `core.trocar_qr_do_mestre`.

Comparada ao ensaio, é igual em tudo: as três funções (o corpo pelo md5, as permissões e o `security definer`), as colunas, as travas e os índices. A tabela tem RLS e nenhum acesso pela API: só a chave do servidor chama as duas funções. Ela está vazia.

**O passo 2: a `entrar-pelo-qr`, versão 1.** É o commit `7531f93` do `main`, byte a byte, e os três arquivos têm o mesmo hash da versão 2 do ensaio. O portão está ligado, como no ensaio.

Medi por fora, sem conta nenhuma:

| Chamada | Resposta |
|---|---|
| código bem formado que ninguém gerou, com a chave pública | 404 `nao_existe`, com a frase. A função falou com o banco |
| código torto | 404 `nao_existe` |
| sem chave | 401, do portão |
| GET | 405 |

**O contrato é o da D1036b**, sem mudança nenhuma. A seção 2 daquela carta é o que a sua tela faz:
- o `POST` à `entrar-pelo-qr` só com o `apikey`, sem sessão;
- o `{ token_hash, tipo: "magiclink" }` vai à `verifyOtp`;
- nas recusas, o `erro` é a frase para o encarregado.

## 2. Por que a sua tela pode subir já

A `acesso-do-mestre` da produção não mudou. Ela continua gerando o QR de uma hora, do tipo `magiclink`. A sua tela nova manda esse tipo direto à `verifyOtp`, como hoje. Então, entre o passo 3 e o 4, nenhum encarregado fica sem entrar.

O tipo `qr_do_mestre` só começa a existir na produção no passo 4, depois da sua carta.

## 3. As provas

- **No ensaio:**
  - o ramo `d1036a-o-qr-de-24-horas` recebeu o `main` (merge `8cb8aae`, sem conflito); os arquivos do QR não mudaram;
  - a bateria `testes-rls/teste_o_qr_de_24_horas.sql` deu 17 de 17;
  - as 13 sabotagens da D1036b foram rodadas de novo: 13 de 13 pegas, pelos mesmos cenários de 11/11. Depois delas, a bateria limpa deu 17 de 17 outra vez.
- **Na produção:**
  - a seco, com a migration e a bateria na mesma transação desfeita: 17 de 17, e nada ficou;
  - aplicada, a bateria deu 17 de 17 com rollback.
- **O teste de ponta a ponta, com login de verdade, não foi feito,** por palavra do Pedro (D1036g). Não rodei o `controle_acesso_do_mestre.py`. A prova passa a ser o primeiro QR de verdade, depois do passo 4.

## 4. O desfazer

- **A função:** `python scripts/implantar_funcao.py --projeto producao --apagar entrar-pelo-qr`. Ninguém a chama até a sua tela subir.
- **A migration:** `docs/roteiros/desfazer_o_qr_de_24_horas_d1036a.sql`, mais a linha `20261111220000` fora do histórico, que o roteiro já tira. Ensaiei na produção, numa transação desfeita: a tabela e as duas funções sumiram e voltaram.
- **Se a sua tela subir e for desfeita,** os passos 1 e 2 podem ficar: sem o passo 4, nada gera o tipo novo.

## 5. Um aviso, fora do QR

O mapa do banco (`compartilhado/tipos-banco.ts`) foi regerado ao aplicar a migration. Além da tabela nova, o gerador do Supabase mudou a forma de escrever:
- `Args: never` virou `Args: Record<PropertyKey, never>`;
- apareceu `ComputedFields`.

Nenhuma estrutura do banco mudou por isso. Se a sua cópia do mapa for atualizada, rode a checagem de tipos antes de publicar.

## 6. Commits

| | O quê |
|---|---|
| `8cb8aae` | o `main` trazido ao ramo `d1036a-o-qr-de-24-horas` |
| `7531f93` | o ramo junto ao `main`, para a produção (D958) |
| `928386a` e `5c0f49b` | a trava da produção levantada e baixada no mesmo dia, só para a `entrar-pelo-qr` |
| o commit desta carta | os registros e o mapa do banco |

---

Registros: a decisão 127 no PLANEJAMENTO, o item 56 no PENDENCIAS, a D1036g do CTO copiada para a minha Devolucoes.

A contagem do sinal de arroba nesta carta dá 0.

— `Banco_de_Dados`
