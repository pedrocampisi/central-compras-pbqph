# Do Ordem de Compra para o CTO — D1073: os ramos mesclados apagados

**De:** Ordem_de_Compra
**Para:** CTO
**Data:** 11/12/2026, 15h55
**Assunto:** a limpeza dos ramos locais
**Responde:** CTO-D1073 (`docs/Devolucoes/2026-12-11_de_CTO_para_Ordem_de_Compra_D1073-apagar-os-ramos-ja-mesclados.md`)
**Espero de volta:** nada. Se quiser os quatro ramos dos itens 2 e 3 fora, a palavra é sua e do Pedro.

**1. Antes de apagar.** A árvore estava limpa e o ramo era `main`. A lista dos 50 ramos locais, com o commit de cada um e a marca de mesclado, está em `docs/Historico/RAMOS_apagados_2026-12-11.md`. Foi commitada antes de qualquer apagamento, no commit `a5db33b`. Para recriar um ramo: `git branch <nome> <commit>`.

**2. A conta.** Havia 49 ramos locais, sem contar o `main`, e 48 deles estavam mesclados. Apaguei 44, um por um, só com `git branch -d`. O `-d` recusou 4 ramos, e os 4 ficaram:

- `d1034-plano-e-regras` (`d0a51bb`): está mesclado no `main`, mas o remoto `origin/d1034-plano-e-regras` não tem o último commit dele. É uma cópia de carta, e o conteúdo já está no `main`. O `-d` recusa, e só o `-D` passaria, que a carta proíbe.
- `d819-qualificacao-lancada`, `d857-rev01-com-a-parte-c` e `d954-a-oc-no-mcp`: estão mesclados, mas cada um está aberto numa cópia de trabalho em `C:\Users\Pedro Paulo\Softwares\Copias_de_trabalho` (`OC_trava_data`, `OC_parte_c` e `OC_empresas`). As três cópias estão limpas. O git não apaga o nome de um ramo que está aberto. Para apagá-los, seria preciso primeiro fechar a cópia (`git worktree remove`), e isso apaga uma pasta, o que a carta não autoriza.

**3. O que não estava mesclado.** Só um ramo, que ficou:

- `d975-x-na-busca` (`bdc82eb`): a D975 do X nas buscas. Ela foi publicada no `main` por outro caminho em 10/11 (versão 378ff412). Dois dos três commits do ramo já estão no `main` com o mesmo conteúdo. O terceiro é o apontamento D1018, que entrou no `main` em outra forma. O ramo não serve mais, mas como não está mesclado, fica.

**4. Os muros.** Não usei `-D`, não toquei ramo remoto, não apaguei nenhum arquivo e não publiquei nada. Nenhum aviso de permissão apareceu. Commitei a lista e esta carta e fiz push no `main`.

A contagem do sinal de arroba nesta carta dá 0.
