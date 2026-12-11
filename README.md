# Bot Calibia

Automação para o jogo de navegador [Calibia](https://calibia.com.br). Abre baús, vende equipamentos e espólios, faz as chaves das masmorras, entra nas masmorras, cuida dos contratos de chefes do Tom e mostra as suas Conquistas. Tudo isso a partir de um painel flutuante e de janelas próprias, desenhados com as imagens do próprio jogo.

> ⚠️ Projeto pessoal e não oficial, sem ligação com o Calibia. Automatizar o jogo pode ir contra as regras dele. **Use por sua conta e risco.**

## Instalação

### Tampermonkey (recomendado)

1. Instale a extensão [Tampermonkey](https://www.tampermonkey.net/) no seu navegador.
2. Abra **[bot_calibia.user.js](https://raw.githubusercontent.com/skavazza/bot_calibia/main/bot_calibia.user.js)**. O Tampermonkey mostra a tela de instalação; clique em **Instalar**.
3. Abra o jogo em `calibia.com.br`. O painel aparece sozinho depois do login.

O script tem endereço de atualização: o Tampermonkey busca as versões novas deste repositório sozinho, uma vez por dia. Para buscar na hora, abra o painel do Tampermonkey e clique em *Verificar atualizações de scripts de usuário*.

> **Já tinha uma versão antiga (até a 1.22) colada no editor?** Ela não sabe de onde se atualizar. Abra o link de instalação acima uma vez e clique em **Reinstalar**: ela é substituída pela versão do GitHub e passa a se atualizar sozinha. Se o link mostrar só o código, use *Painel do Tampermonkey → Utilitários → Importar de URL* com o mesmo link.

### Licença: 5 dias de teste

O bot funciona completo por **5 dias** a partir da primeira vez que abre. Depois disso ele mostra a tela de doação: faça um Pix de **R$ 68,00** (QR code e *Pix copia e cola* na própria tela) e mande o comprovante com o **código do pedido** pelo WhatsApp que aparece ali. Você recebe um **código de liberação**: cole na tela e clique em **Ativar**. O código vale para todos os heróis da sua conta do jogo. Sem o código, o bot fica desligado.

**Primeira vez:** o bot começa só **abrindo baús**. Todo o resto (venda, espólios, coleção, chaves, masmorras, contratos, equipar, poções, recompensa diária, tarefas do dia, Grupo e Chefe do Mundo) vem desligado: ligue no painel e em ⚙️ só o que combina com o seu objetivo. Quem já usava o bot antes da versão 1.76 continua com o que tinha.

**Vários personagens:** as escolhas, configurações e contadores ficam salvos **por personagem** (o nome aparece no topo do painel). Na primeira vez de um personagem novo, o bot copia as configurações que já existiam no navegador, mas não a área de caça, o contrato, as chaves e as masmorras, que são de cada herói. Se você trocar de personagem sem recarregar a página, o bot para e pede para recarregar (F5).

## O painel principal

| Seção | O que faz |
|---|---|
| 🎁 **Baús** | Abre os baús da mochila assim que aparecem e conta quantos abriu. A cada minuto, pergunta ao servidor do jogo se há baús e só abre a Mochila quando há, sem tirar você da tela à toa. Embaixo do botão ficam os baús do jogo (Madeira/Espólios, Verde/Itens, Dourado/Gema, Azul/Lendário, Roxo, Vermelho, Cristal e Cósmico): os desmarcados ficam fechados na mochila. Com algum desmarcado, o bot abre os marcados pela mesma chamada da tela do baú, um tipo por vez, sem ir à Mochila. |
| 🧩 **Módulos** | Uma linha para cada módulo (Chaves, Masmorras, Contratos e Conquistas), com chave **ON/OFF**, um resumo, o tempo até a próxima ação e o botão **⧉**, que abre a janela dele. Logo abaixo ficam a **área de caça** lembrada pelo bot e o **motivo da caça agora** (contrato, tarefa do dia, Bestiário ou a sua área). |
| 💰 **Venda de equipamentos** | Vende ao Comerciante o que o jogo marca como *Pior que o seu* ou *Não é da sua classe*, e mostra os espaços ocupados da mochila. A venda vai direto pelo servidor (a mesma chamada da tela do Comerciante), sem abrir a tela dele. O tipo (arma, escudo, aljava, livro), a classe e o nível de cada item, usados para guardar os itens da Chave, vêm da lista de itens do próprio jogo, não do texto da tela. |
| 🦴 **Espólios pro Tom** | Vende ao Tom os espólios das raridades marcadas (Comum, Incomum ou Raro) e conta as Marcas recebidas. A venda vai direto pelo servidor (a mesma chamada da tela do Tom); a raridade vem da lista de itens do jogo, e os protegidos (lista *nunca vende*, contrato do chefe, entregas do Grupo e espólios das Chaves) são conferidos pelo id e pelo nome do jogo. Os espólios das receitas de **todas** as masmorras ficam sempre guardados (não são vendidos nem doados à coleção), com o módulo Chaves ligado ou não; se o bot não conseguir ler as receitas, não vende naquela vez. Se o jogo mudar e o bot não achar esses dados, vende pela tela, como antes. |
| 🏆 **Coleção do Tom** | Doa à coleção os espólios que ela ainda aceita. Doa antes de vender, para a venda não levar o que falta. |

O painel pode ser arrastado pela barra de título e minimizado no **–**. No topo ficam também:

- **⏸️ / ▶️ Pausar tudo**: nenhuma tarefa nova começa até você retomar (a que estiver em andamento termina). O topo do painel fica vermelho enquanto está pausado.
- **📜 Histórico**: o ícone 📜 no topo do painel (ou um clique na linha de status) abre as últimas 50 mensagens do bot, com a hora, a mais nova em cima. Mensagens repetidas aparecem uma vez só, com ×N. Ficam guardadas neste navegador por herói, mesmo depois de recarregar, e o 📋 copia tudo (bom para mandar quando algo travar).
- **ℹ️ Informações**: o ícone ℹ️ no topo do painel abre uma janela com o ouro do herói, as coroas da conta, quanto tempo de VIP ainda resta (lidos pelas consultas do jogo, a cada 30 s com a janela aberta), a área de caça, para que o bot está caçando, o evento, o Chefe do Mundo e os jogadores online.
- **📊 Estatísticas**: uma tabela com o que o bot fez em cada dia (baús, itens e ouro, espólios e Marcas, masmorras vencidas/perdidas, chefes, chaves) e o XP/h e ouro/h da caça atual, lidos do jogo. Guarda até 30 dias.
- **⚙️ Configurações**: intervalos, limites, horário de funcionamento, reação a derrotas, notificações e backup (veja abaixo).

## Ícones e janelas dedicadas
**Barra dos ícones:** todos os ícones do bot (Tom, Conquistas, Masmorras, Chaves, Chefes, Acompanhamento, Chat, Ancião, Mercado, Guarda-roupa) ficam juntos numa barra fixa na beirada da tela — à esquerda por padrão. Em ⚙️ → *Barra dos ícones* escolha Esquerda, Direita, Em cima, Embaixo ou *Solto* (cada ícone onde você arrastar, como antes). Na mesma aba (🖥️ Tela) dá para desligar **Mostrar a barra de ícones** (some com todos) ou desmarcar, em **Ícones na barra**, só os que você não usa.

**👘 Guarda-roupa:** o ícone **Guarda** abre o Guarda-roupa do Ferreiro numa janela, pelas mesmas consultas da tela do jogo. **Da mochila:** as peças da mochila que viram aparência (juntando as com + e ★), com a coleção da conta ("1 de 433"), quantas você tem e **Entregar**, com a quantidade (−, +, máx.). **Em andamento:** todas as coleções começadas na conta, com o que falta. **Para decidir:** as aparências que chegaram (do Converter, do Mercado e da Loja), com **Guardar** e **Vender no Mercado** (abre a tela do item no Mercado do bot). **Guardadas:** as aparências da sua classe, com **Usar** e **Tirar**, e embaixo o que o herói está vestindo agora. Entregar, guardar, levar para vender, usar e tirar sempre pedem confirmação dentro da janela; entregar e guardar não têm volta. Quantas cópias uma coleção pede vem da mesma conta do jogo. **Entregar sozinho:** marque a caixa numa coleção (em Da mochila ou Em andamento) e, na hora de vender, as cópias dessa peça que iriam ao Comerciante vão para a coleção, até completar. Só entram as que o bot já ia vender: se a mochila tem uma cópia com + ou ★, travada ou guardada (Chave, Ferreiro, "nunca vende"), o bot não mexe nessa peça. Não entrega na masmorra nem abaixo do nível 30.

**🏪 Mercado:** o ícone **Mercado** abre uma janela que usa só a API do Mercado do jogo, sem abrir telas. Em cima ficam o seu ouro, **🧾 Minhas ofertas** (suas ofertas e pedidos, com **Cancelar**) e **📢 Anúncios do chat**. Embaixo da busca, uma linha de categorias como no jogo, com as mesmas imagens da lista do Mercado do jogo: **Todos**, **Para você** (itens da sua classe do seu nível de itens e dos 2 seguintes), **Equipamentos**, **Gemas**, **Fragmentos**, **Espólios** e **🎒 Mochila** (o que você tem para vender, sem poções nem travados, com o preço sugerido). A lista mostra cada item uma vez, com a oferta mais barata, quantos estão à venda e quanto pagam os pedidos (*pedem até…*); em verde, os que você tem e alguém está pedindo. Os **filtros** **Nível**, **Classe**, **Selado** e **Do Tom** valem em todas as categorias, e o ✕ limpa todos. Buscando pelo nome aparecem também itens que ninguém vende nem pede, para você criar um pedido. **Tela do item:** tocando num item, uma tela só mostra tudo dele: a imagem, o tipo, quantos você tem e o **preço sugerido**; **À venda**, da oferta mais barata para a mais cara, com **Comprar**; e **Pedidos de compra**, de quem paga mais para quem paga menos, com **Vender** (se você tiver o item). Embaixo, sempre à vista, **＋ Criar anúncio (vender)** e **＋ Criar pedido (comprar)**. No pedido, o ouro sai na hora e fica guardado até alguém vender; se já houver oferta pelo seu preço ou menos, a confirmação avisa quantos chegam na hora (pelo preço da oferta, e a diferença volta). Equipamento se pede um por vez. No pedido e no anúncio aparece a **faixa de preço que o jogo aceita** ("De 885 a 5.307 de ouro cada · sugerido: 2.250"), com os botões **Mínimo**, **Sugerido** e **Máximo**; o bot calcula a faixa com a mesma conta do jogo e não deixa confirmar fora dela. Equipamento se pede um por vez. No anúncio, a confirmação avisa quantos vendem na hora para os pedidos e que o item anunciado não volta para a mochila. Comprar, vender, anunciar, pedir e cancelar sempre pedem confirmação numa caixa dentro da janela, no visual do jogo, com a quantidade (−, +, máx.) e o preço; Enter confirma e Esc cancela. **Atributos e comparação:** na tela de um equipamento aparece a ficha como no jogo — **O seu × Este**, com os atributos, a diferença de cada um (verde melhor, vermelho pior), os requisitos de classe e nível e o aviso **▲ Melhor que o seu**, **▼ Pior que o seu**, **= Igual ao seu**, **Não é da sua classe** ou **Precisa do nível N**. Os atributos são calculados pelas próprias funções do jogo. Cada oferta e pedido mostra há quanto tempo foi criado e quando vence ("criado há 2 dias · vence em 28 dias"; ofertas à venda não vencem), e os de outro personagem da sua conta aparecem marcados **da sua conta**. O jogo não informa o nome de quem vende ou pede, e manda só parte das ofertas de cada item quando há muitas.

**💎 Encanto no ℹ️:** a janela de informações mostra em que área (e chefe) os encantos estão valendo, com ✓ quando bate com a área onde você está caçando e com o contrato ativo, ou ⚠️ e onde deveria estar.

**Ancião:** o ícone **Ancião** (na barra) abre uma janela no visual da tela do Ancião do jogo — o título com o seu ouro, a faixa do Ancião (que avisa quando há pontos livres) e os cartões **Magias**, **Talentos**, **Domínio** e **Encantos**, cada um com os pontos (fica verde quando há pontos livres). Tocar num cartão abre, na própria janela, a tela dele como no jogo: pontos livres e usados, as categorias com os ícones do jogo (Ataque, Defesa, Caçada…) e a lista das opções com ícone e quantos pontos têm (e o limite, no Domínio). Tocar numa opção mostra embaixo o que ela faz (o texto do próprio jogo) e os botões **−1** e **Pôr +1 ponto**; tirar pode custar ouro e pede confirmação. Em **Encantos** aparecem também a barra do próximo ponto, de onde ela enche (Bestiário, Coleção, Chefes) e a área e o chefe escolhidos. Em **Magias**, as magias aprendidas com os ícones e a maestria. Missões, Guia do Ancião, trilhas, redefinir e trocar área ou chefe: **Abrir o Ancião no jogo**. Tudo vem da API do jogo, sem abrir telas, e se atualiza sozinho a cada minuto (↻ lê na hora).


Cada ícone redondo pode ser arrastado para onde você quiser e abre a sua janela. Uma janela por vez (Tom, Chefes, Chaves, Masmorras, Conquistas, Área, Skins…) abre em *picture-in-picture*, separada e por cima de tudo, quando o navegador permite; as outras flutuam dentro da página. Para nenhuma abrir separada, marque **🪟 Janelas sempre dentro da página** em ⚙️ → 🖥️ Tela.

- **Tom**: abre o Tom no jogo e vira **↩ Voltar** para retornar à tela anterior. A janela do Tom lê tudo da API do jogo, sem abrir telas: Marcas, espólios na mochila, contrato, os **procurados pelo Tom** (com quanto você tem de cada um e quando trocam) e as **chaves de todas as masmorras** (quantas na mochila · itens entregues). Relê sozinha a cada 30 s com a janela aberta; ↻ lê na hora. Os atalhos para vender, entregar, doar, contrato e masmorra continuam lá. **Visual do jogo:** a janela usa as próprias peças da tela do Tom do jogo — o título com as Marcas, o Tom com o balão (que mostra o que o bot está fazendo), os **Procurados da semana** com as imagens dos itens (e quantos você tem) e os cartões de serviço em *Espólios* (Vender espólios, Doar à coleção), *Encomendas* (Contrato de chefe, Entrar na masmorra, Entregar chave e a lista das chaves) e *No jogo* (Abrir o Tom no jogo). Arraste pelo título; puxe a borda para mudar a largura, e ela lembra a posição. **Entregar uma chave só:** na lista das chaves (em *Encomendas*), toque numa chave para o bot entregar ao Tom os espólios dela, mesmo que ela não esteja marcada no painel; as que têm algo na mochila para entregar aparecem com **📦 entregar**. **Escolher o que vender ou doar:** tocar em *Vender espólios* ou *Doar à coleção* abre, na própria janela, a lista dos espólios da mochila como na tela do jogo — imagem, raridade, quantos você tem, quantas Marcas vale cada um (×2 nos procurados) ou quanto a coleção ainda aceita. Filtre por raridade (**Todos**, **Comuns**, **Incomuns**, **Raros**), toque nas linhas para marcar ou use **Marcar os comuns**, **Marcar todos** ou **🤖 Como o bot** (o que o bot faria sozinho: na venda, as raridades marcadas no painel; sem os protegidos). Os que o bot guarda (protegidos, contrato, Grupo, chaves) aparecem com **🛡️ o bot guarda**. Embaixo, **Vender N · M Marcas** ou **Doar N** pede confirmação e avisa se há incomuns, raros ou guardados marcados. Vende e doa pelas mesmas chamadas do jogo, sem abrir telas.
- **Chefes** (Contratos): lista os chefes do Tom liberados para o seu nível, com retrato, área, nível de luta e situação. Marque **fazer** nos que o bot deve fazer em rodízio. Com ⚙️ → *Sempre fazer o Chefe do dia* (ligado por padrão), o *Chefe do dia* vem primeiro mesmo sem estar marcado; desligado, o bot só faz os marcados. O bot aceita o contrato, caça na área certa, entrega os espólios, luta e volta para a sua área de caça.
- **Chaves** (das masmorras): lista as chaves que o Tom faz, com quantidade na mochila e progresso da próxima. Marque **fazer** nas chaves que o bot deve montar.
- **Masmorras**: lista as masmorras liberadas, com imagem, nível, vitórias, selos e chaves. Escolha a **dificuldade** de cada uma e marque **fazer**. O bot entra nas marcadas em rodízio e pula as que estão sem chave ou acima do seu nível. Quando um modo já deu todo o Domínio, ele sobe sozinho para o próximo.
- **Acompanhamento**: tudo o que você começou e o jogo acompanha na caça (contratos de chefe, chaves das masmorras, mascote do Tom, Bestiário…), **não só os 3 do canto**, com imagem, barra de progresso, a marca *no canto da caça* e uma **previsão de término** pelo ritmo atual. Com a janela aberta, relê a cada 15 min (ajustável em ⚙️ → Intervalos). O ícone mostra o % do item mais perto de terminar. Clique numa linha para abrir aquilo no jogo.
- **Chat**: o *Chat de todos* do jogo numa janela separada (no Chrome, uma janela própria por cima de tudo). Mostra as mensagens com rosto, nível e título, as suas em verde, e destaca quando alguém escreve **@seu nome** (com notificação, se ligada). Escreva no campo de baixo para mandar pelo jogo; clique num nome para responder com @. O ícone mostra quantas mensagens novas chegaram. **Chat do jogo fixo na tela:** com os quadros separados (jogo largo), o chat original do jogo fica sempre aberto na coluna da esquerda, embaixo do lugar, em todas as abas — o jogo fecha o chat ao trocar de aba e o bot reabre. Se você fechar no ✕ (ou no 💬), ele fica fechado até você abrir de novo. Desligue em ⚙️ → *Chat do jogo fixo na tela*. O **📌** fixa a janela dentro da página, no lugar onde você deixou: ela não arrasta mais e **reabre sozinha no mesmo lugar** quando o jogo carrega (clique de novo para soltar). As janelas do bot lembram a posição e o tamanho (puxe o canto para redimensionar). **📢 Anúncios:** o botão *Anúncios do chat* da janela do Mercado mostra os anúncios do Mercado feitos no chat — quem anunciou, o item com imagem, se **vende** ou **procura**, o preço e a quantidade (e o texto, se houver). Eles chegam pela conexão ao vivo do jogo. **Conexão ao vivo:** a janela escuta a própria conexão de chat que o jogo abre (`/api/v1/chat/ao-vivo`) — sem abrir outra, porque o servidor só aceita uma por herói — e manda as suas mensagens por ela, sem mexer na tela. Se o jogo ainda não abriu essa conexão (ela existe com o chat aberto ou na aba Caça), o bot faz como antes: abre o chat do jogo escondido, e a cena da caça continua aparecendo.
- **Conquistas**: três abas. **✨ Resumo** mostra os Pontos de Encanto, os 5 próximos troféus do **Bestiário** (os monstros da área onde você está caçando aparecem primeiro) e da **Coleção de espólios**, e todos os grupos de Conquistas com barra de progresso. **🐾 Bestiário** e **🧺 Coleção** mostram a lista inteira, separada por área, com quantos troféus de ouro, prata e bronze você tem, filtros (*Em andamento*, *Na mochila*, *Sem troféu*, *Completos*, *Todos*) e busca pelo nome ou pela área. A Coleção é calculada com os dados do próprio jogo, sem abrir telas e sem precisar de *Caçar para completar a Coleção*: os espólios de cada área (e o prêmio de cada chefe), a meta de cada troféu, o que você já doou e o que está na mochila (a parte verde da barra é o que daria para doar agora). O botão **Escolher o que doar** abre a escolha da janela do Tom. Clicando em uma linha, ela abre no jogo. **Atualizar sozinho** relê tudo a cada 30 minutos.

## Regras de segurança da venda

Por padrão, o bot nunca vende:

- itens **travados** ou **selados**;
- itens com **+** (aprimorados) ou **★** (grau), a não ser que **Com +** / **Com ★** estejam marcados (ou que o anúncio no Mercado esteja ligado: aí eles vão para o Mercado);
- itens da sua classe que o jogo não marca como piores, a não ser que **"Da minha classe, mesmo não marcados como piores"** esteja marcado. Mesmo com essa opção, os marcados como *Melhor* nunca são vendidos;
- os itens de classe (arma, escudo, aljava ou livro, nível 10+) que a Chave do Deserto pede: guarda os de menor nível, 2 por classe, a não ser que **"Vender também os itens da Chave"** esteja marcado;
- os espólios protegidos (`Moeda de Escaravelho`) e os que o contrato de chefe em andamento ainda pede.

Antes de confirmar qualquer venda ou doação, o bot confere se só os itens certos ficaram marcados: a quantidade e o nome de cada linha marcada (com + e ★). Se não bater, ele cancela e diz no status o que veio a mais ou faltou.

## Comportamento

- O bot faz **uma tarefa por vez** e espera a anterior acabar.
- Ele não mexe em nada durante uma luta.
- Depois de cada tarefa, volta para a aba onde você estava e retoma a caça na sua área.
- **Menos troca de tela:** o que dá para saber sem abrir tela, o bot pergunta ao servidor do jogo, com as mesmas consultas de leitura que o próprio jogo faz. Assim ele sabe se há baús, se a recompensa diária está disponível, qual é a tarefa de caça do dia, o andamento do Grupo, a sala e a preparação do Chefe do Mundo e se há evento no Menu. Só abre a tela quando há algo a fazer: abrir baús, pegar a diária, entregar ou receber no Grupo (ou a cada 3 h) e atacar o Devorador (ou uma vez por dia, para os prêmios). Nas **Chaves**, a entrega ao Tom vai direto pelo servidor (a mesma chamada do botão Entregar da tela da chave), e só quando há na mochila algo que a próxima chave ainda pede (ou quando ela pede item de classe, como a Chave do Deserto, porque aí é o Tom que escolhe). Nas **Masmorras**, o bot pergunta ao servidor se dá para entrar em cada modo (sem chave, sem Marcas, modo travado ou Domínio completo vêm como motivo, e ele sobe ou desce de modo sozinho), entra pela mesma chamada do botão Entrar e sabe se venceu pelo contador de vitórias do jogo. Nos **Contratos**, a lista de chefes vem dos dados do jogo e da ficha do herói: aceitar, entregar os espólios e lutar com o chefe são as chamadas dos botões do Tom, sem abrir a tela. A **troca de área de caça** também vai pelo servidor (sai da caça e começa na área nova, como o botão *Trocar para esta área*). As janelas de Chaves e Chefes se atualizam pelo servidor ao abrir. Em todos esses, se o jogo mudar e o bot não achar os dados, ele usa a tela como antes. Na **Coleção**, depois de cada visita o bot guarda quais espólios ela aceitou e só volta ao Tom quando aparece na mochila um desses (ou um que ele nunca viu), e confere na tela pelo menos a cada 6 h. Nas **Conquistas**, o "quanto tem" de cada monstro e os Pontos de Encanto vêm do servidor. As metas o servidor não manda, mas o jogo as calcula de um número fixo por monstro (a meta do bronze) vezes o peso da etapa (bronze 1, prata 1,5, ouro 2,5, lidos do próprio jogo): com a meta que a tela mostrou uma vez, o bot calcula sozinho as próximas quando um troféu sobe. A tela só abre na primeira leitura, quando aparece um monstro novo (no máximo uma vez por dia) ou no ↻ da janela — é também no ↻ que os Títulos, Medalhas e Selos são relidos. Com *Caçar para completar a Coleção*, vale o mesmo para os troféus da Coleção: o doado e o que está na mochila vêm do servidor. Se a consulta falhar, ele lê a tela como antes.
- Se não conseguir voltar a caçar, tenta de novo com espera crescente (1, 2, 4… até 10 minutos), em vez de ficar preso tentando.

## Configuração

> As configurações abrem numa **janela própria** (botão ⚙️ do painel), em abas: ⚙️ Geral, 🎯 Caça e missões, 💰 Venda e Mercado, ⚒️ Equipamento, ⚔️ Masmorras e chefes, 🖥️ Tela, 💾 Backup e 🖼️ Imagens do jogo — com uma busca 🔎 para achar qualquer opção. Passe o mouse no nome sublinhado para ver a explicação.
>
> A aba **🖼️ Imagens do jogo** lista as imagens que o jogo usa (itens, monstros, cenários, baús, cidade, interface, heróis…), juntando as já carregadas na página, os caminhos do código do jogo, os itens da ficha do jogo e os monstros e cenários do catálogo. Dá para procurar pelo nome do item ou monstro (ex.: *espada*), filtrar por pasta, clicar numa imagem para ver a **prévia** grande (tamanho em pixels, peso do arquivo, zoom Caber/1×/2×/4×, fundo xadrez, escuro ou claro para ver a transparência, ← → para passar e Esc para fechar), baixar uma pelo ⬇ do canto ou pela prévia, baixar todas as da lista filtrada (o botão pede confirmação com um segundo clique) ou copiar os links. As que não existem no servidor somem da lista sozinhas. No filtro **✨ Skins** (ou buscando *skin*) ficam as imagens das skins, que o jogo monta na hora e por isso não aparecem no código: os visuais do herói (corpo e rosto, de cada classe e sexo), os mascotes (inclusive as animações de voo e golpe), as armas animadas do Guarda-roupa, as peças do Conjunto Astral, as ultimates e as molduras. O bot monta os caminhos pelas listas das Skins oficiais e confere no servidor quais existem.

Tudo pode ser ajustado na engrenagem **⚙️** do painel, e as escolhas ficam salvas no navegador:

- **Intervalos** de cada tarefa e da checagem de baús.
- **Limites**: itens guardados para a Chave, chaves de masmorra em reserva, tempo máximo de luta e espólios que nunca são vendidos.
- **Funcionamento**: só funcionar num horário (ex.: das 08:00 às 23:00, também vale horário que vira a noite) e voltar a caçar se o herói ficar 2 minutos parado na cidade.
- **Derrota em masmorra**: descer um nível de dificuldade e/ou pular aquela masmorra por um tempo (padrão: 120 min), em vez de gastar outra chave.
- **Tela do jogo** (⚙️ → 🖥️): no computador, deixar o jogo **mais largo** — *Larga*, *Ampla* ou *Tela cheia* — com o mesmo tamanho de letra. Com **Separar os quadros** (ligado), o personagem, o lugar e o menu ficam numa coluna à esquerda e os quadros de cada tela aparecem lado a lado, em vez de empilhados; na caça, a cena fica grande à esquerda e o quadro de tempo/EXP à direita. A separação vale nas larguras *Ampla* e *Tela cheia* quando a janela é bem mais larga que alta; em *Larga* ou em janela estreita, o bot só alarga o jogo. *Celular* deixa como o jogo vem.
- **Equipamento**: equipar sozinho o que o jogo marca como *Melhor que o seu* — na hora, quando sai de um baú (botão Equipar da abertura), e na rodada de venda. O item trocado volta para a mochila e segue as regras de venda (selados nunca são vendidos). Desligado por padrão. **💍 Equipar anéis, amuletos e acessórios** (ligado por padrão): o jogo não compara anéis, amuletos, brincos, talismãs, braceletes e cintos, então nunca os marca como melhores; o bot põe no lugar vazio, ou no lugar de um de nível menor, a peça da mochila de nível mais alto que o herói já pode usar (anéis do Tom, amuletos das masmorras; brincos, talismãs, braceletes e cintos a partir do nível 40). Entre peças do mesmo nível ele não troca a que já está equipada. Roda na rodada de venda, fora da masmorra. O bot nunca vende essas peças.
- **Mercado**: anunciar no Mercado, pelo preço sugerido, os equipamentos com **+** e **★** que o jogo marca como piores ou de outra classe (rendem muito mais que no Comerciante). Só anuncia se o Mercado pagar pelo menos 2× o Comerciante, nunca anuncia selados, travados ou guardados para a Chave e deixa 2 vagas de oferta livres para você. As ofertas que **o bot** anunciou e ficam paradas (48 h sem vender e sem ser "a próxima a vender") têm o preço baixado 10% de cada vez, nunca abaixo do mínimo do jogo nem de 2× o Comerciante; as ofertas que você mesmo anunciou nunca são mexidas. Desligado por padrão: o item anunciado sai da mochila e não volta (taxa de 2% ao anunciar).
- **Ferreiro**: *desmanchar* as sobras de nível 30+ em fragmentos (que sobem o ★ do seu equipamento) e/ou *forjar* 8 sobras do mesmo nível em 1 item do nível seguinte para a sua classe. Sobra é item sem + e ★ que o jogo marca como pior ou de outra classe; o bot nunca usa itens com + ou ★, melhores que os seus, travados, selados ou guardados para a Chave. Com essas opções, as sobras ficam guardadas (não vão ao Comerciante) até a oficina usar, a não ser que a mochila esteja apertada ou o item seja de nível muito abaixo do seu. Desligado por padrão.
- **Dia a dia**: pegar a recompensa diária no Menu; fazer as tarefas do dia do tipo *"Cace N min em X"* (o bot vai caçar lá até completar e depois volta); caçar para completar o **Bestiário** (opcional: sem contrato nem tarefa, caça onde falta menos para o próximo troféu); caçar para completar a **Coleção de espólios** (opcional, igual ao Bestiário, mas olhando os troféus da Coleção: conta o que já está na mochila, liga junto a doação para a Coleção e, se a venda de espólios estiver ligada, avisa e oferece desligá-la; com os dois marcados, vence a área mais perto de um troféu); e avisar e antecipar a venda quando a mochila estiver quase cheia. **Mochila cheia e baús para trás:** o bot lê os espaços da mochila pelo servidor (mesmo caçando, sem abrir a Mochila) e mostra no painel em *Espaços na mochila*. Cada tipo de item ocupa 1 espaço e, com a mochila cheia, o baú que cai **fica para trás**. Se a venda de espólios estiver desligada, o aviso de mochila quase cheia diz que é isso que vai fazer perder baús. Quando baús ficam para trás, o painel mostra *🎁 N baús para trás* e o bot avisa o que tem dentro e o prazo; o jogo só devolve comprando linhas na mochila com Coroas, e o bot **não compra**.
- **Notificações do sistema**: chefe vencido ou perdido, derrota em masmorra, erro repetido, jogo fora do ar (sessão encerrada) e evento aberto no Menu (ex.: Natal). O painel também mostra o próximo evento. O navegador pede permissão na primeira vez.
- **Backup**: *exportar* baixa um arquivo `.json` (e copia o texto) com configurações, escolhas e contadores; *importar* cola esse texto em outro navegador.

Os valores padrão ficam no objeto `CONFIG`, no começo do script:

| Opção | Padrão | Para quê |
|---|---|---|
| `vendaACadaMin` | 10 | intervalo da venda de equipamentos |
| `chavesGuardar` | 5 | 🗝️ Com o bot de Chaves ligado: quando já tiver esta quantidade de chaves de uma masmorra na mochila, para de caçar o espólio dela e volta para a área de sempre; quando as chaves forem gastas e ficarem abaixo disso, volta a caçar para ela. As entregas ao Tom continuam. 0 = sem limite. |
| `chaveACadaMin` | 5 | intervalo das entregas de chave ao Tom. Com o bot de **Chaves** ligado, ele também **caça onde cai o espólio que falta** para a próxima chave das masmorras marcadas (ex.: falta Chifre de Minotauro → Fortaleza dos Minotauros), e não volta para a área de antes. Se o herói estiver parado na cidade há mais de 2 min, ele sai e vai caçar lá (mesmo com *voltar a caçar se ficar parado na cidade* desligado). Prioridade da área: sua escolha manual > contrato do chefe > (🗝️ chave > tarefa do dia > Grupo > Bestiário/Coleção, nessa ordem por padrão) > área do nível. A ordem do meio dá para mudar em ⚙️ → 🎯 Caça e missões → **🎯 Ordem das áreas de caça** (`ordemAreas`), com o ▲ de cada item. A área de cada espólio vem da Coleção (Conquistas) ou da tela da chave no Tom; áreas acima do seu nível ficam de fora. Peças de classe (os 3 equipamentos da Chave do Deserto) caem em qualquer área e já ficam guardadas pela reserva da venda (`reservaPorClasse`); espólios que não caem na caça são o prêmio de uma masmorra (Selo do Deserto → Masmorra do Deserto, Pedra das Almas → Masmorra dos Lamentos, Ficha do Lorde Vampiro → Ruínas de Noctária): com o bot de **Masmorras** também ligado e essa masmorra marcada nele, ela passa na frente do rodízio enquanto a chave pedir o espólio. Os espólios dessas chaves não são vendidos nem doados à Coleção enquanto o bot de Chaves estiver ligado. |
| `espolioACadaMin` | 15 | intervalo da venda de espólios |
| `colecaoACadaMin` | 15 | intervalo das doações à coleção |
| `masmorraACadaMin` | 10 | intervalo das tentativas de entrar em masmorra |
| `contratoACadaMin` | 5 | intervalo das checagens de contrato |
| `chefeDoDia` | true | ⭐ faz sempre o Chefe do dia primeiro, mesmo sem marcar **fazer** nele |
| `conquistasACadaMin` | 30 | intervalo do "Atualizar sozinho" das Conquistas |
| `acompanharACadaMin` | 15 | releitura do Acompanhamento (com a janela aberta) |
| `reservaPorClasse` | 2 | itens de classe guardados para a Chave do Deserto |
| `chavesDeReserva` | 0 | chaves de masmorra que o bot não gasta |
| `espoliosProtegidos` | Moeda de Escaravelho | Itens e espólios que o bot **nunca** vende (Comerciante, Tom, Mercado, doação, Ferreiro). Também dá para marcar no jogo: abra o item na Mochila e clique em **🛡️ Bot pode vender** → vira **🛡️ O bot nunca vende** (clique de novo para soltar). |
| `skinHeroi` | original | 🧙 Skin do seu herói (caçada, retrato, tela do Herói) — só na sua tela. Escolha no ícone **Skins** da barra ou em ⚙️ → *Escolher…*. Padrão: original do jogo. |
| `comprarPocoes` | false | 🧪 Compra poções no Comerciante para manter a quantidade abaixo na mochila: a cada hora, ou na hora se a barra da caça mostrar menos de 1/4. Compra pelo servidor (a mesma chamada da loja), sem sair da caça; se não der, compra pela tela. Confere o custo antes de comprar. Não compra dentro de masmorra. |
| `pocoesVida` | 100 | Quantas poções de vida manter (0 = não compra). |
| `pocoesMana` | 100 | Quantas poções de mana manter (0 = não compra). |
| `pocaoTipo` | normal | *normal* ou *forte* (se a forte ainda estiver trancada para o seu nível, compra a normal). |
| `passeBatalha` | true | 🎁 Passe de batalha da temporada (Grande Feira, Natal… o nome muda a cada temporada): a cada 3 min pergunta ao servidor e abre os baús prontos (da caça e das tarefas) e pega os prêmios grátis dos marcos alcançados. Usa as mesmas chamadas da tela do passe, sem sair da caça. **Nunca compra o passe nem fichas** (gasta coroas). Quando pega um prêmio, o status e uma notificação (com *Avisos* ligado) dizem o que foi: kit, gema, dias de VIP, aparência, mascote… |
| `pararHpPct` | 20 | ❤️ Segurança: durante a caça, se a vida do herói cair até esta % o bot clica em **Parar**, avisa e não volta a caçar enquanto a vida não se recuperar. 0 = desliga. Fora das masmorras e lutas. |
| `voltarHpPct` | 90 | ❤️ Depois de parar por vida baixa, volta para a área de caça quando a vida chegar a esta %. Na cidade a vida sobe devagar (uns 3 pontos a cada 10 s no nível 11). Se você voltar a caçar na mão com a vida acima do limite, o bot respeita. |
| `missaoGrupo` | false | 👥 Missões do Grupo: entrega os espólios/peças que já tem, recebe os prêmios do dia e caça na área das missões (depois do contrato e da tarefa do dia). Os espólios das entregas não são vendidos. |
| `grupoACadaMin` | 30 | De quanto em quanto tempo olha o Grupo. |
| `chefeMundo` | false | 🌍 Acompanha o Chefe do Mundo (chefe da semana, sua sala, preparação) no painel e avisa no fim de semana se faltar sala/heróis antes da trava (domingo 20h). |
| `devoradorAtacar` | false | 🌍 Devorador de Mundos: faz o ataque do dia e pega o prêmio. |
| `vigiarOutroBot` | true | 🤖 Pausa se outro bot estiver no mesmo personagem (outra aba do navegador, ou o herói muda de lugar sem este bot e sem você). |
| `lutaMaxMin` | 25 | tempo máximo esperando uma luta acabar |
| `horarioAtivo` / `horarioInicio` / `horarioFim` | não / 08:00 / 23:00 | horário de funcionamento |
| `cacarSempre` | não | volta a caçar se ficar parado na cidade |
| `descerAposDerrota` / `pausaAposDerrotaMin` | sim / 120 | reação a derrota em masmorra |
| `notificar` | não | notificações do sistema |
| `anunciarMercado` / `mercadoFator` / `mercadoVagasLivres` | não / 2 / 2 | anúncio automático no Mercado |
| `mercadoBaixarHoras` / `mercadoBaixarPct` | 48 / 10 | baixar o preço das ofertas paradas do bot |
| `equiparMelhor` | não | equipar itens melhores |
| `larguraJogo` / `separarQuadros` | celular / sim | largura do jogo no computador e quadros lado a lado |
| `desmancharSobras` / `forjarSobras` | não / não | Ferreiro: desmanchar e forjar sobras |
| `resgatarDiaria` / `missaoDeCaca` | não / não | recompensa diária e tarefas de caça do dia |
| `cacarBestiario` | não | caçar para completar o Bestiário |
| `cacarColecao` | não | caçar para completar a Coleção de espólios (liga a doação para a Coleção e avisa se a venda de espólios estiver ligada) |
| `encantoArea` | não | 💎 troca a área do encanto (Ancião) para a área onde o herói está caçando há 1 min, escolhida pelo bot ou por você. Cada troca custa ouro e marcas; o bot mostra o custo no status. Não troca sem pontos de encanto usados |
| `encantoChefe` | não | 💎 troca o chefe do encanto para o chefe do contrato ativo no Tom (aceito pelo bot ou por você), antes da luta. Cada troca custa ouro e marcas |
| `areaManualMin` | 120 | Se você mesmo trocar de área de caça, o bot respeita a sua escolha por esse tempo (contrato, tarefa do dia e Bestiário esperam). 0 = desliga. |
| `areaFixa` | (automática) | 📍 Área onde o bot caça quando não está fazendo contrato de chefe, masmorra ou outra tarefa. Escolha no ícone **Área** da barra ou em ⚙️ → Geral → *Onde caçar*. Vazio = a última área onde você caçou. |
| `areaFixaMissoes` | false | Com área escolhida: se marcado, a tarefa do dia, o Grupo e o Bestiário ainda podem levar o herói para outra área. Desmarcado, só o contrato de chefe tira o herói da área escolhida. |
| `areaPorNivel` | false | 🔼 Com a área em Automática: troca sozinho para a área recomendada para o nível do herói (a mais alta cuja faixa *Nv. A a B* já foi alcançada) e avisa quando muda. Também no ícone **Área** → *Pelo nível do herói*. |
| `areaNivelFolga` | 0 | Só passa para uma área nova quando o nível estiver N níveis acima do mínimo dela. |
| `mochilaMinLivres` | 10 | espaços livres que disparam o aviso de mochila cheia |

## Pelo console

Com o bot rodando, o objeto `botCalibia` fica disponível no console:

```js
botCalibia.venderAgora()        // roda a venda agora
await botCalibia.simular()      // mostra o que seria vendido, sem vender
await botCalibia.simularEspolios()
await botCalibia.simularColecao()
botCalibia.parar()              // desliga tudo
botCalibia.destruir()           // desliga e remove o painel e os ícones
```

## Arquivos

| Arquivo | Uso |
|---|---|
| [`bot_calibia.user.js`](bot_calibia.user.js) | versão para Tampermonkey (carrega sozinha e se atualiza pelo GitHub) |
| [`ROADMAP.md`](ROADMAP.md) | ideias de melhoria e o que já foi feito |

### 👥 Grupo, 🌍 Chefe do Mundo e 🤖 outro bot

- **Missões do Grupo:** a cada 30 min o bot abre o Grupo, entrega o que já está na mochila ("Entrega: Cauda de Dragão"), recebe os prêmios e, se houver "Abates de X — Em <área>" ou uma entrega que ainda falta, caça nessa área (o painel mostra *missão do grupo*). Ordem: contrato > tarefa do dia > grupo > Bestiário.
- **Chefe do Mundo:** a luta é no domingo 20h30, no servidor, com a preparação salva até 20h. O painel mostra o chefe da semana, a sua sala e a postura; no sábado/domingo o bot avisa se você estiver sem sala ou com sala incompleta. No **Devorador de Mundos** faz o ataque do dia e pega o prêmio.
- **Outro bot no personagem:** se a mesma conta estiver com o bot em outra aba deste navegador, a aba mais nova pausa. Se o herói trocar de lugar duas vezes sem este bot e sem você mexer (outro navegador/computador), este bot pausa e avisa. Se foi você, é só retomar ▶️.
- **Levar as configurações para outro navegador:** ⚙️ → 💾 *Backup* → **📋 copiar** num navegador e **📥 colar configurações** no outro (mesmo personagem). Contadores e histórico do navegador de destino ficam; *colar tudo* troca também os contadores.
- **Começar do zero:** ⚙️ → 💾 *Backup* → **🧹 apagar tudo e reiniciar** apaga tudo o que o bot guardou neste navegador para o herói aberto (configurações, tarefas ligadas, contadores, histórico, posição das janelas) e recarrega a página; o bot volta como na primeira vez. Os outros heróis não mudam, e nada muda no jogo. Para voltar só as configurações, use **restaurar padrões**. Quem usa o bot pelo Console precisa colar o código de novo depois da recarga.
- **📊 Estatísticas:** gráfico por dia (XP/h, ouro, itens, baús, espólios, marcas, chefes, masmorras) de 7, 14 ou 30 dias, com média e melhor dia.

### 🧙 Skins do herói

O ícone **Skins** (na barra dos ícones) abre a janela — primeiro as skins da classe do seu herói, com 🔍 para ver grande — para escolher como o seu herói aparece **na sua tela**: Original do jogo, Mago roxo (ataque), Mago vermelho e preto, Mago dourado e azul, Cavaleiro carmesim, Arqueiro verde e Mago azul e branco. Cada personagem guarda a sua escolha; o padrão é o desenho original do jogo.

**💍 Anel, amuleto, brincos, talismã, bracelete e cinto:** embaixo das skins, a janela tem uma seção para cada um, com todos os do jogo (os anéis do Tom, do Caçador ao da Fúria Ancestral, os amuletos das masmorras, e os brincos, talismãs, braceletes e cintos). O que você escolher aparece no lugar dele na tela do Herói, como se estivesse equipado, **só na sua tela**. Não muda nada no jogo: os bônus e o que os outros jogadores veem continuam os do que está equipado de verdade. **O equipado de verdade** volta ao normal.

**Adicionar uma skin nova:** coloque a imagem (PNG transparente 380×589, como os desenhos do jogo) e um rosto 128×128 em `skins/`, e acrescente uma linha em `skins/skins.json` (`id`, `nome`, `corpo`, `rosto`). O bot lê essa lista do GitHub, então a skin aparece para todos sem atualizar o bot. As imagens originais ficam em `skins/fontes/`.

Para **criar** skins novas (gerar a imagem com a skill, preparar com `skins/publicar_skin.py` e publicar), siga o passo a passo em [skins/README.md](skins/README.md).

### 🔒 Skins oficiais

A aba **🔒 Skins oficiais** em ⚙️ Configurações é protegida por senha. Depois de liberada, ela deixa escolher qualquer **visual**, **mascote**, **aura**, **ultimate** e **moldura** oficial do jogo para o seu herói, e também as **🛡️ Peças** do **Conjunto Astral** (elmo, armadura, calça, botas, arma e mão secundária da classe do herói, nas peças que ele estiver usando) e a **🗡️ Arma** com as skins animadas do Guarda-roupa (Varinha da Fênix, Varinha do Céu Partido e Cajado da Constelação para mago; Espada da Geada Eterna, Lâmina do Eclipse e Flamberge Ardente para guerreiro; Arco da Aurora Boreal, Arco do Corvo Sombrio e Besta Rúnica dos Anões para arqueiro). A lista mostra só as da classe do herói, e a arma escolhida fica por cima da arma do Conjunto Astral. Como as skins do bot, isso vale **só na sua tela**: nada é comprado nem enviado ao servidor, e os outros jogadores continuam vendo o herói como ele é. A troca aparece em cerca de 1 segundo, porque o bot reconecta a atualização ao vivo da caça. Cada personagem guarda a sua escolha. "voltar tudo para o do jogo" desfaz as escolhas, e "🔒 trancar a aba" pede a senha de novo.

## ☕ Apoie o projeto

Depois dos 5 dias de teste, o Bot Calibia pede uma doação de **R$ 68,00** via Pix para continuar funcionando (veja *Licença: 5 dias de teste*, na Instalação):

- **Chave Pix (aleatória):** `f196b377-9bec-4b13-ac38-20eba505eef7`

O próprio bot mostra de hora em hora um lembrete com o QR Code e o botão *Copiar Pix* (dá para desligar em ⚙️ → *☕ Pedido de doação*). No console: `botCalibia.doacao()` abre o lembrete na hora.

Outra forma de apoiar: adicione o **Skavazza**, criador do bot, à sua lista de amigos no jogo, para poderem trocar presentes. Enquanto ele não estiver na sua lista, o bot mostra um convite uma vez por dia, com um botão que adiciona na hora (dá para desligar em ⚙️ → *🤝 Convite para adicionar Skavazza*). O convite também tem o botão **🎁 Doar presente**: ele abre Loja → Presentear com o Skavazza já procurado; você escolhe o presente e confirma no jogo, e enquanto essa tela estiver aberta (até 15 min) o bot não troca de tela. No console: `botCalibia.amizade()` abre o convite e `botCalibia.presente()` abre o presente.

## Licença

© 2026 Alberto Rodrigues (Skavazza). **Todos os direitos reservados** (veja [LICENSE](LICENSE)). O código fica visível aqui para instalação pelo Tampermonkey, mas não pode ser copiado, modificado, redistribuído nem ter a licença removida sem autorização por escrito do autor. O software é fornecido "como está", sem garantias. Versões publicadas antes da 2.26 continuam sob a licença MIT com que foram distribuídas.

| `mostrarOnline` | true | 👥 Mostra na janela ℹ️ Informações quantos jogadores estão online, quantos estão perto do seu nível (±5) e a sua posição em nível entre os online (mesma consulta pública da página «online» da Wiki do jogo, a cada 5 min). |
