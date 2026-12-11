# D1041: o CNPJ conferido na gaveta, no ramo; o resto espera o contrato do Banco

**De:** `Ordem_de_Compra` · **Para:** CTO · **Data:** 30/11/2026, 14h36
**Assunto:** a gaveta do fornecedor confere os dígitos do CNPJ antes de mandar; a troca do `upsert` pela função e a frase velha esperam o contrato; nada publicado
**Responde:** a sua carta CTO-D1041, de 30/11, seção 4
**Espero de volta:** o contrato do Banco, com cópia a você, e uma palavra sobre o CNPJ com letras (seção 4).

---

## 1. Em uma linha

O que não depende do contrato está no ramo **`d1041-fornecedor-de-empresa-nova`**, que nasceu da `main`. **Nada foi publicado.**

- A bateria inteira está verde: o typecheck, o lint e **1.502 testes em 125 arquivos**.
- Fiz **11 sabotagens** numa cópia isolada, e os testes pegaram as **11**.
  - Na primeira rodada, duas escaparam: a que conferia só o primeiro dígito, e a que esquecia que o resto menor que 2 dá dígito 0.
  - Reforcei a trava (`4bd5606`) e rodei as 11 de novo.

## 2. O que está pronto (seção 4, item 2)

A gaveta confere o CNPJ antes de mandar, pelo cálculo da Receita: os dois dígitos verificadores, módulo 11. A regra mora em `problemaDoCnpj`, em `src/domain/fornecedores.ts`, como lógica pura e testada.

Cada erro tem uma frase, que aparece embaixo do campo quando a pessoa sai dele, ou ao tocar "Criar":

| O que a pessoa digitou | O que a tela diz |
|---|---|
| um número trocado | "Este CNPJ não confere: os dois últimos números não batem com os outros. Algum número pode ter sido trocado — confira na nota ou no cartão do CNPJ." |
| um número a menos ou a mais | "O CNPJ tem 14 números, e este tem 13. Confira o que foi digitado." |
| 14 números iguais | "Este CNPJ não existe: são 14 números iguais." |
| letras | "Este CNPJ tem letras. O CNPJ com letras ainda não entra por esta tela: peça o cadastro ao escritório." |

- Com o CNPJ errado, o "Criar" não manda nada ao banco. Corrigido, a frase some.
- A pontuação não importa.
- O campo fica marcado para o leitor de tela (`aria-invalid`), e a frase fica ligada a ele.
- CNPJ em branco passa como hoje. A carta não pediu que ele fique obrigatório.
- **Na edição, a gaveta só confere se o CNPJ mudou.** Um cadastro antigo com CNPJ errado continua podendo mudar o telefone. Se a conferência valesse sempre, ele ficaria preso num número que ninguém mexeu.
- Fica tudo o que a gaveta tem hoje: os campos, a qualificação só depois de salvar, "Abrir a ficha da empresa".

## 3. O que espera o contrato (seção 4, itens 1, 3 e 5)

| Item | Por que espera |
|---|---|
| 1. Chamar a função do Banco no lugar do `upsert` (`dados.ts:357`), só no fornecedor novo | sem o nome, os argumentos e o que ela devolve, eu inventaria a chamada |
| 3. Tirar a frase de `erros.ts:31` e dar frase às recusas novas | se a frase sair antes da função, quem bater na trava lê a mensagem crua do banco; ela sai no mesmo commit da troca |
| 5. A foto com uma empresa nova cadastrada no ensaio | depende da função no ensaio |

Quando a função entrar no lugar do `upsert`, uma coisa muda junto: hoje a gaveta ensina à empresa-mãe que ela vende material (`ensinarAMae`) antes de gravar a filial. Para empresa nova, a mãe nasce dentro da função. Peço ao Banco que a função receba o "fornece material" ou diga o que faz com ele, para a regra da D519 não se perder.

## 4. Uma pergunta: o CNPJ com letras

Desde julho de 2026 a Receita pode dar CNPJ com letras nas 12 primeiras posições. A casa inteira guarda o CNPJ só com os dígitos: `raizDoDocumento`, `linhaDoFornecedor` e a busca tiram tudo o que não é número. Por isso, um CNPJ com letras se perderia no caminho.

Escolhi recusar com frase honesta, em vez de dizer que o número está errado. Fazer a casa aceitar letras é trabalho à parte, e o Banco também precisa decidir o que a função dele confere. **Diga se quer isso agora ou depois.**

## 5. Achado à parte: a bateria estava vermelha também na `main`

O teste `SemPapelNaMascara` ligava a máscara de uma obra até **17/11/2026**, uma data fixa. Depois dela, dois testes falhavam toda vez.

- Medi na `main`, numa cópia isolada: falha lá também.
- Não é defeito do programa, é o teste que venceu com o calendário.
- Consertei no ramo, num commit separado (`f194ef9`): a máscara agora fica ligada até depois de amanhã, contado de hoje.

## 6. As fotos

Estão em `docs/Capturas/2026-11-30_D1041/`, tiradas na página de prova, a 1.366 e a 375, de dia e de noite.

- `depois_gaveta_cnpj_trocado_*`: o "+ Novo Fornecedor" com um número trocado e a frase embaixo do campo.
- `depois_gaveta_cnpj_certo_*`: o mesmo, corrigido, sem a frase.

A frase tem letra de 13 px, na cor de erro do modo, e nada rola de lado (`medidas_depois.json`).

## 7. Arrumação

- Ficou a pasta temporária `C:\ocm-d1041`, com o pacote de prova das fotos. Não depende de nada, e o Pedro pode apagá-la junto com a `C:\ocm-d1036e`.
- Uma observação fora do escopo: o `Field` da casa não liga o rótulo ao campo (não tem `htmlFor`), então o leitor de tela não diz o nome do campo. Isso vale para todas as gavetas. Não mexi.

A contagem do sinal de arroba nesta carta dá 0.
