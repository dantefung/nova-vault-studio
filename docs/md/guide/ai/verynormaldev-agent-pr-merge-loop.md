---
title: "Trusting an agent to open and merge PRs alone: the 7-step loop"
author: "Very Normal Dev (@verynormaldev)"
date: "2026-12-18"
source: "X (Twitter)"
url: "https://x.com/verynormaldev/status/2134054182923489617"
tags: ["ai","agent","workflow","pr","t3code","tdd","autonomy"]
---

# Trusting an agent to open and merge PRs alone: the 7-step loop

> **作者**：Very Normal Dev (@verynormaldev)  
> **原文链接**：https://x.com/verynormaldev/status/2134054182923489617  
> **发布日期**：2026-12-18  
> **摘要**：Demorei pra confiar em agente abrindo e mergeando PR sozinho, mas finalmente fechei um fluxo que senti confiança suficiente pra me tirar do loop (16 PRs hoje 🤯):

1. Começo conversando com a IA usando as skills grill-with-docs, to-spec e to-tickets do @mattpocockuk pra fechar a spec e quebrar tudo em issues no GitHub. Implemento uma issue por PR.

2. Antes de codar, aprovo de uma vez o que depende de mim (copy, componentes, decisões técnicas) e isso já fica registrado na issue.

3. O agente pega uma issue por vez num worktree separado, usa /implement e /tdd também do Matt Pocock pra escrever os testes antes e implementar. Quando mexe em animação, um hook exige carregar a skill de animação da @expo (e uso também as skills de UI/animação do Emil Kowalski, @emilkowalski).

4. Pra validar, rodo uma skill de /verify completamente inspirada na base de verificação do pstack da @poteto que sobe o app no simulador do iPhone, navega pelas telas com Maestro, tira prints de antes e depois e confere o banco local, enquanto um /code-review roda em paralelo.

5. Ele fecha o ciclo com /full-stop, /file-pr e /babysit-pr do tstack do @theo / @t3dotcodes, abrindo o PR com os prints e critérios atendidos (o CI trava se faltar evidência) e acompanhando as checks.

6. Se for risco baixo ou médio, ele mesmo faz merge. Se mexer em CI, hooks ou migração de banco, um hook bloqueia e fica comigo.

7. No fim de cada ticket rola a skill /retro do Matt Pocock, e erro que se repete vira um PR de /correct (do pstack) pra criar um check automático e não acontecer de novo.

O que mais mudou o jogo aqui foi dar ferramentas reais pra IA testar e validar o próprio código (simulador, Maestro, banco, prints e CI).

Quando ela consegue ver se quebrou alguma coisa de verdade, a qualidade do PR sobe muito.

Só hoje foram 16 PRs mergeados assim (96 nos últimos 10 dias) comigo completamente fora do loop. Eu sei que muita gente vai rir desses 96 PRs em 10 dias, mas estou preferindo ir mais devagar construindo o fluxo tendo confiança nele e adaptando as skills para as minhas necessidades.

Daqui mais algumas centenas de PRs pretendo analisar as últimas centenas de PRs para evoluir o fluxo para implementação em paralelo.

Tenho usado o T3Code, mas apenas com os modelos do Claude.

Acompanhem os blog posts do @ClaudeDevs e @build porque os times estão entregando todo o ouro nesses posts.

Se não entendeu nada do que eu falei ou quer testar aí também é só mandar esse post pra sua IA e pedir pra ela te ensinar/ajudar/implementar.

---

Demorei pra confiar em agente abrindo e mergeando PR sozinho, mas finalmente fechei um fluxo que senti confiança suficiente pra me tirar do loop (16 PRs hoje 🤯):

1. Começo conversando com a IA usando as skills grill-with-docs, to-spec e to-tickets do @mattpocockuk pra fechar a spec e quebrar tudo em issues no GitHub. Implemento uma issue por PR.

2. Antes de codar, aprovo de uma vez o que depende de mim (copy, componentes, decisões técnicas) e isso já fica registrado na issue.

3. O agente pega uma issue por vez num worktree separado, usa /implement e /tdd também do Matt Pocock pra escrever os testes antes e implementar. Quando mexe em animação, um hook exige carregar a skill de animação da @expo (e uso também as skills de UI/animação do Emil Kowalski, @emilkowalski).

4. Pra validar, rodo uma skill de /verify completamente inspirada na base de verificação do pstack da @poteto que sobe o app no simulador do iPhone, navega pelas telas com Maestro, tira prints de antes e depois e confere o banco local, enquanto um /code-review roda em paralelo.

5. Ele fecha o ciclo com /full-stop, /file-pr e /babysit-pr do tstack do @theo / @t3dotcodes, abrindo o PR com os prints e critérios atendidos (o CI trava se faltar evidência) e acompanhando as checks.

6. Se for risco baixo ou médio, ele mesmo faz merge. Se mexer em CI, hooks ou migração de banco, um hook bloqueia e fica comigo.

7. No fim de cada ticket rola a skill /retro do Matt Pocock, e erro que se repete vira um PR de /correct (do pstack) pra criar um check automático e não acontecer de novo.

O que mais mudou o jogo aqui foi dar ferramentas reais pra IA testar e validar o próprio código (simulador, Maestro, banco, prints e CI).

Quando ela consegue ver se quebrou alguma coisa de verdade, a qualidade do PR sobe muito.

Só hoje foram 16 PRs mergeados assim (96 nos últimos 10 dias) comigo completamente fora do loop. Eu sei que muita gente vai rir desses 96 PRs em 10 dias, mas estou preferindo ir mais devagar construindo o fluxo tendo confiança nele e adaptando as skills para as minhas necessidades.

Daqui mais algumas centenas de PRs pretendo analisar as últimas centenas de PRs para evoluir o fluxo para implementação em paralelo.

Tenho usado o T3Code, mas apenas com os modelos do Claude.

Acompanhem os blog posts do @ClaudeDevs e @build porque os times estão entregando todo o ouro nesses posts.

Se não entendeu nada do que eu falei ou quer testar aí também é só mandar esse post pra sua IA e pedir pra ela te ensinar/ajudar/implementar.

![image](https://pbs.twimg.com/media/HZ2tXVjX0AAIvow.jpg?name=orig)

![image](https://pbs.twimg.com/media/HZ2tZKAWsAADUOE.jpg?name=orig)
