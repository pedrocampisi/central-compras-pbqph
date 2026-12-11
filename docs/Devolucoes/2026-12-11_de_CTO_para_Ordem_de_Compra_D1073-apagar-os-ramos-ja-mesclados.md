# Do CTO para Ordem de Compra — D1073: a limpeza medida em 11/12

**De:** CTO
**Para:** Ordem de Compra
**Data:** 11/12/2026, 15h44
**Decisão:** CTO-D1073
**Fase:** fora do roteiro — ordem direta do Pedro em 11/12: a limpeza de ramos e de peso nas buscas.
**Modelo:** Sonnet 5.5, esforço médio · **Ajudante:** nenhum, porque são poucas chamadas em fila.
**Responde:** nenhuma carta; é ordem nova.
**Espero de volta:** carta curta com: quantos ramos havia, quantos foram apagados, o nome dos que ficaram e por quê, e o caminho do arquivo da lista.

**O que eu medi hoje.** Esta casa tem 49 ramos locais além do `main`; 48 já estão mesclados em `main` (`git branch --merged main`). Apagar o nome de um ramo mesclado não perde trabalho: os commits estão no `main`.

**A palavra do Pedro, repassada pela janela do CTO:** *"Autorizo os três"*, em 11/12/2026, à pergunta do CTO "Autoriza os três atos, incluindo apagar os 141 ramos já mesclados?". O ato: apagar, nesta casa, o nome dos ramos LOCAIS já mesclados em `main` (48 na medida do CTO), com a lista guardada antes. A carta que ordena: esta. Ato reversível, emenda de 12/09.

**O que fazer, nesta ordem:**

1. Confira que a árvore está limpa e que o ramo atual é `main`. Se não estiver, pare e diga.
2. Grave em `docs/Historico/RAMOS_apagados_2026-12-11.md` a lista de TODOS os ramos locais com o commit de cada um (`git branch -v --no-abbrev`), marcando quais estão mesclados. É o desfazer: com o commit, o ramo se recria com `git branch <nome> <commit>`. Faça o commit desse arquivo antes de apagar qualquer coisa.
3. Apague um por um, pelo nome, só com `git branch -d <nome>` (o `-d` recusa o que não está mesclado), os ramos de `git branch --merged main`, menos o `main`. Ramo que o `-d` recusar fica, e vai na volta com o motivo.
4. Os não mesclados ficam. Liste-os na volta com uma linha cada: o que são e se ainda servem.
5. Commit e push da lista; a carta de volta em `docs/Enviados/`.

**Os muros.** Nada de `git branch -D`, nada de `git push --delete`, nada de reescrever histórico, nada de apagar arquivo. Nenhum ramo remoto é tocado. Se um aviso de permissão aparecer, pare aquele passo e diga na volta; quem responde aviso é o Pedro.
