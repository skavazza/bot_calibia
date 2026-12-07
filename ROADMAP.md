# Roadmap do Bot Calibia

Ideias de melhoria anotadas em 02/12/2026. Marque `[x]` quando ficar pronto.

## Ganho direto
- [x] **1. Vender no Mercado** — anunciar no Mercado os itens com + e ★ que não são usados (rendem até ~10x mais que no Comerciante), pelo preço sugerido do jogo; o resto continua indo ao Comerciante.
- [x] **2. Caçar para o Bestiário** (opcional, desligado por padrão) — nos intervalos sem contrato, caçar na área onde falta menos para o próximo troféu (os troféus enchem os Pontos de Encanto).
- [x] **3. Recompensa diária e tarefas do dia** — pega a recompensa diária no Menu e faz as tarefas do dia do tipo "Cace N min em X" (as missões do Ancião já são entregues sozinhas pelo jogo).

## Mais segurança
- [x] **4. Reação a derrotas** — depois de perder numa masmorra, descer a dificuldade ou pular aquela masmorra por um tempo, em vez de gastar outra chave.
- [x] **5. Mochila cheia** — perceber a mochila quase cheia, avisar e fazer uma venda extra.
- [x] **6. Pausar tudo e horário** — um botão para pausar/retomar todas as tarefas e um horário de funcionamento (ex.: só das 8h às 23h).
- [x] **7. Voltar a caçar se ficar parado na cidade** — também sem contrato (opcional).

## Acompanhamento
- [x] **8. Notificações do sistema** — chefe vencido, derrota em masmorra, erro repetido e sessão encerrada, mesmo com a aba em segundo plano.
- [x] **9. Estatísticas** — ouro e XP por hora, chaves gastas, vitórias por masmorra, espólios vendidos, por dia.
- [x] **10. Exportar e importar configurações** — levar escolhas e contadores de um navegador para outro.

## Rodada 2 (02/12/2026)
- [x] **11. Desmanchar sobras** — no Ferreiro, sobras de nível 30+ viram fragmentos para subir o ★ (opcional).
- [x] **12. Forjar 8 em 1** — no Ferreiro, 8 sobras do mesmo nível viram 1 item do nível seguinte (opcional).
- [x] **13. Baixar preço parado no Mercado** — só nas ofertas que o bot anunciou: 10% a cada 48 h parada, com piso.
- [x] **14. Aviso de eventos** — eventos do Menu (ex.: Natal) no painel e notificação quando abrem. Chefe do Mundo: acompanhado desde a v1.57 (sala, preparação, avisos e Devorador).

## Rodada 4 (v1.57–1.58)

- [x] Missões do Grupo (entregar, prêmios, caçar na área)
- [x] Copiar/colar configurações entre navegadores
- [x] Pausar se houver outro bot no mesmo personagem
- [x] Chefe do Mundo e Devorador de Mundos
- [x] Gráfico por dia nas estatísticas
- [x] Skins por classe, com prévia

## Ideias guardadas (não fazer por enquanto)

- [ ] **Liberar a aba 🔒 Skins oficiais pelo botão "🎁 Doar presente"** — anotado em 06/12/2026. Hoje a aba só abre com a senha (acesso só do Skavazza), para evitar problema com o jogo por trocar skins pagas por presente. Se um dia for liberar:
  - Em `abrirPresente()`, depois de preencher "Skavazza" na Loja → Presentear, o bot continua olhando a tela enquanto espera (`esperandoPresente()`).
  - Quando o jogo mostrar a mensagem de presente enviado, o bot grava `localStorage['botCalibia.oficiais.ok'] = '1'`, a mesma marca da senha, e avisa "🔓 Obrigado! Skins oficiais liberadas".
  - Ponto fraco: dá para burlar, porque o código é público e a pessoa pode abrir a tela sem concluir o envio. Para confirmar de verdade, combinar com uma lista `skins/doadores.json` no GitHub, lida como a `skins/skins.json`. Na conta Skavazza, o bot avisaria "🎁 presente recebido de Fulano" para você pôr o nome na lista. Depois de alguns dias, a aba só continuaria liberada para quem estivesse nela.
