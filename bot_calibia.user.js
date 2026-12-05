// ==UserScript==
// @name         Bot Calibia
// @namespace    bot-calibia
// @license      MIT
// @version      1.52
// @homepageURL  https://github.com/skavazza/bot_calibia
// @updateURL    https://raw.githubusercontent.com/skavazza/bot_calibia/main/bot_calibia.user.js
// @downloadURL  https://raw.githubusercontent.com/skavazza/bot_calibia/main/bot_calibia.user.js
// @description  Abre baús, faz a Chave do Deserto, entra na masmorra, faz o contrato do Chefe do dia e vende equipamentos e espólios.
// @match        https://calibia.com.br/*
// @match        https://www.calibia.com.br/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
//
// Carrega sozinho toda vez que você abre o jogo. O painel lembra o que estava
// ligado, as raridades de espólio e a sua área de caça.

(async () => {
  // espera o jogo carregar (inclusive depois do login)
  while (!document.querySelector('[data-guia="aba-mochila"]')) {
    await new Promise((r) => setTimeout(r, 2000));
  }
  await new Promise((r) => setTimeout(r, 1500));

  (() => {
    // Remove versões anteriores (se colou de novo)
    for (const v of ['botBaus', 'botCalibia']) {
      try { window[v]?.destruir ? window[v].destruir() : window[v]?.parar?.(); } catch {}
    }
    document.getElementById('bot-baus-painel')?.remove();
    document.getElementById('bot-calibia-painel')?.remove();
    document.getElementById('bot-calibia-tom')?.remove();
    document.getElementById('bot-calibia-janela-tom')?.remove();
    document.getElementById('bot-calibia-janela-conq')?.remove(); document.getElementById('bot-calibia-janela-est')?.remove(); document.getElementById('bot-calibia-acomp')?.remove(); document.getElementById('bot-calibia-janela-acomp')?.remove(); document.getElementById('bot-calibia-chat')?.remove(); document.getElementById('bot-calibia-janela-chat')?.remove(); document.getElementById('bot-calibia-chat-oculto')?.remove(); document.getElementById('bot-calibia-tela')?.remove(); document.getElementById('bot-calibia-conquistas')?.remove();
    document.getElementById('bot-calibia-chefes')?.remove();
    document.getElementById('bot-calibia-janela-chefes')?.remove();
    document.getElementById('bot-calibia-chaves')?.remove();
    document.getElementById('bot-calibia-janela-chaves')?.remove();
    document.getElementById('bot-calibia-masmorras')?.remove();
    document.getElementById('bot-calibia-janela-masmorras')?.remove();

    const CONFIG = {
      intervaloMs: 1500,             // ritmo do loop de baús
      checarMochilaACadaMs: 60000,   // passa na mochila mesmo sem badge
      tentativasSemBotao: 4,
      vendaACadaMin: 10,             // de quanto em quanto tempo roda a venda
      chaveACadaMin: 5,              // de quanto em quanto tempo tenta entregar no Tom
      masmorra: 'Masmorra do Deserto',
      reservaPorClasse: 2,           // itens de guerreiro/arqueiro/mago guardados para a chave
      vereditosParaVender: ['detalhe-item__veredito--pior', 'detalhe-item__veredito--classe'],
      espolioACadaMin: 15,           // de quanto em quanto tempo vende espólios ao Tom
      colecaoACadaMin: 15,           // de quanto em quanto tempo doa à coleção do Tom
      espoliosProtegidos: ['Moeda de Escaravelho'], // nunca vende (usada na Chave do Deserto)
      masmorraACadaMin: 10,          // de quanto em quanto tempo tenta entrar na masmorra
      masmorraId: 'masmorra-ankra',  // Masmorra do Deserto
      masmorraDificuldade: 'normal', // normal | dificil | pesadelo
      chavesDeReserva: 0,            // não usa as últimas N chaves
      contratoACadaMin: 5,           // de quanto em quanto tempo cuida do contrato do Chefe do dia
      conquistasACadaMin: 30,        // com "Atualizar sozinho" ligado, relê as Conquistas
      acompanharACadaMin: 15,       // com a janela do Acompanhamento aberta, relê a cada N minutos
      lutaMaxMin: 25,                // tempo máximo esperando uma masmorra/luta terminar
      horarioAtivo: false,           // só funciona entre horarioInicio e horarioFim
      horarioInicio: '08:00',
      horarioFim: '23:00',
      cacarSempre: false,            // volta a caçar se ficar 2 min parado na cidade (mesmo sem contrato)
      descerAposDerrota: true,       // derrota na masmorra: desce um nível de dificuldade
      pausaAposDerrotaMin: 120,      // derrota na masmorra: pula ela por N minutos (0 = não pula)
      notificar: false,              // notificações do sistema (chefe, derrota, erro, sessão)
      resgatarDiaria: true,          // pega a recompensa diária no Menu
      missaoDeCaca: true,            // faz as tarefas do dia do tipo "Cace N min em X"
      cacarBestiario: false,         // sem contrato/tarefa, caça onde falta menos para um troféu do Bestiário
      areaManualMin: 120,            // você trocou de área na mão: o bot respeita por N min (contrato, tarefa do dia e Bestiário esperam); 0 = desliga
      mochilaMinLivres: 10,          // com até N espaços livres, avisa e antecipa a venda
      anunciarMercado: false,        // anuncia no Mercado os equipamentos com + e ★ que seriam vendidos
      mercadoFator: 2,               // só anuncia se o Mercado pagar pelo menos N × o Comerciante
      mercadoVagasLivres: 2,         // vagas de oferta que o bot deixa livres para você
      mercadoBaixarHoras: 48,        // ofertas do bot paradas há N horas têm o preço baixado (0 = nunca)
      mercadoBaixarPct: 10,          // quanto baixa por vez (%)
      desmancharSobras: false,       // Ferreiro: sobras de nível 30+ viram fragmentos (em vez de ir ao Comerciante)
      equiparMelhor: true,           // equipa sozinho o que o jogo marca como "Melhor que o seu"
      larguraJogo: 'celular',        // celular | larga | ampla | cheia — jogo mais largo no computador
      separarQuadros: true,          // com o jogo largo: quadros lado a lado
      chatJogoFixo: true,            // com os quadros separados: o chat do jogo fica sempre aberto na coluna da esquerda
      barraAtalhos: 'esquerda',      // esquerda | direita | topo | baixo | solto — ícones do bot juntos numa barra fixa
      pedirDoacao: true,             // ☕ de hora em hora: pedido de doação via Pix para o bot
      skinHeroi: 'auto',             // auto (Skavazza = mago roxo) | original | mago — só muda na sua tela
      forjarSobras: false,           // Ferreiro: junta 8 sobras do mesmo nível em 1 item do nível seguinte
    };

    // imagens do próprio jogo
    const IMG_TOM = location.origin + '/assets/cidade/tom.webp';
    const IMG_CALIBIA = location.origin + '/assets/ui/favicon.png';

    // ---------- util ----------
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const $ = (sel, raiz = document) => raiz.querySelector(sel);
    const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
    const g = (guia) => $(`[data-guia="${guia}"]`);
    const gv = (guia) => [...document.querySelectorAll(`[data-guia="${guia}"]`)].find((e) => e.offsetParent !== null) || g(guia); // a cópia visível
    const visivel = (e) => !!e && e.offsetParent !== null;
    const clicavel = (e) => visivel(e) && !e.disabled;
    const numero = (txt) => parseInt(String(txt).replace(/\D/g, ''), 10) || 0;
    const abaAtual = () => $('[aria-current="page"][data-guia]')?.getAttribute('data-guia') || null;
    // pode haver mais de uma .tela__conteudo visível (tela larga): prefere a tela interna
    // (Tom, Chave, Comerciante… têm o botão "voltar"); senão, a primeira visível
    const telaAtual = () => {
      const telas = $$('.tela__conteudo').filter(visivel);
      return telas.find((t) => $$('.botao-voltar', t).some(visivel)) || telas[0] || null;
    };
    const textoTela = () => telaAtual()?.innerText || '';
    async function esperar(fn, ms = 3000) {
      const fim = Date.now() + ms;
      while (Date.now() < fim) { const r = fn(); if (r) return r; await sleep(100); }
      return null;
    }

    // ---------- estado salvo ----------
    // cada personagem tem as suas configurações e o seu estado (chave do navegador: botCalibia.v1:<nome>)
    const NOME_HEROI = ((document.querySelector('.cabecalho__info')?.innerText || '').trim().split(/\s+/)[0] || '').replace(/[^\wÀ-ÿ-]/g, '');
    const CHAVE_ANTIGA = 'botCalibia.v1';
    const CHAVE = NOME_HEROI ? `${CHAVE_ANTIGA}:${NOME_HEROI}` : CHAVE_ANTIGA;
    // o que é de cada herói não passa de um para outro na primeira vez (área, contrato, chaves, masmorras…)
    const ESTADO_DO_HEROI = ['areaCaca', 'escolhaManual', 'contrato', 'retomarCaca', 'chefesConhecidos', 'ultimoChefe', 'masmorrasConhecidas', 'dungeonsConhecidas', 'ultimaMasmorra', 'missaoCaca', 'acompanhamento', 'derrotasDung', 'conquistas', 'bestiario', 'eventos', 'revisouPrecos'];
    const salvo = (() => {
      try {
        let s = JSON.parse(localStorage.getItem(CHAVE));
        if (!s && CHAVE !== CHAVE_ANTIGA) { const velho = JSON.parse(localStorage.getItem(CHAVE_ANTIGA)) || {}; s = Object.fromEntries(Object.entries(velho).filter(([k]) => !ESTADO_DO_HEROI.includes(k))); }
        s = s || {};
        const antigo = JSON.parse(localStorage.getItem('botBaus.v1')) || {};
        if (s.baus == null && antigo.total) s.baus = antigo.total;
        return s;
      } catch { return {}; }
    })();
    // configurações feitas no painel (⚙️) por cima do CONFIG padrão
    const CONFIG_PADRAO = JSON.parse(JSON.stringify(CONFIG));
    const configSalva = Object.fromEntries(Object.entries(salvo.config || {}).filter(([k]) => k in CONFIG));
    Object.assign(CONFIG, configSalva);
    const stats = {
      baus: salvo.baus || 0, bausSessao: 0,
      vendidos: salvo.vendidos || 0, ouro: salvo.ouro || 0,
      chaves: salvo.chaves || 0, chavesNaMochila: null, progresso: '—',
      espolios: salvo.espolios || 0, marcas: salvo.marcas || 0, doados: salvo.doados || 0,
      masmorras: salvo.masmorras || 0, vitorias: salvo.vitorias || 0, derrotas: salvo.derrotas || 0,
      chefes: salvo.chefes || 0, chavesMasmorra: null, contratoTxt: '—',
      marcasTom: null, espoliosTom: null,
      pos: salvo.pos || null,
      posTom: salvo.posTom || null,
      posChefes: salvo.posChefes || null,
      posChaves: salvo.posChaves || null,
      posMasmorras: salvo.posMasmorras || null,
      conquistas: salvo.conquistas || null,
      anunciados: salvo.anunciados || 0,
      oficina: salvo.oficina || 0,
      posAcomp: salvo.posAcomp || null,
      posChat: salvo.posChat || null,
      posJanelas: salvo.posJanelas || {},
      equipados: salvo.equipados || 0,
      bestiario: salvo.bestiario || null,
      posConq: salvo.posConq || null,
    };
    // área onde você caça normalmente (o bot volta pra ela depois de masmorra/contrato)
    let areaCaca = salvo.areaCaca || null;
    // contrato em andamento: { chefe, area, abatesOk, espolios: [nomes que ainda faltam] }
    let contrato = salvo.contrato || null;
    // o bot tirou você da caça (masmorra/luta) e precisa religar
    let retomarCaca = !!salvo.retomarCaca;
    // raridades de espólio que podem ser vendidas (escolhidas no painel)
    const raridades = Object.assign({ comum: true, incomum: false, raro: false }, salvo.raridades);
    // vender também os itens que a Chave do Deserto pede (desliga a reserva)
    let venderChave = !!salvo.venderChave;
    // equipamentos com + (aprimorado) ou ★ (grau) só são vendidos se marcado no painel
    const venderQualidade = Object.assign({ mais: false, grau: false, classe: false }, salvo.venderQualidade);
    // dificuldade da masmorra escolhida no painel (sobe sozinho se o jogo disser "Domínio completo")
    let masmorraModo = salvo.masmorraModo || CONFIG.masmorraDificuldade;
    // chefes do Tom marcados no painel (além do Chefe do dia) e o último feito (rodízio)
    let chefesMarcados = salvo.chefesMarcados || [];
    let chefesConhecidos = salvo.chefesConhecidos || [];
    let ultimoChefe = salvo.ultimoChefe || null;
    // masmorras cujas chaves o bot faz (marcadas na janela das Chaves) e o que a lista do Tom mostra
    let masmorrasChave = salvo.masmorrasChave || [CONFIG.masmorra];
    let masmorrasConhecidas = salvo.masmorrasConhecidas || [];
    // masmorras em que o bot entra (rodízio), a dificuldade de cada uma e o que o Mapa mostra
    let masmorrasEntrar = salvo.masmorrasEntrar || [CONFIG.masmorraId];
    const masmorraModos = salvo.masmorraModos || {};
    let dungeonsConhecidas = salvo.dungeonsConhecidas || [];
    let ultimaMasmorra = salvo.ultimaMasmorra || null;
    // o que estava ligado da última vez (para o Tampermonkey religar igual)
    const ligados = Object.assign({ baus: true, chave: true, venda: true, espolios: true, masmorra: true, contrato: true, colecao: false }, salvo.ligados);
    let pausado = !!salvo.pausado;
    const derrotasDung = salvo.derrotasDung || {}; // masmorra: { ate, modo } depois de uma derrota
    const historico = salvo.historico || {};       // estatísticas por dia
    let naCidadeDesde = 0;
    let missaoCaca = salvo.missaoCaca || null; // tarefa do dia "Cace N min em X": { area, feito, meta, quando }
    let escolhaManual = salvo.escolhaManual || null; // { area, ate }: você trocou de área na mão
    let ultimoLugarVisto = '', fimTarefaBot = 0;
    let chatFixo = !!salvo.chatFixo; // 📌 janela do chat presa na página
    let acompanhamento = salvo.acompanhamento || null; // "Acompanhando" da caça: { itens: [{ nome, sub, img, tem, total, noCanto }], quando }
    let ofertasBot = salvo.ofertasBot || [];   // ofertas que o bot anunciou: { nome, preco, quando }
    const eventos = salvo.eventos || {};        // eventos do Menu: { nome: { aberto, info, quando } }
    let revisouPrecos = salvo.revisouPrecos || 0;
    const persistir = () => {
      try {
        localStorage.setItem(CHAVE, JSON.stringify({
          baus: stats.baus, vendidos: stats.vendidos, ouro: stats.ouro, chaves: stats.chaves,
          espolios: stats.espolios, marcas: stats.marcas, doados: stats.doados, pos: stats.pos, raridades, ligados,
          masmorras: stats.masmorras, vitorias: stats.vitorias, derrotas: stats.derrotas, chefes: stats.chefes,
          areaCaca, contrato, retomarCaca, venderChave, venderQualidade, masmorraModo, chefesMarcados, chefesConhecidos, ultimoChefe, posTom: stats.posTom, posChefes: stats.posChefes, posChaves: stats.posChaves, posMasmorras: stats.posMasmorras, masmorrasChave, masmorrasConhecidas, masmorrasEntrar, masmorraModos, dungeonsConhecidas, ultimaMasmorra, conquistas: stats.conquistas, bestiario: stats.bestiario, posConq: stats.posConq, config: configSalva, pausado, derrotasDung, historico, missaoCaca, anunciados: stats.anunciados, oficina: stats.oficina, ofertasBot, eventos, revisouPrecos, acompanhamento, posAcomp: stats.posAcomp, posChat: stats.posChat, posJanelas: stats.posJanelas, chatFixo, escolhaManual, equipados: stats.equipados,
        }));
      } catch {}
    };

    // ---------- painel ----------
    const painel = document.createElement('div');
    painel.id = 'bot-calibia-painel';
    painel.innerHTML = `
      <style>
        #bot-calibia-painel{position:fixed;z-index:2147483647;width:300px;font:13px/1.35 system-ui,sans-serif;
          color:#f3e9d2;background:#2a2118ee;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;user-select:none}
        #bot-calibia-painel .bc-topo{display:flex;align-items:center;gap:6px;padding:6px 10px;cursor:move;
          background:#3a2c1a;border-radius:8px 8px 0 0;font-weight:700}
        #bot-calibia-painel .bc-topo span{flex:1}
        #bot-calibia-painel .bc-min{cursor:pointer;background:none;border:0;color:inherit;font-size:16px;padding:0 2px}
        #bot-calibia-painel .bc-corpo{padding:8px 10px 10px;max-height:80vh;overflow:auto}
        #bot-calibia-painel.bc-minimizado .bc-corpo{display:none}
        #bot-calibia-painel h4{margin:6px 0 4px;font-size:12px;color:#c9b48a;text-transform:uppercase;letter-spacing:.04em}
        #bot-calibia-painel .bc-toggle{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        #bot-calibia-painel .bc-toggle.on{background:#2f7a3a}
        #bot-calibia-painel .bc-linha{display:flex;justify-content:space-between;margin-top:4px}
        #bot-calibia-painel .bc-linha b{color:#ffd36b}
        #bot-calibia-painel .bc-sep{border-top:1px solid #8a6a2f66;margin:8px 0 2px}
        #bot-calibia-painel .bc-acoes{display:flex;justify-content:space-between;margin-top:6px}
        #bot-calibia-painel .bc-link{background:none;border:0;color:#c9b48a;font-size:11px;cursor:pointer;text-decoration:underline;padding:0}
        #bot-calibia-painel .bc-status{margin-top:8px;font-size:11px;opacity:.85;min-height:15px}
        #bot-calibia-painel .bc-raridades{display:flex;gap:8px;margin-top:6px;font-size:12px}
        #bot-calibia-painel .bc-raridades label{display:flex;align-items:center;gap:3px;cursor:pointer}
        #bot-calibia-painel .bc-raridades input{accent-color:#c9a04a;margin:0}
        #bot-calibia-painel .bc-mod{display:flex;align-items:center;gap:6px;margin-top:5px;font-size:12px}
        #bot-calibia-painel .bc-sw{flex:none;width:30px;padding:2px 0;border:0;border-radius:9px;font:700 9px system-ui,sans-serif;color:#fff;background:#7a2b2b;cursor:pointer}
        #bot-calibia-painel .bc-sw.on{background:#2f7a3a}
        #bot-calibia-painel .bc-mn{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}
        #bot-calibia-painel .bc-mn small{font-size:10px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        #bot-calibia-painel .bc-mod b{color:#ffd36b;font-size:11px;white-space:nowrap}
        #bot-calibia-painel .bc-ab{flex:none;background:#3a2c1a;border:1px solid #8a6a2f;border-radius:5px;color:#ffd36b;font-size:12px;padding:0 5px;cursor:pointer}
        #bot-calibia-painel .bc-dica{font-size:11px;opacity:.7}
        #bot-calibia-painel select{background:#3a2c1a;color:inherit;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px}
        #bot-calibia-painel .bc-cfg{cursor:pointer;background:none;border:0;color:inherit;font-size:15px;padding:0 2px}
        #bot-calibia-painel .bc-ico{cursor:pointer;background:none;border:0;color:inherit;font-size:14px;padding:0 2px}
        #bot-calibia-painel.bc-pausado .bc-topo{background:#5a2a1a}
        #bot-calibia-painel .bc-aviso{margin-bottom:6px;padding:4px 6px;border-radius:6px;background:#5a2a1a;color:#ffd36b;font-size:11px;font-weight:700;text-align:center}
        #bot-calibia-painel .bc-cf input[type=time]{background:#2a2118;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:0 2px}
        #bot-calibia-painel .bc-cf input[type=checkbox]{accent-color:#c9a04a;margin:0}
        #bot-calibia-painel .bc-cf select{background:#2a2118;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px}
        #bot-calibia-painel .bc-config{display:none;margin-top:4px;padding:6px 8px;border:1px solid #8a6a2f88;border-radius:8px;background:#3a2c1a66}
        #bot-calibia-painel.bc-com-config .bc-config{display:block}
        #bot-calibia-painel .bc-config h5{margin:8px 0 2px;font-size:11px;color:#c9b48a;text-transform:uppercase;letter-spacing:.04em}
        #bot-calibia-painel .bc-config h5:first-child{margin-top:0}
        #bot-calibia-painel .bc-cf{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        #bot-calibia-painel .bc-cf input[type=number]{width:58px;background:#2a2118;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:1px 4px;text-align:right}
        #bot-calibia-painel .bc-cf input[type=text]{flex:1;min-width:0;background:#2a2118;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:1px 4px}
        #bot-calibia-painel .bc-cf small{opacity:.6;font-size:10px}
      </style>
      <div class="bc-topo"><img src="${IMG_CALIBIA}" alt="" style="width:22px;height:22px;image-rendering:pixelated"><span>Bot Calibia${NOME_HEROI ? ` <small style="font-weight:400;opacity:.75">· ${NOME_HEROI}</small>` : ''}</span><button class="bc-ico bc-pausa" title="Pausar todas as tarefas">⏸️</button><button class="bc-ico bc-est" title="Estatísticas">📊</button><button class="bc-cfg" title="Configurações">⚙️</button><button class="bc-min" title="Minimizar">–</button></div>
      <div class="bc-corpo"><div class="bc-aviso" style="display:none"></div>
        <h4>🎁 Baús</h4>
        <button class="bc-toggle" data-t="baus">DESLIGADO</button>
        <div class="bc-linha"><span>Nesta sessão</span><b data-v="bausSessao">0</b></div>
        <div class="bc-linha"><span>Total</span><b data-v="baus">0</b></div>

        <div class="bc-sep"></div>
        <h4>🧩 Módulos</h4>
        <div class="bc-dica">Cada um tem a sua janela com os detalhes e as escolhas (⧉ ou o ícone redondo).</div>
        <div class="bc-mod"><button class="bc-sw" data-sw="chave" title="Ligar/desligar"></button><span class="bc-mn">🗝️ Chaves<small data-ms="chave"></small></span><b data-mv="chave">—</b><button class="bc-ab" data-ab="chave" title="Abrir a janela das Chaves">⧉</button></div>
        <div class="bc-mod"><button class="bc-sw" data-sw="masmorra" title="Ligar/desligar"></button><span class="bc-mn">⚔️ Masmorras<small data-ms="masmorra"></small></span><b data-mv="masmorra">—</b><button class="bc-ab" data-ab="masmorra" title="Abrir a janela das Masmorras">⧉</button></div>
        <div class="bc-mod"><button class="bc-sw" data-sw="contrato" title="Ligar/desligar"></button><span class="bc-mn">👹 Contratos<small data-ms="contrato"></small></span><b data-mv="contrato">—</b><button class="bc-ab" data-ab="contrato" title="Abrir a janela dos Contratos">⧉</button></div>
        <div class="bc-mod"><button class="bc-sw" data-sw="conquistas" title="Atualizar sozinho a cada 30 min"></button><span class="bc-mn">🏅 Conquistas<small data-ms="conquistas"></small></span><b data-mv="conquistas">—</b><button class="bc-ab" data-ab="conquistas" title="Abrir a janela das Conquistas">⧉</button></div>
        <div class="bc-linha"><span>📍 Área de caça</span><b data-v="areaCaca">—</b></div><div class="bc-linha"><span>🎯 Caçando agora para</span><b data-v2="motivo">—</b></div><div class="bc-linha" data-v2="evento-linha" style="display:none"><span>🎉 Evento</span><b data-v2="evento">—</b></div>

        <div class="bc-sep"></div>
        <h4>💰 Venda de equipamentos</h4>
        <button class="bc-toggle" data-t="venda">DESLIGADO</button>
        <div class="bc-linha"><span>Itens vendidos</span><b data-v="vendidos">0</b></div>
        <div class="bc-linha"><span>Ouro recebido</span><b data-v="ouro">0</b></div>
        <div class="bc-linha"><span>Próxima venda</span><b data-v="proxVenda">—</b></div><div class="bc-linha"><span>Espaços na mochila</span><b data-v2="mochila">—</b></div>
        <div class="bc-raridades"><label title="Vende também os itens de guerreiro/arqueiro/mago que o Tom pede na Chave do Deserto"><input type="checkbox" data-o="venderChave">Vender também os itens da Chave</label></div>
        <div class="bc-raridades"><span class="bc-dica">Vender também:</span><label title="itens aprimorados (+1, +2…)"><input type="checkbox" data-q="mais">Com +</label><label title="itens com grau (★)"><input type="checkbox" data-q="grau">Com ★</label></div>
<div class="bc-raridades"><label title="Vende também os itens da sua classe que o jogo não marca como piores (ex.: iguais ao que você usa). Nunca vende os marcados como Melhor."><input type="checkbox" data-q="classe">Da minha classe, mesmo não marcados como piores</label></div>
        <div class="bc-acoes"><button class="bc-link" data-a="vender">vender agora</button></div>

        <div class="bc-sep"></div>
        <h4>🦴 Espólios pro Tom</h4>
        <button class="bc-toggle" data-t="espolios">DESLIGADO</button>
        <div class="bc-raridades">
          <label><input type="checkbox" data-r="comum">Comum</label>
          <label><input type="checkbox" data-r="incomum">Incomum</label>
          <label><input type="checkbox" data-r="raro">Raro</label>
        </div>
        <div class="bc-linha"><span>Espólios vendidos</span><b data-v="espolios">0</b></div>
        <div class="bc-linha"><span>Marcas recebidas</span><b data-v="marcas">0</b></div>
        <div class="bc-linha"><span>Próxima venda</span><b data-v="proxEspolios">—</b></div>
        <div class="bc-acoes"><button class="bc-link" data-a="espolios">vender agora</button><button class="bc-link" data-a="zerar">zerar contadores</button></div>

        <div class="bc-sep"></div>
        <h4>🏆 Coleção do Tom</h4>
        <button class="bc-toggle" data-t="colecao">DESLIGADO</button>
        <div class="bc-linha"><span>Espólios doados</span><b data-v="doados">0</b></div>
        <div class="bc-linha"><span>Próxima doação</span><b data-v="proxColecao">—</b></div>
        <div class="bc-dica">Doa antes de vender espólios, para a venda não levar o que falta na coleção.</div>
        <div class="bc-acoes"><button class="bc-link" data-a="colecao">doar agora</button></div>

        <div class="bc-config">
          <h5>🖥️ Tela do jogo</h5>
          <div class="bc-cf"><span title="Troca o desenho do seu herói (na caçada, no retrato e na tela do Herói) pelo mago roxo. Só muda na sua tela; os outros jogadores continuam vendo o herói normal.">🧙 Skin do herói</span><select data-cfg="skinHeroi"><option value="auto">Automática (Skavazza: mago)</option><option value="original">Original do jogo</option><option value="mago">Mago roxo</option></select></div><div class="bc-cf"><span title="De hora em hora aparece um pedido de doação (Pix) para apoiar o desenvolvimento do bot.">☕ Pedido de doação (a cada 1 h)</span><input type="checkbox" data-cfg="pedirDoacao"></div><div class="bc-cf"><span title="Junta os ícones do bot (Tom, Conquistas, Masmorras, Chaves, Chefes, Acompanhamento, Chat) numa barra fixa na beirada da tela. Solto: cada ícone onde você arrastar.">Barra dos ícones</span><select data-cfg="barraAtalhos"><option value="esquerda">Esquerda</option><option value="direita">Direita</option><option value="topo">Em cima</option><option value="baixo">Embaixo</option><option value="solto">Solto (arrastar)</option></select></div><div class="bc-cf"><span title="Celular: como o jogo vem. As outras deixam o jogo mais largo no computador, com o mesmo tamanho de letra: a cena fica mais larga e listas e mochila mostram mais coisas por linha.">Largura do jogo</span><select data-cfg="larguraJogo"><option value="celular">Celular (original)</option><option value="larga">Larga</option><option value="ampla">Ampla</option><option value="cheia">Tela cheia</option></select></div>
          <div class="bc-cf"><span title="Com o jogo mais largo: personagem, lugar e menu numa coluna à esquerda e os quadros de cada tela lado a lado">Separar os quadros</span><input type="checkbox" data-cfg="separarQuadros"></div><div class="bc-cf"><span title="Com os quadros separados, o chat do jogo fica sempre aberto na coluna da esquerda (embaixo do lugar), em todas as abas. Se você fechar no ✕, ele fica fechado até você abrir de novo no 💬.">Chat do jogo fixo na tela</span><input type="checkbox" data-cfg="chatJogoFixo"></div>
          <h5>⏱️ Intervalos (minutos)</h5>
          <div class="bc-cf"><span>Venda de equipamentos</span><input type="number" min="1" max="240" data-cfg="vendaACadaMin"></div>
          <div class="bc-cf"><span>Venda de espólios</span><input type="number" min="1" max="240" data-cfg="espolioACadaMin"></div>
          <div class="bc-cf"><span>Doação à coleção</span><input type="number" min="1" max="240" data-cfg="colecaoACadaMin"></div>
          <div class="bc-cf"><span>Entrega de chaves</span><input type="number" min="1" max="240" data-cfg="chaveACadaMin"></div>
          <div class="bc-cf"><span>Entrada em masmorra</span><input type="number" min="1" max="240" data-cfg="masmorraACadaMin"></div>
          <div class="bc-cf"><span>Checagem de contrato</span><input type="number" min="1" max="240" data-cfg="contratoACadaMin"></div>
          <div class="bc-cf"><span>Leitura das Conquistas</span><input type="number" min="5" max="720" data-cfg="conquistasACadaMin"></div>
          <div class="bc-cf"><span title="Só enquanto a janela do Acompanhamento estiver aberta; os números do canto da caça também se atualizam sozinhos">Leitura do Acompanhamento</span><input type="number" min="2" max="240" data-cfg="acompanharACadaMin"></div>
          <div class="bc-cf"><span>Visita à mochila (baús) <small>seg</small></span><input type="number" min="10" max="600" data-cfg="checarMochilaACadaMs" data-mult="1000"></div>
          <h5>🛡️ Limites</h5>
          <div class="bc-cf"><span title="Itens de arma/escudo/aljava/livro guardados por classe para a Chave do Deserto">Itens guardados p/ Chave <small>por classe</small></span><input type="number" min="0" max="20" data-cfg="reservaPorClasse"></div>
          <div class="bc-cf"><span title="O bot não gasta as últimas N chaves de cada masmorra">Chaves de masmorra em reserva</span><input type="number" min="0" max="50" data-cfg="chavesDeReserva"></div>
          <div class="bc-cf"><span title="Se uma luta passar disso, o bot desiste de esperar">Tempo máximo de luta <small>min</small></span><input type="number" min="5" max="120" data-cfg="lutaMaxMin"></div>
          <div class="bc-cf"><span title="Separados por vírgula. Também dá para marcar direto no jogo: abra o item na Mochila e clique em 🛡️">Itens e espólios que o bot nunca vende</span></div>
          <div class="bc-cf"><input type="text" data-cfg="espoliosProtegidos" data-lista="1" placeholder="ex.: Moeda de Escaravelho, Pele de Lobo"></div>
          <h5>🕒 Funcionamento</h5>
          <div class="bc-cf"><span>Só funcionar no horário</span><input type="checkbox" data-cfg="horarioAtivo"></div>
          <div class="bc-cf"><span>das</span><input type="time" data-cfg="horarioInicio"><span>às</span><input type="time" data-cfg="horarioFim"></div>
          <div class="bc-cf"><span title="Se o herói ficar 2 minutos parado na cidade, o bot volta para a sua área de caça">Voltar a caçar se ficar parado na cidade</span><input type="checkbox" data-cfg="cacarSempre"></div>
          <h5>⚔️ Derrota em masmorra</h5>
          <div class="bc-cf"><span>Descer a dificuldade</span><input type="checkbox" data-cfg="descerAposDerrota"></div>
          <div class="bc-cf"><span>Pular a masmorra por <small>min (0 = não pula)</small></span><input type="number" min="0" max="1440" data-cfg="pausaAposDerrotaMin"></div>
          <h5>🛡️ Equipamento</h5>
          <div class="bc-cf"><span title="Equipa o que o jogo marca como Melhor que o seu: na hora, quando sai de um baú, e na rodada de venda. O item trocado volta para a mochila e segue as regras de venda.">Equipar sozinho itens melhores</span><input type="checkbox" data-cfg="equiparMelhor"></div>
          <h5>🏷️ Mercado</h5>
          <div class="bc-cf"><span title="Equipamentos com + ou ★ que o jogo marca como piores ou de outra classe. Nunca selados, travados ou guardados para a Chave. O item anunciado sai da mochila e não volta; taxa de 2% ao anunciar.">Anunciar itens com + e ★ no Mercado</span><input type="checkbox" data-cfg="anunciarMercado"></div>
          <div class="bc-cf"><span>Só se pagar pelo menos <small>× o Comerciante</small></span><input type="number" min="1" max="100" data-cfg="mercadoFator"></div>
          <div class="bc-cf"><span>Vagas de oferta deixadas para você</span><input type="number" min="0" max="50" data-cfg="mercadoVagasLivres"></div>
          <div class="bc-cf"><span title="Só as ofertas que o bot anunciou; as suas ficam como estão. Baixar preço é de graça.">Baixar preço parado depois de <small>horas (0 = nunca)</small></span><input type="number" min="0" max="720" data-cfg="mercadoBaixarHoras"></div>
          <div class="bc-cf"><span>Baixar <small>% por vez</small></span><input type="number" min="1" max="50" data-cfg="mercadoBaixarPct"></div>
          <h5>⚒️ Ferreiro</h5>
          <div class="bc-cf"><span title="Sobras de nível 30 ou mais (sem + e ★) viram fragmentos, que sobem o ★ do seu equipamento">Desmanchar sobras (nível 30+)</span><input type="checkbox" data-cfg="desmancharSobras"></div>
          <div class="bc-cf"><span title="Guarda as sobras (sem + e ★) até juntar 8 do mesmo nível e forja 1 item do nível seguinte para a sua classe">Forjar 8 sobras em 1 item</span><input type="checkbox" data-cfg="forjarSobras"></div>
          <h5>📅 Dia a dia</h5>
          <div class="bc-cf"><span>Pegar a recompensa diária</span><input type="checkbox" data-cfg="resgatarDiaria"></div>
          <div class="bc-cf"><span title="Ex.: Cace 40 min em Fortaleza dos Minotauros. O contrato de chefe vem antes.">Fazer as tarefas de caça do dia</span><input type="checkbox" data-cfg="missaoDeCaca"></div>
          <div class="bc-cf"><span title="Quando você mesmo troca de área de caça, o bot não te leva para outra (contrato, tarefa do dia, Bestiário) durante este tempo. 0 = o bot sempre volta para a área dele.">Respeitar área escolhida por você (min)</span><input type="number" min="0" step="10" data-cfg="areaManualMin"></div><div class="bc-cf"><span title="Sem contrato e sem tarefa do dia, caça na área do monstro mais perto do próximo troféu (só monstros que você já começou)">Caçar para completar o Bestiário</span><input type="checkbox" data-cfg="cacarBestiario"></div>
          <div class="bc-cf"><span title="Avisa e antecipa a venda de equipamentos e espólios">Mochila quase cheia: até <small>espaços livres</small></span><input type="number" min="0" max="100" data-cfg="mochilaMinLivres"></div>
          <h5>🔔 Avisos</h5>
          <div class="bc-cf"><span title="Chefe vencido ou perdido, derrota em masmorra, erro repetido e sessão encerrada">Notificações do sistema</span><input type="checkbox" data-cfg="notificar"></div>
          <h5>💾 Backup</h5>
          <div class="bc-dica">Leva configurações, escolhas e contadores para outro navegador.</div>
          <div class="bc-acoes"><button class="bc-link" data-a="cfg-exportar">exportar</button><button class="bc-link" data-a="cfg-importar">importar</button></div>
          <div class="bc-acoes"><button class="bc-link" data-a="cfg-padrao">restaurar padrões</button><button class="bc-link" data-a="cfg-fechar">fechar</button></div>
        </div>
        <div class="bc-status">—</div>
      </div>`;
    document.body.appendChild(painel);

    const el = (s) => painel.querySelector(s);
    const status = (txt) => { el('.bc-status').textContent = `${new Date().toLocaleTimeString().slice(0, 5)} · ${txt}`; console.log('[bot-calibia]', txt); };
    const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('pt-BR') : n ?? '—');

    // ---------- agendador ----------
    // Venda e chave usam o mesmo "ocupado" para nunca rodarem juntas nem brigarem com os baús.
    let timerBaus = null, timerRelogio = null, ocupado = false, tarefaAtual = null;
    // se voltar pra caça falhar, espera 1, 2, 4… até 10 min antes de tentar de novo
    let esperaRetomar = 0, falhasRetomar = 0;
    const tarefas = {
      chave: { ligada: false, proxima: null, aCadaMin: () => CONFIG.chaveACadaMin, fn: () => fazerChave() },
      venda: { ligada: false, proxima: null, aCadaMin: () => CONFIG.vendaACadaMin, fn: () => vender() },
      espolios: { ligada: false, proxima: null, aCadaMin: () => CONFIG.espolioACadaMin, fn: () => venderEspolios() },
      colecao: { ligada: false, proxima: null, aCadaMin: () => CONFIG.colecaoACadaMin, fn: () => doarColecao() },
      contrato: { ligada: false, proxima: null, aCadaMin: () => CONFIG.contratoACadaMin, fn: () => cuidarContrato() },
      masmorra: { ligada: false, proxima: null, aCadaMin: () => CONFIG.masmorraACadaMin, fn: () => entrarMasmorra() },
      // interna: religa a caça quando o bot tirou você dela
      // interna: ↻ atualizar da janela do Tom
      ler: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerDadosDoTom() },
      conquistas: { ligada: false, proxima: null, aCadaMin: () => CONFIG.conquistasACadaMin, fn: () => lerConquistas() },
      chefes: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerChefes() },
      chaves: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerChaves() },
      masmorrasLer: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerMasmorras() },
      diaria: { ligada: false, proxima: null, aCadaMin: () => 60, fn: () => cuidarDoDia() },
      acomp: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerAcompanhamento() },
      retomar: { ligada: false, proxima: null, aCadaMin: () => 0, fn: async () => {} },
    };

    async function executar(nome) {
      if (ocupado) return;
      const t = tarefas[nome];
      ocupado = true; tarefaAtual = nome; render();
      const abaOrigem = abaAtual();
      try {
        if (equiparDaAbertura()) await sleep(1200);
        if (clicavel(g('fechar-abertura'))) { g('fechar-abertura').click(); await sleep(500); }
        await t.fn();
      } catch (e) {
        console.error('[bot-calibia]', e);
        status(`erro (${nome}): ${e.message}`);
      } finally {
        await sairDeSubtelas();
        try {
          if (!emLuta() && (retomarCaca || precisaTrocarArea()) && Date.now() >= esperaRetomar) {
            await garantirCaca();
            falhasRetomar = 0; esperaRetomar = 0;
          }
        } catch (e) {
          console.error('[bot-calibia]', e);
          falhasRetomar++;
          if (falhasRetomar === 3) avisar('⚠️ Bot Calibia', `Não consigo voltar a caçar: ${e.message}`);
          const min = Math.min(10, 2 ** (falhasRetomar - 1));
          esperaRetomar = Date.now() + min * 60000;
          status(`erro ao voltar pra caça: ${e.message} · tento de novo em ${min} min`);
        }
        g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click();
        await sleep(300);
        ultimaVisita = Date.now();
        ocupado = false; tarefaAtual = null; fimTarefaBot = Date.now(); ultimoLugarVisto = lugarAtual() || ultimoLugarVisto;
        if (t.ligada) t.proxima = Date.now() + (t.logo ? 5000 : t.aCadaMin() * 60000); // logo: repete em 5 s (ex.: pegar o próximo contrato)
        t.logo = false;
        render();
      }
    }

    function agendador() {
      if (ocupado) return;
      if (pausado || foraDoHorario() || trocouHeroi) return; // ⏸️ pausado, fora do horário ou personagem trocado
      lembrarAreaDeCaca();
      if (emLuta()) return; // masmorra/luta em andamento (ex.: página recarregada no meio)
      if ((retomarCaca || precisaTrocarArea()) && Date.now() >= esperaRetomar) { executar('retomar'); return; }
      for (const [nome, t] of Object.entries(tarefas)) {
        if (t.ligada && t.proxima && Date.now() >= t.proxima) { executar(nome); return; }
      }
    }

    function render() {
      for (const k of ['bausSessao', 'baus', 'vendidos', 'ouro', 'espolios', 'marcas', 'doados']) {
        el(`[data-v="${k}"]`).textContent = fmt(stats[k]);
      }
      el('[data-v="areaCaca"]').textContent = areaCaca || '—';
      for (const [nome, campo, texto] of [['venda', 'proxVenda', 'vendendo…'], ['espolios', 'proxEspolios', 'vendendo…'], ['colecao', 'proxColecao', 'doando…']]) {
        const t = tarefas[nome], alvo = el(`[data-v="${campo}"]`);
        if (tarefaAtual === nome) alvo.textContent = texto;
        else if (!t.ligada || !t.proxima) alvo.textContent = '—';
        else {
          const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000));
          alvo.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        }
      }
      const estados = { baus: !!timerBaus, venda: tarefas.venda.ligada, espolios: tarefas.espolios.ligada, colecao: tarefas.colecao.ligada };
      for (const [t, on] of Object.entries(estados)) {
        const b = el(`[data-t="${t}"]`);
        b.textContent = on ? 'LIGADO' : 'DESLIGADO';
        b.classList.toggle('on', on);
      }
      // linhas dos módulos (Chaves, Masmorras, Contratos, Conquistas)
      const resumo = {
        chave: `${masmorrasChave.length} marcada${masmorrasChave.length === 1 ? '' : 's'} · ${fmt(stats.chaves)} feitas`,
        masmorra: `${masmorrasEntrar.length} marcada${masmorrasEntrar.length === 1 ? '' : 's'} · ${fmt(stats.vitorias)}V / ${fmt(stats.derrotas)}D`,
        contrato: stats.contratoTxt && stats.contratoTxt !== '—' ? stats.contratoTxt : `${fmt(stats.chefes)} chefes vencidos`,
        conquistas: stats.conquistas?.encanto ? `✨ ${stats.conquistas.encanto.pontos} Encanto · ${stats.conquistas.encanto.prox}/${stats.conquistas.encanto.meta}` : 'ainda não lidas',
      };
      const acao = { chave: 'entregando…', masmorra: 'na masmorra…', contrato: 'cuidando…', conquistas: 'lendo…' };
      for (const m of Object.keys(resumo)) {
        const on = tarefas[m].ligada, sw = el(`[data-sw="${m}"]`);
        sw.textContent = on ? 'ON' : 'OFF'; sw.classList.toggle('on', on);
        el(`[data-ms="${m}"]`).textContent = resumo[m];
        el(`[data-mv="${m}"]`).textContent = relogio(tarefas[m], m, acao[m]);
      }
    }

    // arrastar / minimizar / botões
    const posicionar = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - painel.offsetWidth));
      y = Math.max(0, Math.min(y, innerHeight - 40));
      painel.style.left = x + 'px'; painel.style.top = y + 'px';
      stats.pos = { x, y };
    };
    stats.pos ? posicionar(stats.pos.x, stats.pos.y) : posicionar(innerWidth - 240, 80);
    el('.bc-topo').addEventListener('pointerdown', (e) => {
      if (e.target.closest('.bc-min, .bc-cfg, .bc-ico')) return;
      const dx = e.clientX - painel.offsetLeft, dy = e.clientY - painel.offsetTop;
      const mover = (ev) => posicionar(ev.clientX - dx, ev.clientY - dy);
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
    });
    el('.bc-min').addEventListener('click', () => {
      painel.classList.toggle('bc-minimizado');
      el('.bc-min').textContent = painel.classList.contains('bc-minimizado') ? '+' : '–';
    });
    el('[data-t="baus"]').addEventListener('click', () => (timerBaus ? api.pararBaus() : api.iniciarBaus()));
    el('[data-t="venda"]').addEventListener('click', () => (tarefas.venda.ligada ? api.pararVenda() : api.iniciarVenda()));
    el('[data-a="vender"]').addEventListener('click', () => api.venderAgora());
    el('[data-t="espolios"]').addEventListener('click', () => (tarefas.espolios.ligada ? api.pararEspolios() : api.iniciarEspolios()));
    el('[data-a="espolios"]').addEventListener('click', () => api.espoliosAgora());
    el('[data-t="colecao"]').addEventListener('click', () => (tarefas.colecao.ligada ? api.pararColecao() : api.iniciarColecao()));
    el('[data-a="colecao"]').addEventListener('click', () => api.colecaoAgora());
    // módulos: liga/desliga e abre a janela dedicada
    const LIGAR_MOD = { chave: ['iniciarChave', 'pararChave'], masmorra: ['iniciarMasmorra', 'pararMasmorra'], contrato: ['iniciarContrato', 'pararContrato'], conquistas: ['iniciarConquistas', 'pararConquistas'] };
    for (const b of painel.querySelectorAll('[data-sw]')) b.addEventListener('click', () => { const [on, off] = LIGAR_MOD[b.dataset.sw]; api[tarefas[b.dataset.sw].ligada ? off : on](); });
    for (const b of painel.querySelectorAll('[data-ab]')) b.addEventListener('click', () => ({ chave: abrirJanelaChaves, masmorra: abrirJanelaMasmorras, contrato: abrirJanelaChefes, conquistas: abrirJanelaConquistas })[b.dataset.ab]());
    // ⚙️ configurações: cada campo grava em CONFIG e fica salvo; intervalo menor já vale para a próxima vez
    const CFG_TAREFA = { vendaACadaMin: 'venda', espolioACadaMin: 'espolios', colecaoACadaMin: 'colecao', chaveACadaMin: 'chave', masmorraACadaMin: 'masmorra', contratoACadaMin: 'contrato', conquistasACadaMin: 'conquistas' };
    function preencherConfig() {
      for (const inp of painel.querySelectorAll('[data-cfg]')) {
        const v = CONFIG[inp.dataset.cfg];
        if (inp.type === 'checkbox') inp.checked = !!v;
        else inp.value = inp.dataset.lista ? v.join(', ') : inp.dataset.mult ? Math.round(v / +inp.dataset.mult) : v;
      }
    }
    for (const inp of painel.querySelectorAll('[data-cfg]')) {
      inp.addEventListener('change', () => {
        const k = inp.dataset.cfg;
        let v;
        if (inp.type === 'checkbox') v = inp.checked;
          else if (inp.type === 'time') v = inp.value || CONFIG_PADRAO[k];
          else if (inp.tagName === 'SELECT') v = inp.value;
          else if (inp.dataset.lista) v = inp.value.split(',').map((x) => x.trim()).filter(Boolean);
        else {
          const n = Math.min(+inp.max || Infinity, Math.max(+inp.min || 0, Math.round(+inp.value)));
          if (!Number.isFinite(n)) { preencherConfig(); return; }
          v = inp.dataset.mult ? n * +inp.dataset.mult : n;
        }
        CONFIG[k] = v;
        if (JSON.stringify(v) === JSON.stringify(CONFIG_PADRAO[k])) delete configSalva[k]; else configSalva[k] = v;
        persistir(); preencherConfig();
        const t = tarefas[CFG_TAREFA[k]];
        if (t?.ligada && t.proxima) t.proxima = Math.min(t.proxima, Date.now() + t.aCadaMin() * 60000);
        if (k === 'checarMochilaACadaMs') ultimaVisita = Math.min(ultimaVisita, Date.now());
        status(`configuração: ${inp.closest('.bc-cf').innerText.replace(/\s+/g, ' ').trim() || k} = ${Array.isArray(v) ? (v.join(', ') || 'nenhum') : typeof v === 'boolean' ? (v ? 'sim' : 'não') : inp.tagName === 'SELECT' ? inp.selectedOptions[0].text : inp.value}`);
        render();
      });
    }
    el('.bc-cfg').addEventListener('click', () => { painel.classList.toggle('bc-com-config'); if (painel.classList.contains('bc-com-config')) { preencherConfig(); el('.bc-config').scrollIntoView({ block: 'nearest' }); } });
    el('[data-a="cfg-fechar"]').addEventListener('click', () => painel.classList.remove('bc-com-config'));
    el('[data-a="cfg-padrao"]').addEventListener('click', () => {
      if (!confirm('Voltar todas as configurações para o padrão?')) return;
      for (const k of Object.keys(configSalva)) { CONFIG[k] = JSON.parse(JSON.stringify(CONFIG_PADRAO[k])); delete configSalva[k]; }
      persistir(); preencherConfig(); status('configurações: padrões restaurados');
    });
    for (const cx of painel.querySelectorAll('[data-r]')) {
      cx.checked = !!raridades[cx.dataset.r];
      cx.addEventListener('change', () => {
        raridades[cx.dataset.r] = cx.checked; persistir();
        const lista = Object.keys(raridades).filter((r) => raridades[r]);
        status(`espólios: vende ${lista.length ? lista.join(', ') : 'nenhuma raridade'}`);
      });
    }
    const cxChave = el('[data-o=\"venderChave\"]');
    cxChave.checked = venderChave;
    cxChave.addEventListener('change', () => {
      venderChave = cxChave.checked; persistir();
      status(venderChave ? 'venda: vende também os itens da Chave' : `venda: guarda ${CONFIG.reservaPorClasse} de cada classe p/ Chave`);
    });
    for (const cx of painel.querySelectorAll('[data-q]')) {
      cx.checked = !!venderQualidade[cx.dataset.q];
      cx.addEventListener('change', () => {
        venderQualidade[cx.dataset.q] = cx.checked; persistir();
        status(cx.dataset.q === 'classe' ? `venda: itens da sua classe não marcados como piores ${cx.checked ? 'são vendidos (menos os melhores)' : 'ficam guardados'}` : `venda: itens com ${cx.dataset.q === 'mais' ? '+' : '★'} ${cx.checked ? 'são vendidos' : 'ficam guardados'}`);
      });
    }
    el('[data-a="zerar"]').addEventListener('click', () => {
      if (!confirm('Zerar todos os contadores?')) return;
      Object.assign(stats, { baus: 0, bausSessao: 0, vendidos: 0, ouro: 0, chaves: 0, espolios: 0, marcas: 0, doados: 0, masmorras: 0, vitorias: 0, derrotas: 0, chefes: 0 }); persistir(); render();
    });

    // ---------- navegação ----------
    // Sai de telas internas (Comerciante, Tom...) clicando em "voltar"
    async function sairDeSubtelas() {
      for (let i = 0; i < 4; i++) {
        const voltar = $$('.botao-voltar').find(visivel);
        if (!voltar) return;
        voltar.click();
        await sleep(400);
      }
    }

    // ----- estado do herói (cabeçalho: "Mago · Nv. 44 · Caçando" / "· Masmorra" / "· Na cidade") -----
    const infoCabecalho = () => $('.cabecalho__info')?.innerText.replace(/\s+/g, ' ') || '';
    const meuNivel = () => numero((infoCabecalho().match(/Nv\.\s*(\d+)/) || [])[1]);
    // o que vem depois do nível: "Caçando", "Masmorra", "Na cidade"...
    const estadoTxt = () => (infoCabecalho().match(/Nv\.\s*\d+\s*·\s*([^\d]+?)\s+\d/) || [])[1] || '';
    const estaCacando = () => /Caçando/i.test(estadoTxt());
    const estaNaCidade = () => /Na cidade/i.test(estadoTxt());
    // masmorra ou luta com chefe em andamento (não mexer em nada)
    const emLuta = () => /masmorra|lutando|luta/i.test(document.title) || /Masmorra|Lut|Chefe|Combate|Desafio/i.test(estadoTxt());
    // fora da caça e fora da cidade (usado só enquanto espera uma luta que o bot começou)
    const foraDaRotina = () => !!estadoTxt() && !estaCacando() && !estaNaCidade();
    const lugarAtual = () => ($('.barra-lugar')?.innerText.split('\n')[0] || '').trim();
    // fica na área do contrato até a luta estar liberada (abates + espólios da área)
    const manualAtiva = () => !!(escolhaManual && Date.now() < escolhaManual.ate);
    const areaAlvo = () => (manualAtiva() && escolhaManual.area) || (contrato && !contrato.lutaPronta && contrato.area) || areaExtra() || areaCaca;
    // contrato ativo esperando abates/espólios: vai caçar na área do chefe, mesmo se você estiver na cidade
    const cacaDoContrato = () => !manualAtiva() && !!(contrato && !contrato.lutaPronta && contrato.area);
    const precisaTrocarArea = () => {
      if (!areaAlvo() || foraDaRotina()) return false;
      if (cacaDoContrato()) return !(estaCacando() && lugarAtual() === contrato.area);
      if (CONFIG.cacarSempre && estaNaCidade() && naCidadeDesde && Date.now() - naCidadeDesde > 2 * 60000) return true; // parado na cidade
      return estaCacando() && lugarAtual() !== areaAlvo();
    };

    // você trocou de área sozinho (o bot não estava fazendo nada): vale a sua escolha por um tempo
    function verTrocaManual() {
      const lugar = estaCacando() ? lugarAtual() : '';
      if (!lugar) return;
      if (!ultimoLugarVisto) { ultimoLugarVisto = lugar; return; }
      if (lugar === ultimoLugarVisto) return;
      const foiVoce = !ocupado && Date.now() - fimTarefaBot > 15000;
      ultimoLugarVisto = lugar;
      if (!foiVoce || !(CONFIG.areaManualMin > 0)) return;
      escolhaManual = { area: lugar, ate: Date.now() + CONFIG.areaManualMin * 60000 };
      if (lugar !== contrato?.area && lugar !== areaExtra()) areaCaca = lugar; // vira a sua área de caça
      persistir(); status(`área escolhida por você: ${lugar} — o bot fica aqui por ${CONFIG.areaManualMin} min`);
    }
    // guarda a área onde você caça normalmente (se não for a área do contrato)
    function lembrarAreaDeCaca() {
      verTrocaManual();
      if (!estaCacando()) return;
      const lugar = lugarAtual();
      if (!lugar) return;
      if (!areaCaca) { areaCaca = lugar; persistir(); return; }
      if (lugar === contrato?.area || lugar === areaExtra() || chefesConhecidos.some((c) => c.ativa && c.area === lugar)) return; // área de contrato de chefe não vira área de caça
      if (lugar !== areaCaca) { areaCaca = lugar; persistir(); }
    }

    // clica nos avisos "Antes de entrar" (Continuar → Entrar/Lutar)
    async function confirmarAvisos() {
      // o aviso "Antes de entrar" pode levar alguns segundos para aparecer (e entre um passo e outro)
      for (let i = 0; i < 5; i++) {
        const aviso = await esperar(() => $$('.aviso-novidades').find(visivel), i === 0 ? 8000 : 4000);
        if (!aviso) return;
        const ok = $$('button', aviso).filter(visivel)
          .find((b) => !b.classList.contains('botao--secundario') && /^(Continuar|Entrar|Lutar|Enfrentar|Começar|Confirmar|Trocar)$/i.test(b.innerText.trim()));
        if (!ok) return;
        const antes = aviso.innerText;
        ok.click();
        // espera o aviso sumir ou mudar de passo, para não clicar duas vezes no mesmo
        await esperar(() => { const a = $$('.aviso-novidades').find(visivel); return !a || a.innerText !== antes; }, 4000);
        await sleep(300);
      }
    }

    // fecha a tela de resultado ("Você venceu") e o resumo "Enquanto você estava fora"
    async function fecharResultados() {
      for (let i = 0; i < 4; i++) {
        const b = $$('.tela__conteudo button, .aviso-novidades button').filter(visivel)
          .find((x) => /^(Fechar|Continuar)$/i.test(x.innerText.trim()));
        if (!b) return;
        b.click();
        await sleep(700);
      }
    }

    // espera a masmorra/luta começar e terminar; devolve o texto do resultado
    async function esperarLuta() {
      const rodando = () => emLuta() || foraDaRotina();
      const comecou = await esperar(rodando, 10000);
      if (!comecou) throw new Error('a luta não começou');
      const fim = Date.now() + CONFIG.lutaMaxMin * 60000;
      while (rodando() && Date.now() < fim) await sleep(3000);
      if (rodando()) throw new Error('a luta passou do tempo máximo');
      await sleep(1500);
      return textoTela() || document.body.innerText;
    }

    // põe o herói caçando na área certa (área do contrato ou a sua de sempre)
    async function garantirCaca() {
      const alvo = areaAlvo();
      await fecharResultados();
      if (!alvo) { retomarCaca = false; persistir(); return; }
      if (estaCacando() && lugarAtual() === alvo) { retomarCaca = false; persistir(); return; }
      g('aba-mapa')?.click();
      await sleep(400);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(g('aba-mapa-caca'))))) throw new Error('mapa não abriu');
      g('aba-mapa-caca').click();
      await sleep(500);
      const card = await esperar(() => $$('.card-area').find((c) => visivel(c) && $('.card-area__nome', c)?.innerText.trim() === alvo));
      if (!card) throw new Error(`área "${alvo}" não encontrada no mapa`);
      card.click();
      // parado: "Iniciar caça"; já caçando em outra área: "Trocar para esta área"
      const iniciar = await esperar(() => [g('iniciar-caca'), g('trocar-area')].find(clicavel) || null);
      if (!iniciar) throw new Error('botão de caçar nesta área não apareceu');
      iniciar.click();
      await sleep(1200);
      await confirmarAvisos();
      if (await esperar(() => estaCacando() && lugarAtual() === alvo, 5000)) {
        retomarCaca = false; persistir();
        status(`caçando em ${alvo}`);
      } else throw new Error(`não consegui caçar em ${alvo}`);
    }

    async function abrirMochila() {
      g('aba-mochila')?.click();
      await sleep(500);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(g('atalho-tom'))))) throw new Error('mochila não abriu');
    }

    // ---------- BAÚS ----------
    let abaAnterior = null, semBotao = 0, qtdIgnorada = null, ultimaVisita = 0, esperaBaus = 0;

    function voltarAbaAnterior() {
      if (!abaAnterior) return;
      const aba = g(abaAnterior); abaAnterior = null;
      aba?.click();
    }

    function tickBaus() {
      if (ocupado || pausado || trocouHeroi || foraDoHorario() || emLuta() || Date.now() < esperaBaus) return;
      if (abaAntesDoTom || emTom()) { abaAnterior = null; return; } // você está no Tom: não mexe na tela
      try {
        if (equiparDaAbertura()) return; // saiu algo melhor do baú: equipa em vez de fechar
        const fechar = g('fechar-abertura');
        if (clicavel(fechar)) { fechar.click(); return; }

        const abaMochila = g('aba-mochila');
        if (!abaMochila) return;
        const qtd = numero($('.nav__marca', abaMochila)?.textContent || 0);
        if (qtd !== qtdIgnorada) qtdIgnorada = null;
        const temBadge = qtd > 0 && qtdIgnorada === null;
        const naMochila = abaMochila.getAttribute('aria-current') === 'page';

        if (naMochila) {
          ultimaVisita = Date.now();
          const abrir = $('[data-guia="abrir-todos"], .mochila__abrir-baus');
          if (clicavel(abrir)) {
            const n = numero(abrir.textContent) || 1;
            abrir.click();
            esperaBaus = Date.now() + 3500; // o botão ainda aparece por um instante: não conta 2x
            stats.bausSessao += n; stats.baus += n; persistir(); render();
            status(`abriu ${n} baú${n > 1 ? 's' : ''}`);
            semBotao = 0;
            return;
          }
          if (temBadge && ++semBotao < CONFIG.tentativasSemBotao) return;
          if (temBadge) qtdIgnorada = qtd;
          semBotao = 0;
          voltarAbaAnterior();
          return;
        }

        if (temBadge || Date.now() - ultimaVisita >= CONFIG.checarMochilaACadaMs) {
          abaAnterior = abaAtual();
          abaMochila.click();
        }
      } catch (e) { console.error('[bot-calibia]', e); status('erro (baús): ' + e.message); }
    }

    // ---------- CHAVE DO DESERTO ----------
    async function abrirTelaDaChave(nome = CONFIG.masmorra) {
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-masmorras'))))) throw new Error('Tom não abriu');
      g('servico-masmorras').click();
      const linha = await esperar(() => $$('.linha-encomenda').find((l) => visivel(l) && $('.linha-encomenda__nome', l)?.innerText.trim() === nome));
      if (!linha) throw new Error(`"${nome}" não encontrada no Tom`);
      linha.click();
      if (!(await esperar(() => visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('tela da chave não abriu');
      await sleep(300);
    }

    function lerTelaDaChave() {
      const tela = textoTela();
      const naMochila = (tela.match(/na mochila:\s*(\d+)/) || [])[1];
      const pedidos = [...tela.matchAll(/(\d+)\/(\d+)\s*\n\s*na mochila/g)];
      const entregues = pedidos.filter((m) => m[1] === m[2]).length;
      return {
        chaves: naMochila != null ? +naMochila : null,
        progresso: pedidos.length ? `${entregues}/${pedidos.length}` : '—',
      };
    }

    // faz as chaves de todas as masmorras marcadas (janela das Chaves)
    async function fazerChave() {
      const alvos = masmorrasChave.length ? masmorrasChave : [CONFIG.masmorra];
      const msgs = [];
      for (const nome of alvos) {
        try { msgs.push(await fazerChaveDe(nome)); } catch (e) { msgs.push(`${nome}: ${e.message}`); }
      }
      status(msgs.join(' · '));
    }

    async function fazerChaveDe(nome) {
      status(`indo no Tom (${nome})…`);
      await abrirTelaDaChave(nome);
      let info = lerTelaDaChave();
      const chavesAntes = info.chaves;
      let entregas = 0;

      for (let i = 0; i < 20; i++) {
        const botao = $('.bancada__acao', telaAtual() || document);
        if (!clicavel(botao) || botao.classList.contains('botao--falta')) break;
        botao.click();
        entregas++;
        await sleep(1200);
        // fecha qualquer janela de "chave pronta"
        if (clicavel(g('fechar-abertura'))) { g('fechar-abertura').click(); await sleep(500); }
        // se a tela saiu da chave, volta pra ela
        if (!visivel($('.bancada__acao', telaAtual() || document))) await abrirTelaDaChave(nome);
      }

      info = lerTelaDaChave();
      const feitas = chavesAntes != null && info.chaves != null ? Math.max(0, info.chaves - chavesAntes) : 0;
      stats.chaves += feitas;
      if (nome === CONFIG.masmorra) { stats.chavesNaMochila = info.chaves; stats.progresso = info.progresso; }
      persistir();
      // volta pra lista: a janela das Chaves lê as quantidades atualizadas
      $$('.botao-voltar').find(visivel)?.click();
      await sleep(500);
      lerTelaChaves();

      const curto = nome.replace(/^(Masmorra d[aoe]s? |Ruínas de |Salões dos |Torre d[oa] |Cidadela d[oa] )/, '');
      if (feitas) return `${curto}: fez ${feitas} chave${feitas > 1 ? 's' : ''} 🗝️`;
      if (entregas) return `${curto}: entregou ${entregas}x (${info.progresso})`;
      return `${curto}: nada para entregar (${info.progresso})`;
    }

    // ---------- VENDA ----------
    const CLASSES = ['guerreiro', 'arqueiro', 'mago'];
    const TIPOS_DE_CLASSE = ['arma', 'escudo', 'aljava', 'livro'];
    const minhaClasse = () => {
      const m = document.body.innerText.match(/(Guerreir[oa]|Arqueir[oa]|Mag[oa])\s*·\s*Nv/i);
      return m ? m[1].toLowerCase().replace(/a$/, 'o') : null;
    };

    let ultimoAberto = null;

    // Lê cada tipo de equipamento na mochila: veredito, tipo, classe, nível e quantidade
    async function lerEquipamentos() {
      ultimoAberto = null;
      g('categoria-mochila-equipamentos')?.click();
      await sleep(400);
      const elementos = $$('.mochila__item[data-guia^="item-"]').filter(visivel);
      const copias = {};
      for (const e of elementos) { const n = e.getAttribute('data-guia').slice(5); copias[n] = (copias[n] || 0) + 1; }

      const classeDoHeroi = minhaClasse();
      const itens = [];
      for (const nome of Object.keys(copias)) {
        const item = g('item-' + nome);
        if (!visivel(item)) continue;
        item.click();
        ultimoAberto = nome; // o item aberto perde o data-guia (vira --selecionado)
        await sleep(250);
        const veredito = g('veredito');
        const painelItem = veredito?.closest('.detalhe-item') || $('.detalhe-item');
        const texto = painelItem?.innerText || '';
        const linhaTipo = ($('.detalhe-item__texto', painelItem || document)?.innerText.split('\n')[1] || '').toLowerCase();
        // palavra inteira: "Armadura" não pode contar como "Arma"
        const primeiraPalavra = linhaTipo.trim().split(/[\s·]+/)[0];
        const tipo = TIPOS_DE_CLASSE.includes(primeiraPalavra) ? primeiraPalavra : null;
        let classe = (texto.match(/só para (guerreiro|arqueiro|mago)/i) || [])[1]?.toLowerCase() || null;
        if (!classe && tipo && veredito && !veredito.classList.contains('detalhe-item__veredito--classe')) classe = classeDoHeroi;
        const mais = numero((nome.match(/\+(\d+)/) || [])[1]);
        const grau = numero((nome.match(/\*(\d+)/) || [])[1]);
        itens.push({
          nome,
          melhor: !!veredito && veredito.classList.contains('detalhe-item__veredito--melhor'),
          titulo: $('.detalhe-item__nome', painelItem || document)?.innerText.trim() || '',
          copias: copias[nome],
          base: !!veredito && (CONFIG.vereditosParaVender.some((c) => veredito.classList.contains(c)) || (venderQualidade.classe && !veredito.classList.contains('detalhe-item__veredito--melhor') && !/melhor/i.test(veredito.innerText))) && clicavel(g('destino-comerciante')),
          precoCom: numero((gv('destino-comerciante')?.innerText.match(/([\d.]+)\s*de ouro/) || [])[1]),
          precoMerc: numero((gv('destino-mercado')?.innerText.match(/([\d.]+)\s*de ouro/) || [])[1]),
          vendivel: !!veredito && (CONFIG.vereditosParaVender.some((c) => veredito.classList.contains(c)) || (venderQualidade.classe && !veredito.classList.contains('detalhe-item__veredito--melhor') && !/melhor/i.test(veredito.innerText))) && clicavel(g('destino-comerciante'))
          && (!mais || venderQualidade.mais) && (!grau || venderQualidade.grau),
          tipo, classe, mais, grau,
          nivel: numero((texto.match(/Nível\s*(\d+)/) || [])[1]),
        });
      }
      return itens;
    }

    // Decide o que vender, reservando itens de classe para a chave (os de menor nível)
    function decidirVenda(itens) {
      const reservados = new Set();
      for (const i of itens) if (nuncaVender(i.titulo)) reservados.add(i.nome); // 🛡️ lista "nunca vende"
      if (!venderChave && CONFIG.reservaPorClasse > 0) {
        for (const classe of CLASSES) {
          const daClasse = itens
            .filter((i) => i.vendivel && i.tipo && i.classe === classe && i.nivel >= 10) // travados/selados não contam
            .sort((a, b) => a.nivel - b.nivel);
          let guardados = 0;
          for (const i of daClasse) {
            if (guardados >= CONFIG.reservaPorClasse) break;
            reservados.add(i.nome);
            guardados += i.copias;
          }
        }
      }
      return {
        vender: itens.filter((i) => i.vendivel && !reservados.has(i.nome) && !guardarParaOficina(i)).map((i) => i.nome),
        reservados: [...reservados],
      };
    }

    async function vender() {
      status('analisando equipamentos…');
      await abrirMochila();
      let itens = await lerEquipamentos();
      if (CONFIG.equiparMelhor && itens.some((i) => i.melhor)) {
        try { if (await equiparMelhores(itens)) { await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); status('equipar: ' + e.message); await sairDeSubtelas(); await abrirMochila(); itens = await lerEquipamentos(); }
      }
      if (CONFIG.anunciarMercado) {
        try { if (await anunciarNoMercado(itens)) { await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); status('mercado: ' + e.message); await sairDeSubtelas(); await abrirMochila(); itens = await lerEquipamentos(); }
      }
      if (CONFIG.anunciarMercado && CONFIG.mercadoBaixarHoras > 0 && ofertasBot.length && Date.now() - revisouPrecos > 6 * 3600000) {
        revisouPrecos = Date.now(); persistir();
        try { await revisarPrecos(); } catch (e) { console.error('[bot-calibia]', e); status('mercado: ' + e.message); await sairDeSubtelas(); }
        await abrirMochila(); itens = await lerEquipamentos();
      }
      if (CONFIG.desmancharSobras || CONFIG.forjarSobras) {
        try { if (await cuidarDaOficina(itens)) { await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); status('ferreiro: ' + e.message); await sairDeSubtelas(); await abrirMochila(); itens = await lerEquipamentos(); }
      }
      const { vender: lista, reservados } = decidirVenda(itens);
      const naOficina = itens.filter((i) => guardarParaOficina(i) && !reservados.includes(i.nome)).reduce((s, i) => s + i.copias, 0);
    if (!lista.length) { status(`nada para vender${reservados.length ? ` (${reservados.length} guardado(s) p/ chave)` : ''}${naOficina ? ` · ${naOficina} sobra(s) guardada(s) p/ o Ferreiro` : ''}`); return; }

      // abre a tela do Comerciante por um item da lista (ele já vem marcado).
      // Se o último item lido estiver na lista, ele já está aberto (e sem data-guia).
      const jaAberto = lista.includes(ultimoAberto) ? ultimoAberto : null;
      const primeiro = jaAberto || lista.find((n) => visivel(g('item-' + n)));
      if (!primeiro) throw new Error('item para vender não encontrado na mochila');
      if (!jaAberto) { g('item-' + primeiro).click(); await sleep(300); }
      const botaoVender = await esperar(() => clicavel(g('destino-comerciante')) && g('destino-comerciante'));
      if (!botaoVender) throw new Error('botão Vender do item não apareceu');
      botaoVender.click();
      if (!(await esperar(() => visivel(g('vender')) && visivel(g('marcar-todos'))))) throw new Error('tela do Comerciante não abriu');

      for (const nome of lista.filter((n) => n !== primeiro)) {
        const linha = g('oferta-' + nome);
        if (linha && !linha.classList.contains('linha-espolio--marcada')) { linha.click(); await sleep(150); }
      }
      await sleep(300);

      // conferência: só podem estar marcados os itens da lista
      const marcadas = $$('.linha-espolio--marcada');
      if (marcadas.length !== lista.length) {
        status(`conferência falhou (${marcadas.length} marcados, esperado ${lista.length}) — cancelado`);
        $$('button').find((b) => b.innerText.trim() === 'Desmarcar' && visivel(b))?.click();
        return;
      }
      const qtdItens = marcadas.reduce((s, l) => s + (numero((l.innerText.match(/(\d+) na mochila/) || [])[1]) || 1), 0);
      const totalOuro = numero(g('vender').innerText);

      g('vender').click();
      const confirmar = await esperar(() => clicavel(g('confirmar-venda')) && g('confirmar-venda'));
      if (!confirmar) throw new Error('confirmação não apareceu');
      confirmar.click();
      await sleep(1200);

      stats.vendidos += qtdItens; stats.ouro += totalOuro; persistir();
      status(`vendeu ${qtdItens} ite${qtdItens > 1 ? 'ns' : 'm'} por ${fmt(totalOuro)} de ouro`);
    }

    // ---------- ESPÓLIOS PRO TOM ----------
    // Raridade vem da linha: "Raro · 20 na mochila", "Incomum · 7 na mochila" ou só "33 na mochila" (comum)
    function lerLinhaEspolio(linha) {
      const nome = $('.linha-espolio__nome', linha)?.innerText.trim() || '';
      const sub = $('.linha-espolio__sub', linha)?.innerText.trim() || '';
      const travado = /Travado/i.test(sub) || !$('.linha-espolio__preco', linha);
      const raridade = /^Raro/i.test(sub) ? 'raro' : /^Incomum/i.test(sub) ? 'incomum' : 'comum';
      const qtd = numero((sub.match(/(\d[\d.]*)\s*na mochila/) || [])[1]);
      return { linha, nome, raridade, qtd, travado };
    }

    async function venderEspolios(soSimular = false) {
      const permitidas = Object.keys(raridades).filter((r) => raridades[r]);
      if (!permitidas.length) { status('espólios: nenhuma raridade marcada'); return; }

      // coleção ligada: doa antes, para a venda não levar o que falta na coleção
      if (tarefas.colecao.ligada && !soSimular) {
        try { await doarColecao(); } catch (e) { console.error('[bot-calibia]', e); status('coleção: ' + e.message); }
      }
      status('indo vender espólios no Tom…');
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-vender'))))) throw new Error('Tom não abriu');
      g('servico-vender').click();
      if (!(await esperar(() => $$('.linha-espolio').some(visivel) && visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('tela de espólios não abriu');
      await sleep(300);

      const protegidos = [...CONFIG.espoliosProtegidos, ...(contrato?.espolios || [])].map((n) => n.toLowerCase());
      const alvos = $$('.linha-espolio').filter(visivel).map(lerLinhaEspolio)
        .filter((e) => e.nome && !e.travado && raridades[e.raridade] && !protegidos.includes(e.nome.toLowerCase()));
      if (soSimular) return alvos.map((e) => `${e.nome} (${e.raridade}, ${e.qtd})`);
      if (!alvos.length) { status(`espólios: nada para vender (${permitidas.join(', ')})`); return; }

      for (const e of alvos) {
        if (!e.linha.classList.contains('linha-espolio--marcada')) { e.linha.click(); await sleep(120); }
      }
      await sleep(300);

      // conferência: só os alvos podem estar marcados
      const marcadas = $$('.linha-espolio--marcada').filter(visivel).map(lerLinhaEspolio);
      const nomesAlvo = new Set(alvos.map((e) => e.nome));
      const intrusos = marcadas.filter((m) => !nomesAlvo.has(m.nome));
      if (intrusos.length || marcadas.length !== alvos.length) {
        status(`espólios: conferência falhou (${marcadas.length}/${alvos.length}) — cancelado`);
        $$('button').find((b) => b.innerText.trim() === 'Desmarcar' && visivel(b))?.click();
        return;
      }
      const qtdTotal = marcadas.reduce((s, m) => s + m.qtd, 0);
      const marcas = numero($('.bancada__acao', telaAtual() || document).innerText);

      $('.bancada__acao', telaAtual() || document).click();
      const confirmar = await esperar(() => clicavel(g('confirmar-venda-tom')) && g('confirmar-venda-tom'));
      if (!confirmar) throw new Error('confirmação do Tom não apareceu');
      confirmar.click();
      await sleep(1200);

      stats.espolios += qtdTotal; stats.marcas += marcas; persistir();
      status(`vendeu ${fmt(qtdTotal)} espólios (${alvos.length} tipos) por ${fmt(marcas)} Marcas`);
    }

    // ---------- COLEÇÃO DE ESPÓLIOS DO TOM ----------
    // Doa ao Tom os espólios que a coleção ainda aceita (cada um conta para os troféus).
    // Nunca doa os protegidos (CONFIG.espoliosProtegidos) nem os que o contrato ainda pede.
    function lerLinhaColecao(linha) {
      const nome = $('.linha-espolio__nome', linha)?.innerText.trim() || '';
      const sub = $('.linha-espolio__sub', linha)?.innerText.trim() || '';
      return { linha, nome, travado: /Travado/i.test(sub), qtd: numero((sub.match(/(\d[\d.]*)\s*na mochila/) || [])[1]) };
    }

    async function doarColecao(soSimular = false) {
      status('coleção: indo no Tom…');
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-colecao'))))) throw new Error('Tom não abriu');
      g('servico-colecao').click();
      if (!(await esperar(() => visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('coleção não abriu');
      await sleep(400);

      const protegidos = [...CONFIG.espoliosProtegidos, ...(contrato?.espolios || [])].map((n) => n.toLowerCase());
      const alvos = $$('[data-guia="colecao-espolio"]').filter(visivel).map(lerLinhaColecao)
        .filter((e) => e.nome && !e.travado && !protegidos.includes(e.nome.toLowerCase()));
      if (soSimular) return alvos.map((e) => `${e.nome} (${e.qtd})`);
      if (!alvos.length) { status('coleção: nada para doar'); return; }

      for (const e of alvos) {
        if (!e.linha.classList.contains('linha-espolio--marcada')) { e.linha.click(); await sleep(150); }
      }
      await sleep(300);

      // conferência: só os alvos podem estar marcados
      const marcadas = $$('.linha-espolio--marcada').filter(visivel).map(lerLinhaColecao);
      const nomesAlvo = new Set(alvos.map((e) => e.nome));
      if (marcadas.length !== alvos.length || marcadas.some((m) => !nomesAlvo.has(m.nome))) {
        status(`coleção: conferência falhou (${marcadas.length}/${alvos.length}) — cancelado`);
        $$('button').find((b) => b.innerText.trim() === 'Desmarcar' && visivel(b))?.click();
        return;
      }
      const acao = $('.bancada__acao', telaAtual() || document);
      if (!acaoLivre(acao) || !/Doar/i.test(acao.innerText)) { status(`coleção: botão Doar indisponível (${acao?.innerText.trim() || '—'})`); return; }
      const qtd = numero(acao.innerText) || marcadas.reduce((s, m) => s + m.qtd, 0);

      acao.click();
      const confirmar = await esperar(() => clicavel(g('confirmar-doar')) && g('confirmar-doar'));
      if (!confirmar) throw new Error('confirmação da doação não apareceu');
      confirmar.click();
      await sleep(1200);

      stats.doados += qtd; persistir();
      status(`coleção: doou ${fmt(qtd)} espólios (${alvos.length} tipo${alvos.length > 1 ? 's' : ''}) 🏆`);
    }

    // ---------- MASMORRA ----------
    // entra nas masmorras marcadas (janela das Masmorras), em rodízio, pulando as sem chave
    async function entrarMasmorra() {
      if (emLuta()) return;
      if (contrato?.lutaPronta) { status('masmorra: esperando a luta do chefe'); return; }
      const nv = meuNivel();
      const marcadas = masmorrasEntrar.length ? masmorrasEntrar : [CONFIG.masmorraId];
      const ok = marcadas.filter((id) => {
        const d = dungeonsConhecidas.find((x) => x.id === id);
        const k = chavesDe(id);
        return (!d || (!d.fechada && d.nivel <= nv)) && (k === undefined || k > CONFIG.chavesDeReserva) && !masmorraEmPausa(id);
      });
      if (!ok.length) { status('masmorra: nenhuma marcada com chave'); return; }
      const id = ok[(ok.indexOf(ultimaMasmorra) + 1) % ok.length];
      ultimaMasmorra = id; persistir();
      await entrarNaMasmorra(id);
    }

    async function entrarNaMasmorra(id) {
      g('aba-mapa')?.click();
      await sleep(400);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(gv('aba-mapa-dungeons'))))) throw new Error('mapa não abriu');
      let card = null;
      for (let tentativa = 0; tentativa < 2 && !card; tentativa++) {
        gv('aba-mapa-dungeons').click();
        card = await esperar(() => clicavel(gv(id)) && gv(id), 6000);
      }
      if (!card) throw new Error('masmorra não encontrada no mapa');
      card.click();
      const MODOS = ['normal', 'dificil', 'pesadelo'];
      let modo = MODOS.includes(modoDe(id)) ? modoDe(id) : 'normal';
      if (!(await esperar(() => visivel(gv('categoria-' + modo)) || visivel(gv('categoria-normal'))))) throw new Error('tela da masmorra não abriu');
      // modo ainda travado nesta masmorra: usa o maior liberado
      while (MODOS.indexOf(modo) > 0 && (!gv('categoria-' + modo) || gv('categoria-' + modo).classList.contains('categorias__item--travada'))) modo = MODOS[MODOS.indexOf(modo) - 1];
      // se o modo já deu todo o Domínio o jogo bloqueia ("Domínio completo · siga no Difícil"): sobe um modo
      for (let i = MODOS.indexOf(modo); i < MODOS.length; i++) {
        modo = MODOS[i];
        const aba = gv('categoria-' + modo);
        if (!aba || aba.classList.contains('categorias__item--travada')) { status(`masmorra: os modos liberados já deram todo o Domínio (${modo})`); return; }
        if (aba.getAttribute('aria-selected') !== 'true') { aba.click(); await sleep(500); }
        // espera o modo ficar selecionado e o botão dele aparecer (a tela troca com atraso)
        const acao = await esperar(() => {
          const a = $('.bancada__acao', telaAtual() || document);
          return aba.getAttribute('aria-selected') === 'true' && visivel(a) && a.innerText.trim() && a;
        }, 5000);
        if (!acao) throw new Error(`botão da masmorra não apareceu (${modo})`);
        if (!/Domínio completo/i.test(acao.innerText)) break;
      }
      const tela = await esperar(() => { const t = textoTela(); return /Gasta 1 ao entrar/.test(t) && t; }, 4000);
      if (!tela) throw new Error('não consegui ler as chaves da masmorra');
      const chaves = numero((tela.match(/Gasta 1 ao entrar\s*·\s*você tem (\d+)/) || [])[1]);
      const marcasTenho = numero((tela.match(/Marcas pagas ao entrar\s*·\s*você tem ([\d.]+)/) || [])[1]);
      const custo = numero((tela.match(/Chave d[aoe]s? [^\n]+ e (\d+)/) || [])[1]) || 60;
      stats.chavesMasmorra = chaves; render();
      if (chaves <= CONFIG.chavesDeReserva) { status(`masmorra: sem chaves (${chaves})`); return; }
      if (marcasTenho < custo) { status(`masmorra: Marcas insuficientes (${marcasTenho}/${custo})`); return; }

      const entrar = $('.bancada__acao', telaAtual() || document);
      if (!clicavel(entrar) || !/Entrar/.test(entrar.innerText)) { status(`masmorra: botão Entrar indisponível (${modo})`); return; }
      retomarCaca = true; persistir();
      entrar.click();
      await sleep(900);
      await confirmarAvisos();
      status(`na ${dungeonsConhecidas.find((d) => d.id === id)?.nome || 'masmorra'} (${modo})…`); render();

      const resultado = await esperarLuta();
      stats.masmorras++; stats.chavesMasmorra = chaves - 1;
      // a chave gasta: atualiza a contagem dessa masmorra (janela das Chaves/Masmorras)
      const kd = masmorrasConhecidas.find((x) => x.nome === dungeonsConhecidas.find((d) => d.id === id)?.nome);
      if (kd) kd.qtd = chaves - 1;
      if (/Você venceu/i.test(resultado)) { stats.vitorias++; status('masmorra: vitória! 🏆'); }
      else { stats.derrotas++; aposDerrota(id, modo); }
      persistir();
      await fecharResultados();
    }

    // ---------- CONTRATO DO CHEFE DO DIA ----------
    async function abrirContratos() {
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-chefes'))))) throw new Error('Tom não abriu');
      g('servico-chefes').click();
      if (!(await esperar(() => $$('.chefe-linha').some(visivel)))) throw new Error('contratos não abriram');
      await sleep(300);
    }

    function lerTelaDoContrato() {
      const tela = textoTela();
      const chefe = tela.split('\n')[0].trim();
      const area = (tela.match(/na área: ([^\n]+)/) || [])[1]?.trim() || null;
      const ab = tela.match(/Abates[^\n]*\n\s*([\d.]+)\/([\d.]+)/);
      const abates = ab ? [numero(ab[1]), numero(ab[2])] : null;
      // blocos "Nome\nx/y\nna mochila: n"
      const espolios = [...tela.matchAll(/([^\n]+)\n\s*([\d.]+)\/([\d.]+)\n\s*na mochila: (\d+)/g)]
        .map((m) => ({ nome: m[1].trim(), tem: numero(m[2]), precisa: numero(m[3]) }));
      const acao = $('.bancada__acao', telaAtual() || document);
      return { chefe, area, abates, espolios, acao, acaoTxt: acao?.innerText.replace(/\s+/g, ' ').trim() || '' };
    }

    // linha do Tom: "Gorrak Splitskull / Fortaleza dos Orcs · luta no nível 40 / Sem contrato"
    function lerLinhaChefe(l) {
      const txt = l.innerText;
      const nome = ($('.chefe-linha__nome', l)?.innerText || txt.split('\n').map((x) => x.trim()).find(Boolean) || '').split('\n')[0].trim();
      const situacao = $('.chefe-linha__situacao', l)?.innerText.trim() || '';
      const sub = $('.chefe-linha__sub', l)?.innerText.trim() || '';
      const bg = ($('.chefe-linha__retrato', l)?.style.backgroundImage.match(/url\(["']?([^"')]+)/) || [])[1] || '';
      return {
        linha: l, nome, situacao,
        area: sub.split('·')[0].trim(),
        img: $('.chefe-linha__retrato img', l)?.getAttribute('src') || '',
        bg,
        luta: numero((txt.match(/luta no nível (\d+)/) || [])[1]),
        contratoNv: numero((txt.match(/Contrato a partir do nível (\d+)/) || [])[1]),
        livre: /Sem contrato/i.test(txt),
        ativa: !/Sem contrato|Contrato a partir do nível/i.test(txt),
        doDia: l.classList.contains('chefe-linha--do-dia'),
      };
    }

    const acaoLivre = (a) => clicavel(a) && !a.classList.contains('botao--falta');

    async function cuidarContrato() {
      if (emLuta()) return;
      status('contrato: indo no Tom…');
      await abrirContratos();
      const chefes = $$('.chefe-linha').filter(visivel).map(lerLinhaChefe);
      guardarChefes(chefes);
      const nv = meuNivel();
      let alvo = chefes.find((c) => c.ativa);
      if (!alvo) {
        // 1º o Chefe do dia; senão os marcados no painel, em rodízio (do nível mais alto pro mais baixo)
        const podeFazer = (c) => c.livre && c.luta <= nv;
        const doDia = chefes.find((c) => c.doDia && podeFazer(c));
        const marcados = chefes.filter((c) => chefesMarcados.includes(c.nome) && podeFazer(c)).sort((a, b) => b.luta - a.luta);
        const i = marcados.findIndex((c) => c.nome === ultimoChefe);
        alvo = doDia || (marcados.length ? marcados[(i + 1) % marcados.length] : null);
      }
      if (!alvo) {
        contrato = null; persistir();
        stats.contratoTxt = chefesMarcados.length ? 'nenhum marcado disponível' : 'chefe do dia acima do nível';
        status(`contrato: nada para fazer${chefesMarcados.length ? '' : ' (marque chefes no painel)'}`);
        return;
      }
      alvo.linha.click();
      if (!(await esperar(() => visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('tela do chefe não abriu');
      await sleep(400);

      let info = lerTelaDoContrato();
      if (/^Aceitar/i.test(info.acaoTxt)) {
        if (!acaoLivre(info.acao)) { status(`contrato: não deu pra aceitar (${info.acaoTxt})`); return; }
        info.acao.click();
        await sleep(1500);
        info = lerTelaDoContrato();
        status(`contrato aceito: ${info.chefe}`);
      }

      // entrega o que der
      for (let i = 0; i < 5 && /Entregar/i.test(info.acaoTxt) && acaoLivre(info.acao); i++) {
        info.acao.click();
        await sleep(1200);
        info = lerTelaDoContrato();
      }

      const abatesOk = !info.abates || info.abates[0] >= info.abates[1];
      const faltam = info.espolios.filter((e) => e.tem < e.precisa).map((e) => e.nome);
      const lutaPronta = /Lutar|Enfrentar/i.test(info.acaoTxt) && acaoLivre(info.acao);
      contrato = { chefe: info.chefe, area: info.area, abatesOk, espolios: faltam, lutaPronta };
      stats.contratoTxt = info.abates
        ? `${info.chefe} ${fmt(info.abates[0])}/${fmt(info.abates[1])}`
        : info.chefe;
      persistir(); render();

      if (!lutaPronta) {
        status(`contrato ${info.chefe}: ${info.abates ? `${fmt(info.abates[0])}/${fmt(info.abates[1])} abates` : ''}${faltam.length ? ` · faltam ${faltam.join(', ')}` : ''}`);
        return;
      }

      // tudo pronto: luta com o chefe
      status(`lutando com ${info.chefe}…`);
      retomarCaca = true; persistir();
      info.acao.click();
      await sleep(900);
      await confirmarAvisos();
      const resultado = await esperarLuta();
      if (/venceu|vitória/i.test(resultado)) { stats.chefes++; status(`venceu ${info.chefe}! 👹🏆`); avisar('👹 Chefe vencido', `Você venceu ${info.chefe}!`); }
      else { status(`perdeu para ${info.chefe}`); avisar('👹 Derrota para o chefe', `Perdeu para ${info.chefe}`); }
      ultimoChefe = info.chefe; contrato = null; stats.contratoTxt = '—';
      tarefas.contrato.logo = true; // já pega o próximo contrato
      persistir();
      await fecharResultados();
    }

    // ---------- API ----------
    // ligar/desligar pelo painel fica salvo (o Tampermonkey religa igual na próxima vez)
    const lembrar = (k, v) => { ligados[k] = v; persistir(); };
    const ligar = (nome, atrasoMs = 5000) => {
      const t = tarefas[nome];
      if (t.ligada) return;
      t.ligada = true; t.proxima = Date.now() + atrasoMs;
      status(`${nome}: ligada`); render();
    };
    const desligar = (nome, silencioso) => {
      const t = tarefas[nome]; t.ligada = false; t.proxima = null;
      if (!silencioso) status(`${nome}: desligada`);
      render();
    };

    const api = {
      iniciarBaus() { lembrar('baus', true); if (timerBaus) return; ultimaVisita = 0; timerBaus = setInterval(tickBaus, CONFIG.intervaloMs); status('baús: ligado'); render(); },
      pararBaus() { lembrar('baus', false); clearInterval(timerBaus); timerBaus = null; status('baús: desligado'); render(); },
      iniciarVenda() { lembrar('venda', true); ligar('venda', 20000); },
      pararVenda() { lembrar('venda', false); desligar('venda'); },
      iniciarChave() { lembrar('chave', true); ligar('chave', 5000); },
      pararChave() { lembrar('chave', false); desligar('chave'); },
      iniciarEspolios() { lembrar('espolios', true); ligar('espolios', 35000); },
      pararEspolios() { lembrar('espolios', false); desligar('espolios'); },
      iniciarColecao() { lembrar('colecao', true); ligar('colecao', 25000); },
      pararColecao() { lembrar('colecao', false); desligar('colecao'); },
      iniciarMasmorra() { lembrar('masmorra', true); ligar('masmorra', 60000); },
      pararMasmorra() { lembrar('masmorra', false); desligar('masmorra'); },
      iniciarContrato() { lembrar('contrato', true); ligar('contrato', 10000); },
      pararContrato() { lembrar('contrato', false); desligar('contrato'); contrato = null; persistir(); },
      masmorraAgora() { return executar('masmorra'); },
      contratoAgora() { return executar('contrato'); },
      venderAgora() { return executar('venda'); },
      chaveAgora() { return executar('chave'); },
      espoliosAgora() { return executar('espolios'); },
      colecaoAgora() { return executar('colecao'); },
      atualizarAgora() { return executar('ler'); },
      conquistasAgora() { return executar('conquistas'); },
      iniciarConquistas() { lembrar('conquistas', true); ligar('conquistas', 3000); },
      pararConquistas() { lembrar('conquistas', false); desligar('conquistas'); },
      chefesAgora() { return executar('chefes'); },
      chavesAgora() { return executar('chaves'); },
      masmorrasAgora() { return executar('masmorrasLer'); }, acompanharAgora() { return executar('acomp'); },
      // Mostra o que seria vendido/guardado, sem vender: await botCalibia.simular()
      async simular() {
        if (ocupado) return 'ocupado';
        ocupado = true;
        const abaOrigem = abaAtual();
        try {
          await abrirMochila();
          const itens = await lerEquipamentos();
          return { itens, ...decidirVenda(itens) };
        } finally {
          g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click();
          ocupado = false;
        }
      },
      // Mostra o que seria doado à coleção, sem doar: await botCalibia.simularColecao()
      async simularColecao() {
        if (ocupado) return 'ocupado';
        ocupado = true;
        const abaOrigem = abaAtual();
        try { return await doarColecao(true); }
        finally {
          await sairDeSubtelas();
          g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click();
          ocupado = false;
        }
      },
      // Mostra quais espólios seriam vendidos, sem vender: await botCalibia.simularEspolios()
      async simularEspolios() {
        if (ocupado) return 'ocupado';
        ocupado = true;
        const abaOrigem = abaAtual();
        try { return await venderEspolios(true); }
        finally {
          await sairDeSubtelas();
          g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click();
          ocupado = false;
        }
      },
      // Para tudo agora, sem mudar o que fica salvo como ligado
      parar() {
        clearInterval(timerBaus); timerBaus = null;
        for (const n of Object.keys(tarefas)) desligar(n, true);
        status('tudo parado');
      },
      doacao() { mostrarDoacao(); },
      destruir() { api.parar(); CONFIG.skinHeroi = 'original'; aplicarSkin(); fecharDoacao(); barraAtalhos.remove(); estiloBarra.remove(); clearInterval(timerRelogio); painel.remove(); atalhoTom.remove(); fecharJanelaTom(); fecharJanelaConquistas(); atalhoConq.remove(); atalhoChefes.remove(); fecharJanelaChefes(); atalhoChaves.remove(); fecharJanelaChaves(); atalhoDung.remove(); fecharJanelaMasmorras(); fecharJanelaEst(); atalhoAcomp.remove(); fecharJanelaAcomp(); atalhoChat.remove(); fecharJanelaChat(); estiloTela.remove(); removeEventListener('resize', window.__botCalibiaResize); document.removeEventListener('click', window.__botCalibiaCliqueChat, true); },
      config: CONFIG,
      stats,
      raridades,
    };
    // ---------- atalho flutuante para o Tom ----------
    // 🧔 Tom: abre o Tom no jogo (vira "↩ Voltar" enquanto você está nele)
    // ⧉ janela: abre a janela separada do Tom. Arraste o atalho para mudar de lugar.
    const atalhoTom = document.createElement('div');
    atalhoTom.id = 'bot-calibia-tom';
    atalhoTom.innerHTML = '<button class="bt-tom" title="Abrir o Tom (arraste para mudar de lugar)"></button><button class="bt-janela" title="Abrir a janela separada do Tom">⧉ janela</button>';
    atalhoTom.style.cssText = 'position:fixed;z-index:2147483646;display:flex;flex-direction:column;align-items:center;gap:4px;touch-action:none;user-select:none';
    const botaoTom = atalhoTom.querySelector('.bt-tom'), botaoJanela = atalhoTom.querySelector('.bt-janela');
    botaoTom.style.cssText = 'width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee;color:#f3e9d2;'
      + 'font:22px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px #0008;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0';
    botaoTom.style.position = 'relative'; botaoTom.style.overflow = 'hidden';
    botaoJanela.style.cssText = 'border:1px solid #8a6a2f;border-radius:10px;background:#2a2118ee;color:#ffd36b;font:700 10px system-ui,sans-serif;padding:2px 7px;cursor:pointer;box-shadow:0 2px 8px #0008';
    document.body.appendChild(atalhoTom);
    const posicionarTom = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 110));
      atalhoTom.style.left = x + 'px'; atalhoTom.style.top = y + 'px';
      stats.posTom = { x, y };
    };
    stats.posTom ? posicionarTom(stats.posTom.x, stats.posTom.y) : posicionarTom(innerWidth - 80, innerHeight - 180);
    let arrastouTom = false;
    atalhoTom.addEventListener('pointerdown', (e) => {
      const x0 = e.clientX, y0 = e.clientY, dx = x0 - atalhoTom.offsetLeft, dy = y0 - atalhoTom.offsetTop;
      arrastouTom = false;
      const mover = (ev) => {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastouTom = true;
        if (arrastouTom) posicionarTom(ev.clientX - dx, ev.clientY - dy);
      };
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); if (arrastouTom) persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
    });

    // está numa tela do Tom (ou de dentro dele): aba Mochila aberta, mas sem a tela principal da mochila
    const emTom = () => abaAtual() === 'aba-mochila' && !visivel(g('atalho-tom')) && !!telaAtual();
    let abaAntesDoTom = null;
    function atualizarAtalhoTom() {
      if (abaAntesDoTom && !emTom() && !ocupado) abaAntesDoTom = null; // você saiu do Tom por conta própria
      const voltar = !!(abaAntesDoTom && emTom());
      const html = `<img src="${IMG_TOM}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 12%;${voltar ? 'filter:brightness(.5)' : ''}">`
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font-size:10px;font-weight:700;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${voltar ? '↩ Voltar' : 'Tom'}</span>`;
      if (botaoTom.dataset.html !== html) { botaoTom.dataset.html = html; botaoTom.innerHTML = html; }
    }
    async function esperarBotLivre() {
      if (!ocupado) return true;
      status('Tom: esperando o bot terminar…');
      if (await esperar(() => !ocupado, 30000)) return true;
      status('Tom: o bot ainda está ocupado, tente de novo');
      return false;
    }
    async function abrirTomNoJogo() {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('Tom: não dá para abrir durante a luta'); return; }
      const origem = abaAtual();
      try {
        await abrirMochila();
        g('atalho-tom').click();
        // só vira "Voltar" depois que a tela do Tom abriu de fato
        if (await esperar(emTom, 4000)) abaAntesDoTom = origem && origem !== 'aba-mochila' ? origem : 'aba-caca';
      } catch (e) { status('não consegui abrir o Tom: ' + e.message); }
      atualizarAtalhoTom();
    }
    async function voltarDoTom() {
      const destino = abaAntesDoTom; abaAntesDoTom = null;
      await sairDeSubtelas();
      g(destino)?.click();
      atualizarAtalhoTom();
    }
    botaoTom.addEventListener('click', () => {
      if (arrastouTom) return;
      if (abaAntesDoTom && emTom()) voltarDoTom(); else abrirTomNoJogo();
    });
    botaoJanela.addEventListener('click', () => { if (!arrastouTom) abrirJanelaTom(); });

    // ---------- janela separada do Tom ----------
    // Usa uma janela "picture-in-picture" do Chrome (fica por cima de tudo). Se o navegador
    // não tiver, abre como janela flutuante dentro da página.
    let janelaTom = null; // { raiz, win }
    const HTML_JANELA_TOM = `
      <style>
        .jt{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}
        .jt h3{margin:0 0 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}
        .jt .l{display:flex;justify-content:space-between;gap:8px;margin-top:3px}
        .jt .l b{color:#ffd36b;text-align:right}
        .jt .bts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}
        .jt button{padding:7px 4px;border:1px solid #8a6a2f;border-radius:6px;background:#3a2c1a;color:inherit;font:inherit;font-size:12px;cursor:pointer}
        .jt button:hover{background:#4a3822}
        .jt .st{margin-top:8px;font-size:11px;opacity:.85;min-height:15px}
        .jt .x{background:none;border:0;font-size:15px;padding:0 4px}
      </style>
      <div class="jt">
        <h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_TOM}" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover;object-position:50% 12%;border:1px solid #8a6a2f">Tom</span><span><button class="x" data-jt="atualizar" title="Atualizar os dados">↻</button><button class="x" data-jt="fechar" title="Fechar">✕</button></span></h3>
        <div class="l"><span>Marcas</span><b data-jt="marcasTom">—</b></div>
        <div class="l"><span>Espólios na mochila</span><b data-jt="espoliosTom">—</b></div>
        <div class="l"><span>Chave do Deserto</span><b data-jt="chaveTxt">—</b></div>
        <div class="l"><span>Chaves da masmorra</span><b data-jt="chavesMasmorra">—</b></div>
        <div class="l"><span>Contrato</span><b data-jt="contratoTxt">—</b></div>
        <div class="bts">
          <button data-jt="espolios">🦴 Vender espólios</button>
          <button data-jt="chave">🗝️ Entregar chave</button>
          <button data-jt="contrato">👹 Contrato</button>
          <button data-jt="masmorra">⚔️ Masmorra</button>
          <button data-jt="colecao">🏆 Doar à coleção</button>
          <button data-jt="abrir">Abrir o Tom no jogo</button>
        </div>
        <div class="st" data-jt="status">—</div>
      </div>`;

    // Marcas e espólios são lidos da tela do Tom sempre que ela aparece (sua ou do bot)
    function lerTelaTom() {
      const vender = g('servico-vender');
      if (!visivel(vender)) return;
      // lê da própria tela do Tom (em tela larga o jogo mostra mais de uma tela ao mesmo tempo)
      const tela = vender.closest('.tela__conteudo') || telaAtual();
      const m = (tela?.innerText || '').match(/^\s*Tom\s*\n\s*([\d.]+)\s*\n/);
      if (m) stats.marcasTom = numero(m[1]);
      // "Vender espólios · 775 espólios": o número está no próprio botão
      const e = vender.innerText.match(/(\d[\d.]*)\s+espólios/);
      if (e) stats.espoliosTom = numero(e[1]);
    }

    // ↻ atualizar: passa pelo Tom e lê Marcas, espólios, Chave do Deserto e contrato
    async function lerDadosDoTom() {
      status('Tom: lendo os dados…');
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-vender'))))) throw new Error('Tom não abriu');
      await sleep(300);
      lerTelaTom();
      // Chave do Deserto (as mesmas chaves que abrem a masmorra)
      g('servico-masmorras')?.click();
      const linha = await esperar(() => $$('.linha-encomenda').find((l) => visivel(l) && l.innerText.includes(CONFIG.masmorra)));
      if (linha) {
        linha.click();
        if (await esperar(() => visivel($('.bancada__acao', telaAtual() || document)))) {
          await sleep(300);
          const info = lerTelaDaChave();
          stats.chavesNaMochila = info.chaves; stats.progresso = info.progresso;
          if (info.chaves != null) stats.chavesMasmorra = info.chaves;
        }
      }
      // contrato (só lê a lista, não aceita nada)
      await abrirMochila();
      g('atalho-tom').click();
      if (await esperar(() => visivel(g('servico-chefes')))) {
        g('servico-chefes').click();
        if (await esperar(() => $$('.chefe-linha').some(visivel))) {
          const chefes = $$('.chefe-linha').filter(visivel).map(lerLinhaChefe);
          guardarChefes(chefes);
          const ativa = chefes.find((c) => c.ativa);
          const situacao = ativa && ativa.linha.innerText.split('\n').map((x) => x.trim()).filter((x) => x && x !== '▶').pop();
          stats.contratoTxt = ativa ? `${ativa.nome} · ${situacao}` : 'sem contrato';
        }
      }
      persistir(); render();
      status('Tom: dados atualizados');
    }

    async function abrirJanelaTom() {
      if (janelaTom) { janelaTom.win?.focus(); return; }
      let win = null, raiz;
      if (window.documentPictureInPicture && !documentPictureInPicture.window) { // só uma por vez
        try {
          win = await documentPictureInPicture.requestWindow({ width: 280, height: 320 });
          win.document.title = 'Tom';
          win.document.body.style.cssText = 'margin:0;background:#2a2118';
          raiz = win.document.body;
          win.addEventListener('pagehide', () => { janelaTom = null; });
        } catch (e) { win = null; }
      }
      if (!win) {
        raiz = document.createElement('div');
        raiz.id = 'bot-calibia-janela-tom';
        raiz.style.cssText = `position:fixed;z-index:2147483647;width:260px;border:2px solid #8a6a2f;border-radius:10px;overflow:hidden;box-shadow:0 6px 20px #0008;left:${Math.max(0, innerWidth - 600)}px;top:80px`;
        document.body.appendChild(raiz);
      }
      raiz.innerHTML = HTML_JANELA_TOM;
      janelaTom = { raiz, win };
      if (!win) { // arrastar pela barra de título
        raiz.querySelector('h3').addEventListener('pointerdown', (e) => {
          if (e.target.closest('button')) return;
          const dx = e.clientX - raiz.offsetLeft, dy = e.clientY - raiz.offsetTop;
          const mover = (ev) => { raiz.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 260)) + 'px'; raiz.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; };
          const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); };
          addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
        });
      }
      for (const b of raiz.querySelectorAll('button[data-jt]')) b.addEventListener('click', () => acaoJanelaTom(b.dataset.jt));
      renderJanelaTom();
      // faltando algum dado: busca sozinho ao abrir
      if ([stats.marcasTom, stats.espoliosTom, stats.chavesNaMochila].includes(null) || stats.contratoTxt === '—') acaoJanelaTom('atualizar');
    }
    function fecharJanelaTom() {
      if (!janelaTom) return;
      if (janelaTom.win) janelaTom.win.close(); else janelaTom.raiz.remove();
      janelaTom = null;
    }
    async function acaoJanelaTom(acao) {
      if (acao === 'fechar') return fecharJanelaTom();
      if (acao === 'abrir') return abrirTomNoJogo();
      if (acao === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return api.atualizarAgora(); }
      if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; }
      const fns = { espolios: api.espoliosAgora, chave: api.chaveAgora, contrato: api.contratoAgora, masmorra: api.masmorraAgora, colecao: api.colecaoAgora };
      await fns[acao]?.();
    }
    function renderJanelaTom() {
      if (!janelaTom) return;
      const q = (k) => janelaTom.raiz.querySelector(`[data-jt="${k}"]`);
      if (!q('status')) return;
      q('marcasTom').textContent = fmt(stats.marcasTom);
      q('espoliosTom').textContent = fmt(stats.espoliosTom);
      q('chaveTxt').textContent = stats.chavesNaMochila != null ? `${fmt(stats.chavesNaMochila)} · ${stats.progresso}` : '—';
      q('chavesMasmorra').textContent = fmt(stats.chavesMasmorra);
      q('contratoTxt').textContent = stats.contratoTxt;
      q('status').textContent = el('.bc-status').textContent;
      for (const b of janelaTom.raiz.querySelectorAll('.bts button')) b.disabled = ocupado && b.dataset.jt !== 'abrir';
    }

    // cria uma janela "picture-in-picture" (fica por cima de tudo); se não der, flutua dentro da página.
    // Só pode haver uma picture-in-picture por vez: se já houver (ex.: a do Tom), esta abre dentro da página.
    async function criarJanela(id, largura, altura, html, aoFechar, opcoes = {}) {
      let win = null, raiz;
      if (!opcoes.naPagina && window.documentPictureInPicture && !documentPictureInPicture.window) {
        try {
          win = await documentPictureInPicture.requestWindow({ width: largura, height: altura });
          win.document.body.style.cssText = 'margin:0;background:#2a2118';
          raiz = win.document.body;
          win.addEventListener('pagehide', aoFechar);
        } catch (e) { win = null; }
      }
      if (!win) {
        raiz = document.createElement('div');
        raiz.id = id;
        const p = (stats.posJanelas ||= {})[id]; // posição e tamanho que você deixou
        raiz.style.cssText = `position:fixed;z-index:2147483647;width:${p?.w || largura - 20}px;${p?.h ? `height:${p.h}px;` : 'max-height:85vh;'}overflow:auto;resize:both;min-width:220px;min-height:140px;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;left:${p ? Math.max(0, Math.min(p.x, innerWidth - 100)) : Math.max(0, innerWidth - largura - 300)}px;top:${p ? Math.max(0, Math.min(p.y, innerHeight - 40)) : 60}px`;
        document.body.appendChild(raiz);
      }
      raiz.innerHTML = html;
      if (!win) { // arrastar pela barra de título
        raiz.querySelector('h3').addEventListener('pointerdown', (e) => {
          if (e.target.closest('button') || raiz.dataset.fixo === '1') return; // 📌 fixada: não arrasta
          const dx = e.clientX - raiz.offsetLeft, dy = e.clientY - raiz.offsetTop;
          const mover = (ev) => { raiz.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 100)) + 'px'; raiz.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; };
          const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); guardarPos(); };
          addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
        });
        const guardarPos = () => { stats.posJanelas[id] = { x: raiz.offsetLeft, y: raiz.offsetTop, ...(raiz.dataset.redim ? { w: raiz.offsetWidth, h: raiz.offsetHeight } : (stats.posJanelas[id]?.w ? { w: stats.posJanelas[id].w, h: stats.posJanelas[id].h } : {})) }; persistir(); };
        const w0 = raiz.offsetWidth, h0 = raiz.offsetHeight; let tRed = 0;
        if (window.ResizeObserver) new ResizeObserver(() => { if (Math.abs(raiz.offsetWidth - w0) > 2 || Math.abs(raiz.offsetHeight - h0) > 2) { raiz.dataset.redim = '1'; clearTimeout(tRed); tRed = setTimeout(guardarPos, 400); } }).observe(raiz);
      }
      return { raiz, win };
    }

    // ---------- janela dos Contratos de chefes ----------
    // Ícone redondo próprio (imagem do chefe do contrato atual) + janela com todos os chefes que o
    // seu nível libera: imagem, área, nível, situação e a caixinha "fazer" (a mesma do painel).
    const IMG_CHEFE_PADRAO = location.origin + '/assets/monstros/skeleton-warrior.webp';
    const urlJogo = (u) => (u ? new URL(u, location.origin).href : '');

    // guarda tudo que a lista de contratos mostra (usado pela janela e pelo painel)
    function guardarChefes(chefes) {
      chefesConhecidos = chefes.map(({ nome, luta, contratoNv, area, situacao, img, bg, doDia, ativa }) => ({ nome, luta, contratoNv, area, situacao, img, bg, doDia, ativa }));
      persistir();
    }
    // lê a lista de contratos sempre que ela aparece na tela (sua ou do bot)
    function lerTelaContratos() {
      const linhas = $$('.chefe-linha').filter(visivel);
      if (!linhas.length) return;
      const chefes = linhas.map(lerLinhaChefe);
      if (JSON.stringify(chefes.map((c) => [c.nome, c.situacao])) !== JSON.stringify(chefesConhecidos.map((c) => [c.nome, c.situacao]))) guardarChefes(chefes);
      const ativo = chefes.find((c) => c.ativa);
      if (ativo && ativo.area && contrato?.chefe !== ativo.nome) {
        contrato = { chefe: ativo.nome, area: ativo.area, abatesOk: false, espolios: [], lutaPronta: false };
        stats.contratoTxt = `${ativo.nome} · ${ativo.situacao}`; persistir();
        status(`contrato ${ativo.nome}: vou caçar em ${ativo.area}`);
        if (tarefas.contrato.ligada) tarefas.contrato.proxima = Date.now() + 3000;
      }
    }
    async function lerChefes() {
      status('contratos: lendo…');
      await abrirContratos();
      guardarChefes($$('.chefe-linha').filter(visivel).map(lerLinhaChefe));
      status('contratos: atualizados');
    }
    async function abrirChefeNoJogo(nome) {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try {
        await abrirContratos();
        $$('.chefe-linha').filter(visivel).map(lerLinhaChefe).find((c) => c.nome === nome)?.linha.click();
      } catch (e) { status('contratos: ' + e.message); }
    }

    // ícone flutuante
    const atalhoChefes = document.createElement('button');
    atalhoChefes.id = 'bot-calibia-chefes';
    atalhoChefes.title = 'Contratos de chefes (arraste para mudar de lugar)';
    atalhoChefes.style.cssText = 'position:fixed;z-index:2147483646;width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee center/cover;'
      + 'cursor:pointer;box-shadow:0 4px 14px #0008;padding:0;overflow:hidden;touch-action:none;user-select:none';
    document.body.appendChild(atalhoChefes);
    const posicionarChefes = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 60));
      atalhoChefes.style.left = x + 'px'; atalhoChefes.style.top = y + 'px';
      stats.posChefes = { x, y };
    };
    stats.posChefes ? posicionarChefes(stats.posChefes.x, stats.posChefes.y) : posicionarChefes(innerWidth - 80, innerHeight - 250);
    let arrastouChefes = false;
    atalhoChefes.addEventListener('pointerdown', (e) => {
      const x0 = e.clientX, y0 = e.clientY, dx = x0 - atalhoChefes.offsetLeft, dy = y0 - atalhoChefes.offsetTop;
      arrastouChefes = false;
      const mover = (ev) => {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastouChefes = true;
        if (arrastouChefes) posicionarChefes(ev.clientX - dx, ev.clientY - dy);
      };
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); if (arrastouChefes) persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
    });
    atalhoChefes.addEventListener('click', () => { if (!arrastouChefes) abrirJanelaChefes(); });
    function atualizarAtalhoChefes() {
      const ativo = chefesConhecidos.find((c) => c.ativa);
      const alvo = ativo || chefesConhecidos.find((c) => chefesMarcados.includes(c.nome));
      const html = `<span style="position:absolute;inset:0;background:${alvo?.bg ? `url('${urlJogo(alvo.bg)}') center/cover` : 'none'};opacity:.55"></span>`
        + `<img src="${urlJogo(alvo?.img) || IMG_CHEFE_PADRAO}" alt="" style="position:absolute;inset:4px 4px 10px;width:calc(100% - 8px);height:calc(100% - 14px);object-fit:contain;image-rendering:pixelated">`
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${ativo?.situacao && /Pronto/i.test(ativo.situacao) ? '⚔ Lutar!' : 'Chefes'}</span>`;
      if (atalhoChefes.dataset.html !== html) { atalhoChefes.dataset.html = html; atalhoChefes.style.position = 'fixed'; atalhoChefes.innerHTML = html; }
    }

    let janelaChefes = null;
    const HTML_JANELA_CHEFES = `
      <style>
        .jch{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}
        .jch h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}
        .jch .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
        .jch .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        .jch .tg.on{background:#2f7a3a}
        .jch .lin{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        .jch .lin b{color:#ffd36b;text-align:right}
        .jch .ch{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}
        .jch .ch:hover{background:#3a2c1a}
        .jch .ch.ativo{border-color:#c9a04a;background:#4a3822}
        .jch .ret{flex:none;width:44px;height:44px;border-radius:6px;background:#1a140e center/cover;display:flex;align-items:center;justify-content:center;overflow:hidden}
        .jch .ret img{width:40px;height:40px;object-fit:contain;image-rendering:pixelated}
        .jch .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        .jch .tx small{opacity:.75;font-size:11px}
        .jch .sit{font-size:11px;color:#c9b48a}
        .jch .sit.pronto{color:#7fe08a;font-weight:700}
        .jch .fz{display:flex;flex-direction:column;align-items:center;font-size:10px;gap:2px;cursor:pointer}
        .jch .fz input{accent-color:#c9a04a;margin:0}
        .jch .dia{font-size:10px;color:#ffd36b}
        .jch .st{margin-top:6px;font-size:11px;opacity:.75}
      </style>
      <div class="jch">
        <h3><span style="display:flex;align-items:center;gap:6px"><img data-jch="icone" src="${IMG_CHEFE_PADRAO}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">Contratos de chefes</span><span><button class="x" data-jch="atualizar" title="Atualizar">↻</button><button class="x" data-jch="fechar" title="Fechar">✕</button></span></h3>
        <button class="tg" data-jch="ligar">BOT DE CONTRATOS: DESLIGADO</button>
        <div class="lin"><span>Contrato atual</span><b data-jch="atual">—</b></div>
        <div class="lin"><span>Próxima checagem</span><b data-jch="prox">—</b></div>
        <div data-jch="lista"><div class="st">lendo os contratos…</div></div>
        <div class="st" data-jch="status"></div>
      </div>`;

    async function abrirJanelaChefes() {
      if (janelaChefes) { janelaChefes.win?.focus(); return; }
      janelaChefes = await criarJanela('bot-calibia-janela-chefes', 340, 520, HTML_JANELA_CHEFES, () => { janelaChefes = null; });
      janelaChefes.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jch]');
        if (b?.dataset.jch === 'fechar') return fecharJanelaChefes();
        if (b?.dataset.jch === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('chefes'); }
        if (b?.dataset.jch === 'ligar') return tarefas.contrato.ligada ? api.pararContrato() : api.iniciarContrato();
        if (e.target.closest('.fz')) return; // a caixinha cuida de si
        const linha = e.target.closest('[data-chefe]');
        if (linha) abrirChefeNoJogo(linha.dataset.chefe);
      });
      janelaChefes.raiz.addEventListener('change', (e) => {
        const cx = e.target.closest('input[data-fazer]');
        if (!cx) return;
        const nome = cx.dataset.fazer;
        chefesMarcados = cx.checked ? [...new Set([...chefesMarcados, nome])] : chefesMarcados.filter((n) => n !== nome);
        persistir();
        status(chefesMarcados.length ? `contrato: faz ${chefesMarcados.join(', ')}` : 'contrato: só o Chefe do dia');
      });
      desenhouChefes = '';
      renderJanelaChefes();
      if (!chefesConhecidos.some((c) => c.img)) executar('chefes');
    }
    function fecharJanelaChefes() {
      if (!janelaChefes) return;
      if (janelaChefes.win) janelaChefes.win.close(); else janelaChefes.raiz.remove();
      janelaChefes = null;
    }
    let desenhouChefes = '';
    function renderJanelaChefes() {
      if (!janelaChefes) return;
      const q = (k) => janelaChefes.raiz.querySelector(`[data-jch="${k}"]`);
      if (!q('lista')) return;
      const on = tarefas.contrato.ligada;
      q('ligar').textContent = `BOT DE CONTRATOS: ${on ? 'LIGADO' : 'DESLIGADO'}`;
      q('ligar').classList.toggle('on', on);
      const ativo = chefesConhecidos.find((c) => c.ativa);
      q('atual').textContent = ativo ? `${ativo.nome} · ${ativo.situacao}` : stats.contratoTxt;
      const t = tarefas.contrato;
      q('prox').textContent = tarefaAtual === 'contrato' ? 'cuidando…' : !t.ligada || !t.proxima ? '—'
        : (() => { const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; })();
      q('status').textContent = el('.bc-status').textContent;
      if (ativo?.img) q('icone').src = urlJogo(ativo.img);

      const nv = meuNivel();
      const libera = (c) => Math.max(c.contratoNv || 0, c.luta || 0);
      const lista = chefesConhecidos.filter((c) => c.ativa || libera(c) <= nv);
      const bloqueados = chefesConhecidos.filter((c) => !c.ativa && libera(c) > nv).sort((a, b) => libera(a) - libera(b));
      const chave = JSON.stringify([lista, chefesMarcados, bloqueados.length]);
      if (chave === desenhouChefes) return;
      desenhouChefes = chave;
      const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
      let html = '';
      for (const c of lista) {
        html += `<div class="ch${c.ativa ? ' ativo' : ''}" data-chefe="${esc(c.nome)}" title="Clique para abrir no jogo">`
          + `<span class="ret" style="background-image:url('${esc(urlJogo(c.bg))}')"><img src="${esc(urlJogo(c.img))}" alt=""></span>`
          + `<span class="tx"><b>${esc(c.nome)}${c.doDia ? ' <span class="dia">★ do dia</span>' : ''}</b><small>${esc(c.area)} · luta nv ${c.luta}</small>`
          + `<span class="sit${/Pronto/i.test(c.situacao) ? ' pronto' : ''}">${esc(c.situacao)}</span></span>`
          + `<label class="fz" title="O bot faz este chefe (em rodízio com os outros marcados)"><input type="checkbox" data-fazer="${esc(c.nome)}"${chefesMarcados.includes(c.nome) ? ' checked' : ''}>fazer</label></div>`;
      }
      if (!lista.length) html = '<div class="st">nenhum chefe liberado ainda — toque em ↻</div>';
      if (bloqueados.length) html += `<div class="st">+${bloqueados.length} bloqueados · próximo: ${esc(bloqueados[0].nome)} (nível ${libera(bloqueados[0])})</div>`;
      q('lista').innerHTML = html;
    }

    // ---------- janela das Chaves das masmorras ----------
    // Ícone redondo próprio (imagem da chave) + janela com todas as masmorras do Tom: ícone da chave,
    // quantas você tem, espólios entregues para a próxima e a caixinha "fazer" (o bot faz essas chaves).
    function lerLinhaEncomenda(l) {
      const m = ($('.linha-encomenda__texto', l)?.innerText || '').match(/(\d+)\/(\d+)/);
      return {
        linha: l,
        nome: $('.linha-encomenda__nome', l)?.innerText.trim() || '',
        chave: $('.linha-encomenda__icone', l)?.getAttribute('title') || '',
        img: $('.linha-encomenda__icone img', l)?.getAttribute('src') || '',
        qtd: numero($('.slot__quantidade', l)?.innerText || 0),
        entregues: m ? +m[1] : 0, total: m ? +m[2] : 0,
      };
    }
    function guardarMasmorras(lista) {
      masmorrasConhecidas = lista.map(({ nome, chave, img, qtd, entregues, total }) => ({ nome, chave, img, qtd, entregues, total }));
      const deserto = masmorrasConhecidas.find((m) => m.nome === CONFIG.masmorra);
      if (deserto) { stats.chavesNaMochila = deserto.qtd; stats.chavesMasmorra = deserto.qtd; stats.progresso = `${deserto.entregues}/${deserto.total}`; }
      persistir();
    }
    // lê a lista de chaves sempre que ela aparece na tela (sua ou do bot)
    function lerTelaChaves() {
      const linhas = $$('.linha-encomenda').filter(visivel);
      if (!linhas.length) return;
      const lista = linhas.map(lerLinhaEncomenda);
      if (JSON.stringify(lista.map((m) => [m.nome, m.qtd, m.entregues])) !== JSON.stringify(masmorrasConhecidas.map((m) => [m.nome, m.qtd, m.entregues]))) guardarMasmorras(lista);
    }
    async function abrirListaDeChaves() {
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-masmorras'))))) throw new Error('Tom não abriu');
      g('servico-masmorras').click();
      if (!(await esperar(() => $$('.linha-encomenda').some(visivel)))) throw new Error('lista de chaves não abriu');
      await sleep(300);
    }
    async function lerChaves() {
      status('chaves: lendo…');
      await abrirListaDeChaves();
      guardarMasmorras($$('.linha-encomenda').filter(visivel).map(lerLinhaEncomenda));
      status('chaves: atualizadas');
    }
    async function abrirChaveNoJogo(nome) {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try {
        await abrirListaDeChaves();
        $$('.linha-encomenda').filter(visivel).map(lerLinhaEncomenda).find((m) => m.nome === nome)?.linha.click();
      } catch (e) { status('chaves: ' + e.message); }
    }

    // ícone flutuante
    const atalhoChaves = document.createElement('button');
    atalhoChaves.id = 'bot-calibia-chaves';
    atalhoChaves.title = 'Chaves das masmorras (arraste para mudar de lugar)';
    atalhoChaves.style.cssText = 'position:fixed;z-index:2147483646;width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee;'
      + 'cursor:pointer;box-shadow:0 4px 14px #0008;padding:0;overflow:hidden;touch-action:none;user-select:none';
    document.body.appendChild(atalhoChaves);
    const posicionarChaves = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 60));
      atalhoChaves.style.left = x + 'px'; atalhoChaves.style.top = y + 'px';
      stats.posChaves = { x, y };
    };
    stats.posChaves ? posicionarChaves(stats.posChaves.x, stats.posChaves.y) : posicionarChaves(innerWidth - 80, innerHeight - 320);
    let arrastouChaves = false;
    atalhoChaves.addEventListener('pointerdown', (e) => {
      const x0 = e.clientX, y0 = e.clientY, dx = x0 - atalhoChaves.offsetLeft, dy = y0 - atalhoChaves.offsetTop;
      arrastouChaves = false;
      const mover = (ev) => {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastouChaves = true;
        if (arrastouChaves) posicionarChaves(ev.clientX - dx, ev.clientY - dy);
      };
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); if (arrastouChaves) persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
    });
    atalhoChaves.addEventListener('click', () => { if (!arrastouChaves) abrirJanelaChaves(); });
    const IMG_CHAVE_PADRAO = location.origin + '/assets/itens/chave-do-deserto.webp';
    function atualizarAtalhoChaves() {
      const alvo = masmorrasConhecidas.find((m) => masmorrasChave.includes(m.nome)) || masmorrasConhecidas[0];
      const html = `<img src="${urlJogo(alvo?.img) || IMG_CHAVE_PADRAO}" alt="" style="position:absolute;inset:6px 8px 12px;width:calc(100% - 16px);height:calc(100% - 18px);object-fit:contain;image-rendering:pixelated">`
        + (alvo?.qtd ? `<span style="position:absolute;top:4px;right:7px;font:700 11px system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000">${alvo.qtd}</span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Chaves</span>`;
      if (atalhoChaves.dataset.html !== html) { atalhoChaves.dataset.html = html; atalhoChaves.innerHTML = html; }
    }

    let janelaChaves = null;
    const HTML_JANELA_CHAVES = `
      <style>
        .jk{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}
        .jk h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}
        .jk .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
        .jk .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        .jk .tg.on{background:#2f7a3a}
        .jk .lin{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        .jk .lin b{color:#ffd36b;text-align:right}
        .jk .mk{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}
        .jk .mk:hover{background:#3a2c1a}
        .jk .mk.marcada{border-color:#c9a04a}
        .jk .ic{flex:none;position:relative;width:42px;height:42px;border-radius:6px;background:#1a140e;display:flex;align-items:center;justify-content:center}
        .jk .ic img{width:34px;height:34px;object-fit:contain;image-rendering:pixelated}
        .jk .ic i{position:absolute;right:2px;bottom:0;font:700 11px system-ui,sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}
        .jk .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        .jk .tx small{opacity:.75;font-size:11px}
        .jk .bar{height:5px;background:#1a140e;border-radius:3px;margin-top:3px;overflow:hidden}
        .jk .bar i{display:block;height:100%;background:#c9a04a}
        .jk .fz{display:flex;flex-direction:column;align-items:center;font-size:10px;gap:2px;cursor:pointer}
        .jk .fz input{accent-color:#c9a04a;margin:0}
        .jk .st{margin-top:6px;font-size:11px;opacity:.75}
      </style>
      <div class="jk">
        <h3><span style="display:flex;align-items:center;gap:6px"><img data-jk="icone" src="${IMG_CHAVE_PADRAO}" alt="" style="width:24px;height:24px;object-fit:contain;image-rendering:pixelated">Chaves das masmorras</span><span><button class="x" data-jk="atualizar" title="Atualizar">↻</button><button class="x" data-jk="fechar" title="Fechar">✕</button></span></h3>
        <button class="tg" data-jk="ligar">BOT DE CHAVES: DESLIGADO</button>
        <div class="lin"><span>Próxima entrega</span><b data-jk="prox">—</b></div>
        <div data-jk="lista"><div class="st">lendo as chaves…</div></div>
        <div class="st" data-jk="status"></div>
      </div>`;

    async function abrirJanelaChaves() {
      if (janelaChaves) { janelaChaves.win?.focus(); return; }
      janelaChaves = await criarJanela('bot-calibia-janela-chaves', 330, 480, HTML_JANELA_CHAVES, () => { janelaChaves = null; });
      janelaChaves.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jk]');
        if (b?.dataset.jk === 'fechar') return fecharJanelaChaves();
        if (b?.dataset.jk === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('chaves'); }
        if (b?.dataset.jk === 'ligar') return tarefas.chave.ligada ? api.pararChave() : api.iniciarChave();
        if (e.target.closest('.fz')) return; // a caixinha cuida de si
        const linha = e.target.closest('[data-masmorra]');
        if (linha) abrirChaveNoJogo(linha.dataset.masmorra);
      });
      janelaChaves.raiz.addEventListener('change', (e) => {
        const cx = e.target.closest('input[data-fazer-chave]');
        if (!cx) return;
        const nome = cx.dataset.fazerChave;
        masmorrasChave = cx.checked ? [...new Set([...masmorrasChave, nome])] : masmorrasChave.filter((n) => n !== nome);
        persistir();
        status(masmorrasChave.length ? `chaves: faz ${masmorrasChave.join(', ')}` : 'chaves: nenhuma masmorra marcada');
      });
      desenhouChaves = '';
      renderJanelaChaves();
      if (!masmorrasConhecidas.length) executar('chaves');
    }
    function fecharJanelaChaves() {
      if (!janelaChaves) return;
      if (janelaChaves.win) janelaChaves.win.close(); else janelaChaves.raiz.remove();
      janelaChaves = null;
    }
    let desenhouChaves = '';
    function renderJanelaChaves() {
      if (!janelaChaves) return;
      const q = (k) => janelaChaves.raiz.querySelector(`[data-jk="${k}"]`);
      if (!q('lista')) return;
      const on = tarefas.chave.ligada;
      q('ligar').textContent = `BOT DE CHAVES: ${on ? 'LIGADO' : 'DESLIGADO'}`;
      q('ligar').classList.toggle('on', on);
      const t = tarefas.chave;
      q('prox').textContent = tarefaAtual === 'chave' ? 'entregando…' : !t.ligada || !t.proxima ? '—'
        : (() => { const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; })();
      q('status').textContent = el('.bc-status').textContent;
      const chave = JSON.stringify([masmorrasConhecidas, masmorrasChave]);
      if (chave === desenhouChaves) return;
      desenhouChaves = chave;
      const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
      let html = '';
      for (const m of masmorrasConhecidas) {
        const marcada = masmorrasChave.includes(m.nome);
        html += `<div class="mk${marcada ? ' marcada' : ''}" data-masmorra="${esc(m.nome)}" title="Clique para abrir no jogo">`
          + `<span class="ic"><img src="${esc(urlJogo(m.img))}" alt="">${m.qtd ? `<i>${m.qtd}</i>` : ''}</span>`
          + `<span class="tx"><b>${esc(m.nome)}</b><small>${esc(m.chave)} · ${m.qtd || 0} na mochila</small>`
          + `<small>próxima chave: ${m.entregues}/${m.total} espólios</small>`
          + `<span class="bar"><i style="width:${m.total ? Math.round((m.entregues / m.total) * 100) : 0}%"></i></span></span>`
          + `<label class="fz" title="O bot entrega ao Tom o que esta chave pede"><input type="checkbox" data-fazer-chave="${esc(m.nome)}"${marcada ? ' checked' : ''}>fazer</label></div>`;
      }
      if (!masmorrasConhecidas.length) html = '<div class="st">nenhuma masmorra lida ainda — toque em ↻</div>';
      q('lista').innerHTML = html;
      const primeira = masmorrasConhecidas.find((m) => masmorrasChave.includes(m.nome));
      if (primeira?.img) q('icone').src = urlJogo(primeira.img);
    }

    // utilitários das janelas: escapar texto, relógio da próxima vez e ícone redondo arrastável
    const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
    const relogio = (t, nomeT, txt) => (tarefaAtual === nomeT ? txt : !t.ligada || !t.proxima ? '—'
      : (() => { const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; })());
    function fazAtalho(id, titulo, pos, padrao, aoClicar) {
      const b = document.createElement('button');
      b.id = id; b.title = titulo;
      b.style.cssText = 'position:fixed;z-index:2147483646;width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee;'
        + 'cursor:pointer;box-shadow:0 4px 14px #0008;padding:0;overflow:hidden;touch-action:none;user-select:none';
      document.body.appendChild(b);
      const posic = (x, y) => {
        x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 60));
        b.style.left = x + 'px'; b.style.top = y + 'px';
        stats[pos] = { x, y };
      };
      stats[pos] ? posic(stats[pos].x, stats[pos].y) : posic(padrao[0](), padrao[1]());
      let arrastou = false;
      b.addEventListener('pointerdown', (e) => {
        const x0 = e.clientX, y0 = e.clientY, dx = x0 - b.offsetLeft, dy = y0 - b.offsetTop;
        arrastou = false;
        const mover = (ev) => {
          if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastou = true;
          if (arrastou) posic(ev.clientX - dx, ev.clientY - dy);
        };
        const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); if (arrastou) persistir(); };
        addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
      });
      b.addEventListener('click', () => { if (!arrastou) aoClicar(); });
      return b;
    }

    // ---------- janela das Masmorras ----------
    // Ícone redondo próprio (imagem da masmorra) + janela com as masmorras liberadas para o seu nível:
    // imagem, nível, salas, vitórias, selos de domínio, chaves, dificuldade de cada uma e "fazer".
    function lerCardMasmorra(c) {
      const linha = $('.dungeons__linha:not(.dungeons__selos)', c)?.innerText.trim() || '';
      return {
        id: c.getAttribute('data-guia'),
        nome: $('.card-area__nome', c)?.innerText.trim() || '',
        img: $('.card-area__miniatura', c)?.getAttribute('src') || '',
        nivel: numero(($('.card-area__tipo', c)?.innerText.match(/nível (\d+)/) || [])[1]),
        linha,
        vitorias: numero((linha.match(/(\d+) vitórias?/) || [])[1]),
        selos: $$('.dungeons__selo', c).map((s) => ({ nome: s.innerText.trim(), ouro: s.classList.contains('texto-ouro') })),
        fechada: c.classList.contains('card-area--fechada'),
        chega: (c.innerText.match(/Chega em ([\d/]+)/) || [])[1] || '',
      };
    }
    function lerTelaMasmorras() {
      const cards = $$('[data-guia^="masmorra-"].card-area').filter(visivel);
      if (!cards.length) return;
      const lista = cards.map(lerCardMasmorra);
      if (JSON.stringify(lista) !== JSON.stringify(dungeonsConhecidas)) { dungeonsConhecidas = lista; persistir(); }
    }
    async function abrirListaDeMasmorras() {
      g('aba-mapa')?.click();
      await sleep(400);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(g('aba-mapa-dungeons'))))) throw new Error('mapa não abriu');
      g('aba-mapa-dungeons').click();
      if (!(await esperar(() => $$('[data-guia^="masmorra-"]').some(visivel)))) throw new Error('lista de masmorras não abriu');
      await sleep(300);
    }
    async function lerMasmorras() {
      status('masmorras: lendo…');
      await abrirListaDeMasmorras();
      lerTelaMasmorras();
      status('masmorras: atualizadas');
    }
    async function abrirMasmorraNoJogo(id) {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try { await abrirListaDeMasmorras(); gv(id)?.click(); } catch (e) { status('masmorras: ' + e.message); }
    }
    const modoDe = (id) => masmorraModos[id] || (id === CONFIG.masmorraId ? masmorraModo : 'normal');
    const chavesDe = (id) => {
      const d = dungeonsConhecidas.find((x) => x.id === id);
      return d ? masmorrasConhecidas.find((m) => m.nome === d.nome)?.qtd : undefined;
    };

    // ícone flutuante
    const atalhoDung = fazAtalho('bot-calibia-masmorras', 'Masmorras (arraste para mudar de lugar)', 'posMasmorras', [() => innerWidth - 80, () => innerHeight - 390], () => abrirJanelaMasmorras());
    const IMG_DUNG_PADRAO = location.origin + '/assets/dungeon/deserto-tumba.webp';
    function atualizarAtalhoMasmorras() {
      const alvo = dungeonsConhecidas.find((d) => masmorrasEntrar.includes(d.id)) || dungeonsConhecidas[0];
      const naLuta = /masmorra/i.test(document.title);
      const html = `<img src="${urlJogo(alvo?.img) || IMG_DUNG_PADRAO}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;${naLuta ? 'filter:brightness(.6)' : ''}">`
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${naLuta ? '⚔ Lutando' : 'Masmorras'}</span>`;
      if (atalhoDung.dataset.html !== html) { atalhoDung.dataset.html = html; atalhoDung.innerHTML = html; }
    }

    let janelaDung = null;
    const HTML_JANELA_DUNG = `
      <style>
        .jd{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}
        .jd h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}
        .jd .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
        .jd .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        .jd .tg.on{background:#2f7a3a}
        .jd .lin{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        .jd .lin b{color:#ffd36b;text-align:right}
        .jd .dg{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}
        .jd .dg:hover{background:#3a2c1a}
        .jd .dg.marcada{border-color:#c9a04a}
        .jd .im{flex:none;width:54px;height:44px;border-radius:6px;object-fit:cover}
        .jd .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        .jd .tx small{opacity:.75;font-size:11px}
        .jd .selos{display:flex;gap:4px;flex-wrap:wrap;margin-top:2px}
        .jd .selos span{font-size:10px;padding:0 4px;border-radius:4px;background:#1a140e;color:#c9b48a}
        .jd .selos span.ouro{color:#ffd36b}
        .jd .lado{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px}
        .jd .lado select{background:#3a2c1a;color:inherit;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:10px;padding:0}
        .jd .lado input{accent-color:#c9a04a;margin:0}
        .jd .lado label{display:flex;flex-direction:column;align-items:center;cursor:pointer}
        .jd .chv{color:#fff;font-weight:700}
        .jd .st{margin-top:6px;font-size:11px;opacity:.75}
      </style>
      <div class="jd">
        <h3><span style="display:flex;align-items:center;gap:6px"><img data-jd="icone" src="${IMG_DUNG_PADRAO}" alt="" style="width:30px;height:24px;object-fit:cover;border-radius:4px">Masmorras</span><span><button class="x" data-jd="atualizar" title="Atualizar">↻</button><button class="x" data-jd="fechar" title="Fechar">✕</button></span></h3>
        <button class="tg" data-jd="ligar">BOT DE MASMORRAS: DESLIGADO</button>
        <div class="lin"><span>Próxima entrada</span><b data-jd="prox">—</b></div>
        <div class="lin"><span>Vitórias / derrotas (bot)</span><b data-jd="placar">—</b></div>
        <div data-jd="lista"><div class="st">lendo as masmorras…</div></div>
        <div class="st" data-jd="status"></div>
      </div>`;

    async function abrirJanelaMasmorras() {
      if (janelaDung) { janelaDung.win?.focus(); return; }
      janelaDung = await criarJanela('bot-calibia-janela-masmorras', 350, 520, HTML_JANELA_DUNG, () => { janelaDung = null; });
      janelaDung.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jd]');
        if (b?.dataset.jd === 'fechar') return fecharJanelaMasmorras();
        if (b?.dataset.jd === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('masmorrasLer'); }
        if (b?.dataset.jd === 'ligar') return tarefas.masmorra.ligada ? api.pararMasmorra() : api.iniciarMasmorra();
        if (e.target.closest('.lado')) return; // caixinha e dificuldade cuidam de si
        const linha = e.target.closest('[data-dung]');
        if (linha) abrirMasmorraNoJogo(linha.dataset.dung);
      });
      janelaDung.raiz.addEventListener('change', (e) => {
        const cx = e.target.closest('input[data-fazer-dung]');
        if (cx) {
          const id = cx.dataset.fazerDung;
          masmorrasEntrar = cx.checked ? [...new Set([...masmorrasEntrar, id])] : masmorrasEntrar.filter((x) => x !== id);
          persistir();
          status(masmorrasEntrar.length ? `masmorras: entra em ${masmorrasEntrar.length} masmorra(s)` : 'masmorras: nenhuma marcada');
          return;
        }
        const sel = e.target.closest('select[data-modo-dung]');
        if (sel) {
          const id = sel.dataset.modoDung;
          masmorraModos[id] = sel.value;
          if (id === CONFIG.masmorraId) { masmorraModo = sel.value; }
          persistir();
          status(`masmorras: ${dungeonsConhecidas.find((d) => d.id === id)?.nome || id} no ${sel.selectedOptions[0].text}`);
        }
      });
      desenhouDung = '';
      renderJanelaMasmorras();
      if (!dungeonsConhecidas.length) executar('masmorrasLer');
    }
    function fecharJanelaMasmorras() {
      if (!janelaDung) return;
      if (janelaDung.win) janelaDung.win.close(); else janelaDung.raiz.remove();
      janelaDung = null;
    }
    let desenhouDung = '';
    function renderJanelaMasmorras() {
      if (!janelaDung) return;
      const q = (k) => janelaDung.raiz.querySelector(`[data-jd="${k}"]`);
      if (!q('lista')) return;
      const on = tarefas.masmorra.ligada;
      q('ligar').textContent = `BOT DE MASMORRAS: ${on ? 'LIGADO' : 'DESLIGADO'}`;
      q('ligar').classList.toggle('on', on);
      q('prox').textContent = relogio(tarefas.masmorra, 'masmorra', 'na masmorra…');
      q('placar').textContent = `${fmt(stats.vitorias)} / ${fmt(stats.derrotas)}`;
      q('status').textContent = el('.bc-status').textContent;
      const nv = meuNivel();
      const lista = dungeonsConhecidas.filter((d) => !d.fechada && d.nivel <= nv);
      const bloqueadas = dungeonsConhecidas.filter((d) => d.fechada || d.nivel > nv);
      const chave = JSON.stringify([lista, masmorrasEntrar, masmorraModos, masmorraModo, masmorrasConhecidas.map((m) => m.qtd), bloqueadas.length]);
      if (chave === desenhouDung) return;
      desenhouDung = chave;
      let html = '';
      for (const d of lista) {
        const marcada = masmorrasEntrar.includes(d.id);
        const k = chavesDe(d.id);
        const modo = modoDe(d.id);
        html += `<div class="dg${marcada ? ' marcada' : ''}" data-dung="${esc(d.id)}" title="Clique para abrir no jogo">`
          + `<img class="im" src="${esc(urlJogo(d.img))}" alt="">`
          + `<span class="tx"><b>${esc(d.nome)}</b><small>nível ${d.nivel} · ${esc(d.linha)}</small>`
          + `<small>chaves: <span class="chv">${k ?? '?'}</span></small>`
          + (d.selos.length ? `<span class="selos">${d.selos.map((s) => `<span class="${s.ouro ? 'ouro' : ''}">✓ ${esc(s.nome)}</span>`).join('')}</span>` : '')
          + `</span><span class="lado"><select data-modo-dung="${esc(d.id)}" title="Dificuldade (sobe sozinho se o modo já deu todo o Domínio)">`
          + ['normal', 'dificil', 'pesadelo'].map((m) => `<option value="${m}"${m === modo ? ' selected' : ''}>${{ normal: 'Normal', dificil: 'Difícil', pesadelo: 'Pesadelo' }[m]}</option>`).join('')
          + `</select><label title="O bot entra nesta masmorra (em rodízio com as outras marcadas)"><input type="checkbox" data-fazer-dung="${esc(d.id)}"${marcada ? ' checked' : ''}>fazer</label></span></div>`;
      }
      if (!lista.length) html = '<div class="st">nenhuma masmorra lida ainda — toque em ↻</div>';
      if (bloqueadas.length) {
        const prox = bloqueadas.slice().sort((a, b) => a.nivel - b.nivel)[0];
        html += `<div class="st">+${bloqueadas.length} fechadas · próxima: ${esc(prox.nome)} (nível ${prox.nivel}${prox.chega ? `, chega em ${esc(prox.chega)}` : ''})</div>`;
      }
      q('lista').innerHTML = html;
      const primeira = dungeonsConhecidas.find((d) => masmorrasEntrar.includes(d.id));
      if (primeira?.img) q('icone').src = urlJogo(primeira.img);
    }

    // ---------- Conquistas: ícone dedicado + janela ----------
    // Ícone redondo com o troféu; a janela mostra os Pontos de Encanto, os próximos troféus
    // do Bestiário (os monstros da área onde você caça aparecem primeiro) e todos os grupos
    // de Conquistas (Títulos, Medalhas, Troféus, Selos) com ícone e barra de progresso.
    const IMG_CONQ = location.origin + '/assets/itens/trofeu-de-demonio.webp';
    const TIERS = ['bloqueado', 'bronze', 'prata', 'ouro'];
    const PROX_TIER = { bloqueado: 'Bronze', bronze: 'Prata', prata: 'Ouro' };
    function lerCardConquista(c) {
      const chip = $('.servico__chip', c)?.innerText.trim() || '';
      const m = chip.match(/([\d.]+)\s*de\s*([\d.]+)/);
      return { guia: c.getAttribute('data-guia'), nome: $('.servico__nome', c)?.innerText.trim() || '', img: $('.servico__icone img', c)?.getAttribute('src') || '', tem: m ? numero(m[1]) : numero(chip), total: m ? numero(m[2]) : null, dica: $('.servico__curto', c)?.innerText.trim() || '' };
    }
    // lê a tela principal de Conquistas quando ela está aberta (sua ou do bot)
    function lerTelaConquistas() {
      const titulos = g('servico-titulos');
      if (!visivel(titulos)) return false;
      const tela = titulos.closest('.tela__conteudo') || telaAtual();
      const enc = (tela?.innerText || '').match(/Pontos de Encanto:\s*([\d.]+)\s*·\s*próximo:\s*([\d.]+)\/([\d.]+)/);
      const grupos = $$('.servicos__grupo', tela).filter(visivel)
        .map((gr) => ({ titulo: $('.servicos__titulo', gr)?.innerText.trim() || '', itens: $$('.card.servico', gr).filter(visivel).map(lerCardConquista).filter((i) => i.guia && i.nome) }))
        .filter((gr) => gr.itens.length);
      if (!grupos.length) return false;
      const novo = { encanto: enc ? { pontos: numero(enc[1]), prox: numero(enc[2]), meta: numero(enc[3]) } : null, grupos };
      if (JSON.stringify(novo) !== JSON.stringify({ encanto: stats.conquistas?.encanto, grupos: stats.conquistas?.grupos })) { stats.conquistas = { ...novo, quando: Date.now() }; persistir(); }
      else stats.conquistas.quando = Date.now();
      return true;
    }
    // lê a tela do Bestiário (troféus de bronze/prata/ouro de cada monstro)
    function lerTelaBestiario() {
      if (!$$('.titulo-tela__texto').some((t) => visivel(t) && t.innerText.trim() === 'Bestiário')) return false;
      const cards = $$('.conquista').filter((c) => visivel(c) && $('.bestiario-barra', c));
      if (!cards.length) return false;
      const monstros = cards.map((c) => {
        const cls = $('.trofeu', c)?.className || '';
        const txt = $('.bestiario-barra__texto', c)?.innerText.trim() || '';
        const m = txt.match(/([\d.]+)\s*\/\s*([\d.]+)/);
        return { nome: $('.conquista__nome', c)?.innerText.trim() || '', area: c.closest('.conquistas__grupo')?.querySelector('.conquistas__area')?.innerText.trim() || '', img: $('.trofeu__monstro', c)?.getAttribute('src') || '', tier: TIERS.find((t) => cls.includes('trofeu--' + t)) || 'bloqueado', tem: m ? numero(m[1]) : 0, meta: m ? numero(m[2]) : 0 };
      });
      if (JSON.stringify(monstros) !== JSON.stringify(stats.bestiario?.monstros)) { stats.bestiario = { monstros, quando: Date.now() }; persistir(); }
      else stats.bestiario.quando = Date.now();
      return true;
    }
    async function abrirConquistasNoJogo(guia) {
      g('aba-personagem')?.click(); await sleep(500); await sairDeSubtelas();
      const cat = await esperar(() => visivel(g('categoria-conquistas')) && g('categoria-conquistas'));
      if (!cat) throw new Error('Herói não abriu');
      cat.click();
      if (!(await esperar(() => visivel(g('servico-titulos')), 4000))) throw new Error('conquistas não abriram');
      await sleep(300);
      if (guia) g(guia)?.click();
    }
    async function lerConquistas() {
      status('conquistas: lendo…');
      await abrirConquistasNoJogo(); lerTelaConquistas();
      g('aba-conquistas-bestiario')?.click();
      if (await esperar(() => $$('.conquista .bestiario-barra').some(visivel), 4000)) { await sleep(300); lerTelaBestiario(); }
      status('conquistas: atualizadas');
    }
    const atalhoConq = fazAtalho('bot-calibia-conquistas', 'Conquistas (arraste para mudar de lugar)', 'posConq', [() => innerWidth - 80, () => innerHeight - 460], () => abrirJanelaConquistas());
    function atualizarAtalhoConq() {
      const pts = stats.conquistas?.encanto?.pontos;
      const html = `<img src="${IMG_CONQ}" alt="" style="position:absolute;inset:5px 8px 13px;width:calc(100% - 16px);height:calc(100% - 18px);object-fit:contain;image-rendering:pixelated">`
        + (pts != null ? `<span style="position:absolute;top:3px;right:5px;font:700 10px system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000">✨${pts}</span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 9px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Conquistas</span>`;
      if (atalhoConq.dataset.html !== html) { atalhoConq.dataset.html = html; atalhoConq.innerHTML = html; }
    }
    let janelaConq = null;
    const HTML_JANELA_CONQ = `<style>.jc{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.jc h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.jc h4{margin:10px 0 2px;font-size:11px;color:#c9b48a;text-transform:uppercase;letter-spacing:.04em;display:flex;justify-content:space-between}.jc h4 span{text-transform:none;letter-spacing:0;color:#f3e9d2;opacity:.75}.jc .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.jc .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}.jc .tg.on{background:#2f7a3a}.jc .enc{margin-top:6px;padding:6px;border:1px solid #c9a04a88;border-radius:7px;background:#3a2c1a66}.jc .top{display:flex;justify-content:space-between;gap:8px}.jc .top b{color:#ffd36b;white-space:nowrap}.jc .bar{height:5px;background:#1a140e;border-radius:3px;margin-top:3px;overflow:hidden}.jc .bar i{display:block;height:100%;background:#c9a04a}.jc .it{display:flex;align-items:center;gap:8px;margin-top:5px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}.jc .it:hover{background:#3a2c1a}.jc .it.aqui{border-color:#7fe08a99}.jc .ic{flex:none;width:36px;height:36px;border-radius:6px;background:#1a140e;display:flex;align-items:center;justify-content:center}.jc .ic img{width:32px;height:32px;object-fit:contain;image-rendering:pixelated}.jc .tx{flex:1;min-width:0;display:flex;flex-direction:column}.jc .tx small{opacity:.75;font-size:11px}.jc .tier{font-size:10px;padding:0 4px;border-radius:4px;background:#1a140e}.jc .t-bronze{color:#d39a62}.jc .t-prata{color:#d8dde3}.jc .t-ouro{color:#ffd36b}.jc .t-bloqueado{color:#a99}.jc .aquiTx{font-size:10px;color:#7fe08a;font-weight:700}.jc .st{margin-top:6px;font-size:11px;opacity:.75}</style>
      <div class="jc"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_CONQ}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">Conquistas</span><span><button class="x" data-jc="atualizar" title="Atualizar">↻</button><button class="x" data-jc="fechar" title="Fechar">✕</button></span></h3><button class="tg" data-jc="ligar" title="Lê as Conquistas e o Bestiário a cada ${CONFIG.conquistasACadaMin} min">ATUALIZAR SOZINHO: DESLIGADO</button><div data-jc="enc"></div><div data-jc="best"></div><div data-jc="lista"><div class="st">lendo as conquistas…</div></div><div class="st" data-jc="quando"></div></div>`;
    async function abrirJanelaConquistas() {
      if (janelaConq) { janelaConq.win?.focus(); return; }
      janelaConq = await criarJanela('bot-calibia-janela-conq', 340, 560, HTML_JANELA_CONQ, () => { janelaConq = null; });
      janelaConq.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jc]'), linha = e.target.closest('[data-guia-conq]');
        if (b?.dataset.jc === 'fechar') return fecharJanelaConquistas();
        if (b?.dataset.jc === 'atualizar') return acaoConquistas(null, true);
        if (b?.dataset.jc === 'ligar') return tarefas.conquistas.ligada ? api.pararConquistas() : api.iniciarConquistas();
        if (linha) return acaoConquistas(linha.dataset.guiaConq);
      });
      desenhouConq = ''; renderJanelaConquistas();
      if (!stats.conquistas?.grupos || !stats.bestiario) acaoConquistas(null, true);
    }
    function fecharJanelaConquistas() { if (!janelaConq) return; if (janelaConq.win) janelaConq.win.close(); else janelaConq.raiz.remove(); janelaConq = null; }
    async function acaoConquistas(guia, soLer) {
      if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; }
      if (soLer) return executar('conquistas');
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try { await abrirConquistasNoJogo(guia); } catch (e) { status('conquistas: ' + e.message); }
    }
    let desenhouConq = '';
    function renderJanelaConquistas() {
      if (!janelaConq) return;
      const q = (k) => janelaConq.raiz.querySelector(`[data-jc="${k}"]`); if (!q('lista')) return;
      const on = tarefas.conquistas.ligada; q('ligar').textContent = `ATUALIZAR SOZINHO: ${on ? 'LIGADO' : 'DESLIGADO'}`; q('ligar').classList.toggle('on', on);
      const c = stats.conquistas, b = stats.bestiario, aqui = lugarAtual();
      const quando = Math.max(c?.quando || 0, b?.quando || 0);
      q('quando').textContent = (quando ? `lido às ${new Date(quando).toLocaleTimeString().slice(0, 5)}` : '') + (on ? ` · próxima leitura ${relogio(tarefas.conquistas, 'conquistas', 'lendo…')}` : '') + ` · ${el('.bc-status').textContent}`;
      const chave = JSON.stringify([c?.encanto, c?.grupos || c?.itens, b?.monstros, aqui]); if (chave === desenhouConq) return; desenhouConq = chave;
      const pct = (tem, total) => (total ? Math.min(100, Math.round((tem / total) * 100)) : 0);
      const barra = (tem, total) => (total ? `<div class="bar"><i style="width:${pct(tem, total)}%"></i></div>` : '');
      q('enc').innerHTML = c?.encanto ? `<div class="enc" title="Os troféus do bestiário, da coleção e dos chefes enchem a barra dos Encantos, no Ancião"><div class="top"><span>✨ Pontos de Encanto</span><b>${fmt(c.encanto.pontos)}</b></div><div class="top" style="font-size:11px;opacity:.8"><span>próximo ponto</span><span>${fmt(c.encanto.prox)}/${fmt(c.encanto.meta)}</span></div>${barra(c.encanto.prox, c.encanto.meta)}</div>` : '';
      let hb = '';
      if (b?.monstros?.length) {
        const conta = (t) => b.monstros.filter((m) => m.tier === t).length;
        const andando = b.monstros.filter((m) => m.tier !== 'ouro' && m.meta && (m.tem > 0 || m.area === aqui))
          .sort((x, y) => (y.area === aqui) - (x.area === aqui) || y.tem / y.meta - x.tem / x.meta).slice(0, 8);
        hb += `<h4>🐾 Bestiário · próximos troféus <span>${conta('ouro')} ouro · ${conta('prata')} prata · ${conta('bronze')} bronze / ${b.monstros.length}</span></h4>`;
        for (const m of andando) hb += `<div class="it${m.area === aqui ? ' aqui' : ''}" data-guia-conq="aba-conquistas-bestiario" title="Clique para abrir o Bestiário no jogo"><span class="ic"><img src="${esc(urlJogo(m.img))}" alt=""></span><span class="tx"><span class="top"><b style="color:inherit">${esc(m.nome)}</b><b>${fmt(m.tem)}/${fmt(m.meta)}</b></span><small>${esc(m.area)} · <span class="tier t-${m.tier}">${m.tier === 'bloqueado' ? 'sem troféu' : m.tier}</span> → <span class="tier t-${PROX_TIER[m.tier].toLowerCase()}">${PROX_TIER[m.tier]}</span>${m.area === aqui ? ' · <span class="aquiTx">🎯 caçando aqui</span>' : ''}</small>${barra(m.tem, m.meta)}</span></div>`;
        if (!andando.length) hb += '<div class="st">nenhum troféu em andamento</div>';
      }
      q('best').innerHTML = hb;
      const grupos = c?.grupos || (c?.itens ? [{ titulo: '', itens: c.itens }] : []);
      let html = '';
      for (const gr of grupos) {
        html += `<h4>${esc(gr.titulo)}</h4>`;
        for (const i of gr.itens) html += `<div class="it" data-guia-conq="${esc(i.guia)}" title="${esc(i.dica)} — clique para abrir no jogo"><span class="ic">${i.img ? `<img src="${esc(urlJogo(i.img))}" alt="">` : '🏅'}</span><span class="tx"><span class="top"><b style="color:inherit">${esc(i.nome)}</b><b>${i.total ? `${fmt(i.tem)}/${fmt(i.total)}` : fmt(i.tem)}</b></span><small>${esc(i.dica)}</small>${barra(i.tem, i.total)}</span></div>`;
      }
      q('lista').innerHTML = html || '<div class="st">nada lido ainda — toque em ↻</div>';
    }

    // ---------- pausar, horário, derrotas, avisos, estatísticas e backup ----------
    function foraDoHorario() {
      if (!CONFIG.horarioAtivo) return false;
      const agora = new Date(); const m = agora.getHours() * 60 + agora.getMinutes();
      const [hi, mi] = String(CONFIG.horarioInicio).split(':').map(Number);
      const [hf, mf] = String(CONFIG.horarioFim).split(':').map(Number);
      const ini = hi * 60 + mi, fim = hf * 60 + mf;
      if (ini === fim || Number.isNaN(ini) || Number.isNaN(fim)) return false;
      return ini < fim ? !(m >= ini && m < fim) : !(m >= ini || m < fim); // aceita horário que vira a noite (ex.: 22h às 6h)
    }
    function avisar(titulo, texto) {
      console.log('[bot-calibia]', titulo, '·', texto);
      try { if (CONFIG.notificar && window.Notification && Notification.permission === 'granted') new Notification(titulo, { body: texto, icon: IMG_CALIBIA }); } catch {}
    }
    function masmorraEmPausa(id) { const d = derrotasDung[id]; return !!(d?.ate && Date.now() < d.ate); }
    function aposDerrota(id, modo) {
      const nome = dungeonsConhecidas.find((d) => d.id === id)?.nome || id;
      const MODOS = ['normal', 'dificil', 'pesadelo'], NOMES = ['Normal', 'Difícil', 'Pesadelo'];
      const i = MODOS.indexOf(modo), partes = [];
      if (CONFIG.descerAposDerrota && i > 0) {
        masmorraModos[id] = MODOS[i - 1];
        if (id === CONFIG.masmorraId) masmorraModo = MODOS[i - 1];
        partes.push(`desci para o ${NOMES[i - 1]}`);
      }
      if (CONFIG.pausaAposDerrotaMin > 0) {
        derrotasDung[id] = { ate: Date.now() + CONFIG.pausaAposDerrotaMin * 60000, modo };
        partes.push(`pulo ela por ${CONFIG.pausaAposDerrotaMin} min`);
      }
      const txt = partes.join(' e ') || 'continuo tentando';
      persistir();
      status(`masmorra: derrota na ${nome} · ${txt}`);
      avisar('⚔️ Derrota na masmorra', `${nome} (${NOMES[i] || modo}): ${txt}`);
    }
    // o jogo sumiu da tela por 1 min (sessão encerrada, desconectado…)
    let semJogoDesde = 0, avisouSemJogo = false;
    function vigiarSessao() {
      if (g('aba-mochila')) { semJogoDesde = 0; avisouSemJogo = false; return; }
      if (!semJogoDesde) semJogoDesde = Date.now();
      if (!avisouSemJogo && Date.now() - semJogoDesde > 60000) { avisouSemJogo = true; avisar('Calibia', 'O jogo saiu da tela: a sessão pode ter sido encerrada ou a conexão caiu.'); }
    }
    // estatísticas por dia (o que o bot fez) + taxas da caça lidas do jogo
    const CAMPOS_HIST = ['baus', 'vendidos', 'ouro', 'anunciados', 'oficina', 'equipados', 'espolios', 'marcas', 'doados', 'masmorras', 'vitorias', 'derrotas', 'chefes', 'chaves'];
    const fotoHist = Object.fromEntries(CAMPOS_HIST.map((k) => [k, stats[k]]));
    const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    let taxasCaca = null;
    function lerTaxasDoJogo() {
      const t = $$('.tela__conteudo').filter(visivel).map((e) => e.innerText).join('\n');
      const xph = t.match(/EXP\/h:\s*([\d.]+)/); if (!xph) return null;
      const tempo = (t.match(/Tempo:\s*([\d:]+)/) || [])[1] || '';
      const ouro = t.match(/Ouro:\s*\+([\d.]+)/);
      const seg = tempo.split(':').map(Number).reduce((s, x) => s * 60 + x, 0);
      return { xph: numero(xph[1]), ouroh: ouro && seg >= 60 ? Math.round(numero(ouro[1]) / (seg / 3600)) : null };
    }
    function registrarHistorico() {
      const dia = (historico[hoje()] ||= {}); let mudou = false;
      for (const k of CAMPOS_HIST) { const d = stats[k] - fotoHist[k]; if (d > 0) { dia[k] = (dia[k] || 0) + d; mudou = true; } fotoHist[k] = stats[k]; }
      taxasCaca = lerTaxasDoJogo();
      if (taxasCaca && taxasCaca.xph > (dia.xph || 0)) { dia.xph = taxasCaca.xph; mudou = true; }
      const dias = Object.keys(historico).sort(); while (dias.length > 30) delete historico[dias.shift()];
      if (mudou) persistir();
    }
    let janelaEst = null, desenhouEst = '';
    const HTML_JANELA_EST = `<style>.je{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.je h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.je .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.je .lin{display:flex;justify-content:space-between;gap:8px;margin:4px 0 8px;font-size:12px}.je .lin b{color:#ffd36b}.je table{width:100%;border-collapse:collapse;font-size:11px}.je th,.je td{padding:3px 4px;text-align:right;border-bottom:1px solid #8a6a2f44;white-space:nowrap}.je th:first-child,.je td:first-child{text-align:left}.je th{color:#c9b48a;font-weight:600}.je tr.tot td{color:#ffd36b;font-weight:700;border-top:1px solid #8a6a2f}.je .st{margin-top:6px;font-size:11px;opacity:.7}</style>
      <div class="je"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_CALIBIA}" alt="" style="width:22px;height:22px;image-rendering:pixelated">📊 Estatísticas</span><button class="x" data-je="fechar" title="Fechar">✕</button></h3><div class="lin"><span>Caça agora (do jogo)</span><b data-je="agora">—</b></div><div data-je="tabela"></div><div class="st">O que o bot fez em cada dia (últimos 7). Guarda até 30 dias.</div></div>`;
    async function abrirJanelaEst() {
      if (janelaEst) { janelaEst.win?.focus(); return; }
      registrarHistorico();
      janelaEst = await criarJanela('bot-calibia-janela-est', 520, 360, HTML_JANELA_EST, () => { janelaEst = null; });
      janelaEst.raiz.addEventListener('click', (e) => { if (e.target.closest('[data-je="fechar"]')) fecharJanelaEst(); });
      desenhouEst = ''; renderJanelaEst();
    }
    function fecharJanelaEst() { if (!janelaEst) return; if (janelaEst.win) janelaEst.win.close(); else janelaEst.raiz.remove(); janelaEst = null; }
    function renderJanelaEst() {
      if (!janelaEst) return;
      const q = (k) => janelaEst.raiz.querySelector(`[data-je="${k}"]`); if (!q('tabela')) return;
      q('agora').textContent = taxasCaca ? `${fmt(taxasCaca.xph)} XP/h${taxasCaca.ouroh != null ? ` · ${fmt(taxasCaca.ouroh)} ouro/h` : ''}` : 'não está caçando';
      const dias = Object.keys(historico).sort().reverse().slice(0, 7);
      const chave = JSON.stringify(dias.map((d) => [d, historico[d]])); if (chave === desenhouEst) return; desenhouEst = chave;
      const COLS = [['baus', 'Baús'], ['vendidos', 'Itens'], ['ouro', 'Ouro'], ['anunciados', 'Mercado'], ['oficina', 'Ferreiro'], ['equipados', 'Equipou'], ['espolios', 'Espólios'], ['marcas', 'Marcas'], ['masm', 'Masm. V/D'], ['chefes', 'Chefes'], ['chaves', 'Chaves'], ['xph', 'XP/h máx']];
      const cel = (d, k) => (k === 'masm' ? `${fmt(d.vitorias || 0)}/${fmt(d.derrotas || 0)}` : fmt(d[k] || 0));
      const tot = {}; for (const d of dias) for (const k of CAMPOS_HIST) tot[k] = (tot[k] || 0) + (historico[d][k] || 0);
      tot.xph = Math.max(0, ...dias.map((d) => historico[d].xph || 0));
      let html = `<table><tr><th>Dia</th>${COLS.map(([, n]) => `<th>${n}</th>`).join('')}</tr>`;
      for (const d of dias) html += `<tr><td>${d.slice(8, 10)}/${d.slice(5, 7)}${d === hoje() ? ' (hoje)' : ''}</td>${COLS.map(([k]) => `<td>${cel(historico[d], k)}</td>`).join('')}</tr>`;
      if (dias.length > 1) html += `<tr class="tot"><td>Total</td>${COLS.map(([k]) => `<td>${cel(tot, k)}</td>`).join('')}</tr>`;
      q('tabela').innerHTML = dias.length ? html + '</table>' : '<div class="st">ainda sem dados — aparecem conforme o bot trabalha</div>';
    }
    // tudo que roda a cada segundo
    let tickExtras = 0;
    let trocouHeroi = false;
    function extrasTick() {
      const nomeAgora = ((document.querySelector('.cabecalho__info')?.innerText || '').trim().split(/\s+/)[0] || '').replace(/[^\wÀ-ÿ-]/g, '');
      if (NOME_HEROI && nomeAgora && nomeAgora !== NOME_HEROI && !trocouHeroi) { trocouHeroi = true; api.parar(); status(`personagem trocado (${nomeAgora}): recarregue a página (F5) para o bot usar as configurações dele`); avisar('Bot Calibia', `Personagem trocado para ${nomeAgora}: recarregue a página.`); }
      if (trocouHeroi) return;
      naCidadeDesde = estaNaCidade() ? (naCidadeDesde || Date.now()) : 0;
      vigiarSessao();
      if (++tickExtras % 10 === 0) registrarHistorico();
      const fora = foraDoHorario();
      painel.classList.toggle('bc-pausado', pausado || fora);
      const bp = el('.bc-pausa'), ic = pausado ? '▶️' : '⏸️';
      if (bp.textContent !== ic) { bp.textContent = ic; bp.title = pausado ? 'Retomar as tarefas' : 'Pausar todas as tarefas'; }
      const aviso = pausado ? '⏸️ PAUSADO — nada roda até você retomar' : fora ? `🌙 Fora do horário (${CONFIG.horarioInicio} às ${CONFIG.horarioFim})` : '';
      const av = el('.bc-aviso'); if (av.textContent !== aviso) { av.textContent = aviso; av.style.display = aviso ? '' : 'none'; }
      renderJanelaEst();
    }
    el('.bc-pausa').addEventListener('click', () => {
      pausado = !pausado; persistir();
      status(pausado ? 'tudo pausado (a tarefa em andamento termina)' : 'tarefas retomadas');
      if (!pausado) for (const t of Object.values(tarefas)) if (t.ligada && t.proxima && t.proxima < Date.now()) t.proxima = Date.now() + 3000;
    });
    el('.bc-est').addEventListener('click', () => abrirJanelaEst());
    painel.querySelector('[data-cfg="notificar"]').addEventListener('change', async (e) => {
      if (!e.target.checked) return;
      if (!window.Notification) { status('este navegador não mostra notificações'); return; }
      const p = await Notification.requestPermission();
      if (p !== 'granted') { e.target.checked = false; CONFIG.notificar = false; delete configSalva.notificar; persistir(); status('as notificações foram bloqueadas no navegador'); }
      else avisar('🔔 Bot Calibia', 'As notificações estão ligadas.');
    });
    el('[data-a="cfg-exportar"]').addEventListener('click', async () => {
      persistir();
      const txt = localStorage.getItem(CHAVE) || '{}';
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = `bot-calibia-backup-${hoje()}.json`; document.body.appendChild(a); a.click(); a.remove(); } catch {}
      try { await navigator.clipboard.writeText(txt); status('backup baixado e copiado'); } catch { status('backup baixado'); }
    });
    el('[data-a="cfg-importar"]').addEventListener('click', () => {
      const txt = prompt('Cole aqui o backup exportado (o texto do arquivo .json):');
      if (!txt) return;
      let obj; try { obj = JSON.parse(txt); } catch { alert('Backup inválido.'); return; }
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) { alert('Backup inválido.'); return; }
      if (!confirm('Trocar as configurações e contadores deste navegador pelos do backup? A página do jogo será recarregada.')) return;
      api.parar(); clearInterval(timerRelogio);
      localStorage.setItem(CHAVE, JSON.stringify(obj));
      location.reload();
    });

    // ---------- Equipar sozinho o que o jogo marca como "Melhor que o seu" ----------
    let equipandoAte = 0;
    function equiparDaAbertura() {
      // tela de abertura de baú: o jogo mostra "Equipar" quando sai algo melhor
      if (!CONFIG.equiparMelhor || Date.now() < equipandoAte) return false;
      const b = $$('.abertura__equipar').find(clicavel);
      if (!b) return false;
      b.click(); equipandoAte = Date.now() + 2000;
      stats.equipados = (stats.equipados || 0) + 1; persistir();
      status('equipou um item melhor que saiu do baú 🛡️'); avisar('🛡️ Equipamento novo', 'Equipei um item melhor que saiu do baú.');
      return true;
    }
    async function confirmarEquipar() {
      const conf = await esperar(() => $$('.aviso-novidades button, [role="dialog"] button').filter(clicavel).find((x) => /^(Equipar|Confirmar|Sim|Trocar|Usar)/i.test(x.innerText.trim())), 1500);
      if (conf) { conf.click(); await sleep(900); }
    }
    async function equiparMelhores(itens) {
      const nomes = [];
      for (const it of itens.filter((i) => i.melhor)) {
        g('categoria-mochila-equipamentos')?.click(); await sleep(400);
        const item = gv('item-' + it.nome); if (!clicavel(item)) continue;
        item.click(); await sleep(400);
        const v = gv('veredito');
        if (!v?.classList.contains('detalhe-item__veredito--melhor')) continue; // reconfere na hora
        const b = gv('equipar'); if (!clicavel(b)) continue;
        b.click(); await sleep(900);
        await confirmarEquipar();
        nomes.push(it.titulo || it.nome);
        stats.equipados = (stats.equipados || 0) + 1; persistir();
        await abrirMochila();
      }
      if (nomes.length) { status(`equipou ${nomes.join(', ')} 🛡️`); avisar('🛡️ Equipamento novo', `Equipei ${nomes.join(', ')}.`); }
      return nomes.length;
    }

    // ---------- Mercado: anuncia os equipamentos com + e ★ que você não usa ----------
    // Só o que o jogo marca como pior/de outra classe (como na venda), nunca selados, travados ou guardados p/ Chave,
    // pelo preço sugerido, se o Mercado pagar pelo menos CONFIG.mercadoFator × o Comerciante, deixando vagas livres p/ você.
    const ofertasDoMercado = () => { const m = textoTela().match(/Suas ofertas:\s*(\d+)\s*\/\s*(\d+)/); return m ? [+m[1], +m[2]] : null; };
    async function abrirTelaDeAnuncio() {
      await abrirMochila();
      gv('atalho-mercado')?.click();
      const serv = await esperar(() => clicavel(gv('servico-anunciar')) && gv('servico-anunciar'), 4000);
      if (!serv) throw new Error('o Mercado não abriu');
      serv.click();
      if (!(await esperar(() => ofertasDoMercado() && $$('[data-guia^="anunciar-"]').some(visivel), 5000))) throw new Error('a tela de anúncio não abriu');
      await sleep(400);
    }
    async function anunciarNoMercado(itens) {
      const { reservados } = decidirVenda(itens.map((i) => ({ ...i, vendivel: i.base })));
      const alvos = itens.filter((i) => i.base && (i.mais || i.grau) && !/selado|travado/i.test(i.nome) && !reservados.includes(i.nome) && i.precoMerc >= CONFIG.mercadoFator * Math.max(1, i.precoCom));
      if (!alvos.length) return 0;
      status(`mercado: anunciando ${alvos.length} tipo(s) de item…`);
      await abrirTelaDeAnuncio();
      let feitos = 0, total = 0;
      fora: for (const it of alvos) {
        for (let c = 0; c < it.copias; c++) {
          if (!ofertasDoMercado()) await abrirTelaDeAnuncio();
          const [usadas, max] = ofertasDoMercado();
          if (max - usadas <= CONFIG.mercadoVagasLivres) { status(`mercado: sem vagas livres (${usadas}/${max})`); break fora; }
          const linha = gv('anunciar-' + it.nome);
          if (!clicavel(linha)) break;
          linha.click(); await sleep(600);
          const preco = gv('preco'), botao = gv('anunciar');
          if (!visivel(preco) || !clicavel(botao)) throw new Error('o botão Anunciar não apareceu');
          const valor = numero(preco.value);
          if (!valor || valor < CONFIG.mercadoFator * Math.max(1, it.precoCom)) break; // preço sugerido caiu: vai pro Comerciante
          const qtdAntes = numero((linha.innerText.match(/(\d+)\s*na mochila/) || [])[1]) || 1;
          botao.click(); await sleep(1000);
          const conf = $$('.aviso-novidades button, [role="dialog"] button, button[data-guia^="confirmar"]').filter(clicavel).find((b) => /^(Confirmar|Anunciar|Sim|Continuar)/i.test(b.innerText.trim()));
          if (conf) { conf.click(); await sleep(1000); }
          const ok = await esperar(() => {
            const o = ofertasDoMercado(); if (o && o[0] > usadas) return true;
            const l = gv('anunciar-' + it.nome); return !visivel(l) || (numero((l.innerText.match(/(\d+)\s*na mochila/) || [])[1]) || 1) < qtdAntes;
          }, 5000);
          if (!ok) throw new Error(`não consegui confirmar o anúncio de ${it.nome}`);
          feitos++; total += valor; stats.anunciados = (stats.anunciados || 0) + 1; ofertasBot.push({ nome: it.nome, preco: valor, quando: Date.now() }); persistir();
        }
      }
      await sairDeSubtelas();
      if (feitos) { status(`mercado: anunciou ${feitos} ite${feitos > 1 ? 'ns' : 'm'} por ${fmt(total)} de ouro no total 🏷️`); avisar('🏷️ Mercado', `Anunciei ${feitos} item(ns) por ${fmt(total)} de ouro no total.`); }
      return feitos;
    }

    // ---------- Ferreiro: desmancha (nível 30+) e forja 8 sobras em 1 item do nível seguinte ----------
    // Sobra = item sem + e ★ que o jogo marca como pior/de outra classe. Nunca usa itens com +, ★, ▲ (melhor que o seu),
    // travados, selados ou guardados para a Chave. As sobras ficam guardadas (não vão ao Comerciante) até a oficina usar,
    // a não ser que a mochila esteja apertada ou o item seja de nível muito abaixo do seu.
    const mochilaApertada = () => !!stats.mochila && stats.mochila.total - stats.mochila.usados <= CONFIG.mochilaMinLivres;
    function guardarParaOficina(i) {
      if (!i.vendivel || i.mais || i.grau || mochilaApertada()) return false;
      if (i.nivel && i.nivel < meuNivel() - 40) return false; // sobra muito antiga: vende
      if (CONFIG.desmancharSobras && i.nivel >= 30) return true;
      return !!CONFIG.forjarSobras;
    }
    const RUIM_NA_OFICINA = '.slot--mais, .slot__mais, .slot__grau, .oficina__seta, .slot--selado, .slot__travado, .slot--travado';
    function sobraLimpa(b, protegidos) {
      const t = b.querySelector('.slot')?.getAttribute('title') || '';
      return b.tagName === 'BUTTON' && !b.querySelector(RUIM_NA_OFICINA) && !/[+★]|selad|travad/i.test(t) && !protegidos.has(t);
    }
    async function abrirOficina(servico) {
      await abrirMochila();
      gv('atalho-forja')?.click();
      const s = await esperar(() => clicavel(gv(servico)) && gv(servico), 4000);
      if (!s) throw new Error('o Ferreiro não abriu');
      s.click(); await sleep(900);
    }
    // usa a oficina enquanto houver um nível com pelo menos `minimo` sobras limpas; devolve quantas vezes usou
    async function usarOficina(servico, minimo, verbo, protegidos) {
      let vezes = 0;
      for (let rodada = 0; rodada < 10; rodada++) {
        await abrirOficina(servico);
        let usou = false;
        for (const nb of $$('.oficina__nivel').filter(visivel)) {
          if (nb.getAttribute('aria-selected') !== 'true') { nb.click(); await sleep(600); }
          const limpos = $$('.oficina__grade .mochila__item').filter((b) => visivel(b) && sobraLimpa(b, protegidos));
          if (limpos.length < minimo) continue;
          const alvo = limpos.slice(0, 8);
          for (const b of alvo) if (b.getAttribute('aria-selected') !== 'true') { b.click(); await sleep(150); }
          await sleep(400);
          const escolhidos = $$('.oficina__grade .mochila__item').filter((b) => visivel(b) && b.getAttribute('aria-selected') === 'true');
          if (escolhidos.length !== alvo.length || escolhidos.some((b) => !sobraLimpa(b, protegidos))) { status(`ferreiro: conferência falhou (${verbo}) — cancelado`); return vezes; }
          const acao = $('.bancada__acao', telaAtual() || document);
          if (!acaoLivre(acao) || !new RegExp(verbo, 'i').test(acao.innerText)) { status(`ferreiro: botão ${verbo} indisponível (${acao?.innerText.replace(/\s+/g, ' ').trim() || '—'})`); return vezes; }
          acao.click(); await sleep(1300);
          const conf = $$('.aviso-novidades button, [role="dialog"] button, button[data-guia^="confirmar"]').filter(clicavel).find((b) => new RegExp(`^(Confirmar|Sim|${verbo})`, 'i').test(b.innerText.trim()));
          if (conf) { conf.click(); await sleep(1300); }
          await fecharResultados();
          if (clicavel(g('fechar-abertura'))) { g('fechar-abertura').click(); await sleep(400); }
          vezes++; usou = true; stats.oficina = (stats.oficina || 0) + 1; persistir();
          break;
        }
        if (!usou) break;
      }
      await sairDeSubtelas();
      return vezes;
    }
    async function cuidarDaOficina(itens) {
      const { reservados } = decidirVenda(itens);
      const protegidos = new Set(itens.filter((i) => reservados.includes(i.nome)).map((i) => i.titulo).filter(Boolean));
      const sobras = itens.filter((i) => guardarParaOficina(i) && !reservados.includes(i.nome));
      const porNivel = {}; for (const i of sobras) porNivel[i.nivel] = (porNivel[i.nivel] || 0) + i.copias;
      const msgs = [];
      if (CONFIG.desmancharSobras && sobras.some((i) => i.nivel >= 30)) {
        const n = await usarOficina('servico-fragmentos', 1, 'Desmanchar', protegidos);
        if (n) msgs.push(`desmanchou ${n} lote(s) em fragmentos`);
      }
      if (CONFIG.forjarSobras && Object.entries(porNivel).some(([nv, q]) => q >= 8 && (!CONFIG.desmancharSobras || +nv < 30))) {
        const n = await usarOficina('servico-seguinte', 8, 'Forjar', protegidos);
        if (n) msgs.push(`forjou ${n} item(ns) novo(s) ⚒️`);
      }
      if (msgs.length) status('ferreiro: ' + msgs.join(' · '));
      return msgs.length > 0;
    }

    // ---------- Mercado: baixa aos poucos o preço das ofertas que o BOT criou e não vendem ----------
    // Só ofertas anunciadas pelo bot (as suas ficam como estão). Depois de CONFIG.mercadoBaixarHoras sem vender e sem ser
    // "a próxima a vender", baixa CONFIG.mercadoBaixarPct %, sem passar do mínimo do jogo nem de mercadoFator × o Comerciante.
    async function revisarPrecos() {
      if (!ofertasBot.length) return 0;
      await abrirMochila(); gv('atalho-mercado')?.click();
      const s = await esperar(() => clicavel(gv('servico-minhas')) && gv('servico-minhas'), 4000);
      if (!s) throw new Error('o Mercado não abriu');
      s.click();
      // as linhas aparecem antes dos dados da fila (~0,6 s): espera todas terem os dados
      if (!(await esperar(() => { const ls = $$('.mercado__linha').filter(visivel); return ls.length && ls.every((l) => l.querySelector('[data-guia^="fila-"]')); }, 8000))) { await sairDeSubtelas(); return 0; }
      await sleep(400);
      const linhas = () => $$('.mercado__linha').filter(visivel).map((l) => ({ l, nome: l.querySelector('[data-guia^="fila-"]')?.getAttribute('data-guia').slice(5) || '', preco: numero(l.querySelector('.comerciante__ouro')?.innerText || 0), fila: l.querySelector('[data-guia^="fila-"]')?.innerText || '', com: numero((l.innerText.match(/Comerciante paga ([\d.]+)/) || [])[1]) }));
      // ofertas do bot que sumiram da lista foram vendidas
      const presentes = linhas(); const usadas = new Set();
      if (!presentes.length || presentes.some((p) => !p.nome)) { await sairDeSubtelas(); return 0; } // leitura incompleta: não mexe em nada
      ofertasBot = ofertasBot.filter((o) => { const i = presentes.findIndex((p, k) => !usadas.has(k) && p.nome === o.nome); if (i < 0) return false; usadas.add(i); return true; });
      let baixadas = 0;
      for (const o of ofertasBot) {
        if (Date.now() - o.quando < CONFIG.mercadoBaixarHoras * 3600000) continue;
        const p = linhas().find((x) => x.nome === o.nome && x.preco === o.preco) || linhas().find((x) => x.nome === o.nome);
        if (!p || /próxima a vender/i.test(p.fila)) { o.quando = Date.now(); continue; }
        p.l.querySelector('[data-guia^="preco-"]')?.click();
        const dlg = await esperar(() => $$('.aviso-novidades').find((d) => visivel(d) && /Mudar o preço/i.test(d.innerText)), 4000);
        if (!dlg) break;
        const faixa = dlg.innerText.match(/De ([\d.]+) a ([\d.]+)/);
        const minimo = Math.max(faixa ? numero(faixa[1]) : 0, Math.ceil(CONFIG.mercadoFator * Math.max(1, p.com)));
        const novo = Math.max(minimo, Math.floor(p.preco * (1 - CONFIG.mercadoBaixarPct / 100)));
        const cancelar = () => $$('button', dlg).find((b) => /^Cancelar$/i.test(b.innerText.trim()))?.click();
        if (novo >= p.preco) { cancelar(); await sleep(400); o.quando = Date.now(); continue; } // já está no piso
        const inp = dlg.querySelector('input');
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, String(novo));
        inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
        await sleep(300);
        const mudar = $$('button', dlg).find((b) => /Mudar preço/i.test(b.innerText) && clicavel(b));
        if (!mudar || numero(inp.value) !== novo) { cancelar(); await sleep(400); continue; }
        mudar.click(); await sleep(1200);
        o.preco = novo; o.quando = Date.now(); baixadas++;
      }
      persistir(); await sairDeSubtelas();
      if (baixadas) status(`mercado: baixou o preço de ${baixadas} oferta(s) paradas`);
      return baixadas;
    }
    // ---------- eventos do Menu (ex.: "Natal · Abre em 13h") ----------
    function verEventos() {
      for (const guia of ['card-evento', 'card-passe']) {
        const c = gv(guia); if (!c) continue;
        const linhas = c.innerText.split('\n').map((x) => x.trim()).filter(Boolean);
        const nome = linhas[0] || guia, info = linhas.slice(1).join(' · ');
        const aberto = !/Abre em|acabou|encerrad/i.test(info);
        const antes = eventos[nome];
        eventos[nome] = { aberto, info, quando: Date.now() };
        if (aberto && antes && !antes.aberto) { status(`🎉 evento aberto: ${nome}`); avisar('🎉 Evento aberto', `${nome}: ${info}`); }
      }
      persistir();
    }

    // ---------- dia a dia: recompensa diária, tarefa de caça do dia, Bestiário e mochila ----------
    function missaoAtiva() { return !!(CONFIG.missaoDeCaca && missaoCaca?.area && missaoCaca.feito < missaoCaca.meta && Date.now() - missaoCaca.quando < 24 * 3600000); }
    function areaBestiario() {
      if (!CONFIG.cacarBestiario || !stats.bestiario?.monstros) return null;
      const porArea = {};
      for (const m of stats.bestiario.monstros) { if (m.tier === 'ouro' || !m.meta || !(m.tem > 0) || !m.area) continue; porArea[m.area] = Math.max(porArea[m.area] || 0, m.tem / m.meta); }
      const melhor = Object.entries(porArea).sort((a, b) => b[1] - a[1])[0];
      return melhor ? melhor[0] : null;
    }
    // área "extra" (antes da sua área de caça, depois do contrato): tarefa do dia > Bestiário
    function areaExtra() { return (missaoAtiva() && missaoCaca.area) || areaBestiario() || null; }
    function motivoDaCaca() {
      if (manualAtiva()) return `sua escolha (até ${new Date(escolhaManual.ate).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })})`;
      if (contrato && !contrato.lutaPronta && contrato.area) return `contrato ${contrato.chefe}`;
      if (missaoAtiva()) return `tarefa do dia (${Math.floor(missaoCaca.feito)}/${missaoCaca.meta} min)`;
      if (areaBestiario()) return `Bestiário (${areaBestiario()})`;
      return 'sua área de caça';
    }
    async function abrirCardDoMenu(guia) {
      gv('aba-opcoes')?.click(); await sleep(500); await sairDeSubtelas();
      const c = await esperar(() => clicavel(gv(guia)) && gv(guia), 4000);
      try { verEventos(); } catch {}
      if (!c) throw new Error('o Menu não abriu');
      return c;
    }
    async function cuidarDoDia() {
      const msgs = [];
      if (CONFIG.resgatarDiaria) {
        const card = await abrirCardDoMenu('card-diaria');
        if (/Volte amanhã|já pegou/i.test(card.innerText)) msgs.push('diária já resgatada');
        else {
          card.click(); await sleep(1000);
          const b = $$('button', telaAtual() || document).filter(clicavel).find((x) => /Pegar|Resgatar|Receber|Coletar|Ganhar|Abrir/i.test(x.innerText) && !x.classList.contains('botao-voltar'));
          if (b) { b.click(); await sleep(1500); await confirmarAvisos(); await fecharResultados(); if (clicavel(g('fechar-abertura'))) g('fechar-abertura').click(); msgs.push('recompensa diária resgatada 🎁'); }
          else msgs.push('diária: botão de pegar não apareceu');
          await sairDeSubtelas();
        }
      }
      if (CONFIG.missaoDeCaca) {
        const card = await abrirCardDoMenu('card-missoes'); card.click(); await sleep(900);
        const cat = await esperar(() => clicavel(gv('categoria-dia')) && gv('categoria-dia'), 4000);
        if (cat) { cat.click(); await sleep(900); }
        const t = textoTela();
        const m = t.match(/Cace (\d+) min (?:em|na|no|nos|nas) ([^\n]+?)\.\s*\n(?:[^\n]*\n){0,3}?\s*Feito: (\d+) min de (\d+) min/);
        missaoCaca = m ? { area: m[2].trim(), feito: +m[3], meta: +m[4], quando: Date.now() } : null;
        persistir();
        msgs.push(missaoCaca ? (missaoCaca.feito < missaoCaca.meta ? `tarefa do dia: caçar em ${missaoCaca.area} (${missaoCaca.feito}/${missaoCaca.meta} min)` : 'tarefa de caça do dia feita ✓') : 'nenhuma tarefa de caça hoje');
        await sairDeSubtelas();
      }
      status(msgs.join(' · ') || 'dia: nada a fazer');
    }
    // mochila: "Espaços: 56 / 132" — avisa e antecipa a venda quando faltar espaço
    let avisouMochila = false;
    function lerMochila() {
      const m = $$('.tela__conteudo').filter(visivel).map((e) => e.innerText).join('\n').match(/Espaços:\s*(\d+)\s*\/\s*(\d+)/);
      if (!m) return;
      stats.mochila = { usados: +m[1], total: +m[2] };
      const livres = stats.mochila.total - stats.mochila.usados;
      if (livres <= CONFIG.mochilaMinLivres && !avisouMochila) {
        avisouMochila = true;
        for (const n of ['venda', 'espolios', 'colecao']) if (tarefas[n].ligada && tarefas[n].proxima > Date.now() + 5000) tarefas[n].proxima = Date.now() + 5000;
        status(`mochila quase cheia (${livres} espaços livres): vendendo antes`);
        avisar('🎒 Mochila quase cheia', `Só ${livres} espaços livres. O bot vai vender o que puder.`);
      } else if (livres > CONFIG.mochilaMinLivres + 5) avisouMochila = false;
    }
    let tickDia = 0;
    function diaTick() {
      // estimativa da tarefa do dia enquanto caça na área dela (o jogo atualiza na próxima leitura)
      if (missaoAtiva() && estaCacando() && lugarAtual() === missaoCaca.area) missaoCaca.feito += 1 / 60;
      if (++tickDia % 3 === 0) lerMochila();
      const mo = el('[data-v2="mochila"]'); if (mo) mo.textContent = stats.mochila ? `${stats.mochila.usados} / ${stats.mochila.total}` : '—';
      const mv = el('[data-v2="motivo"]'); if (mv) { const t = motivoDaCaca(); if (mv.textContent !== t) mv.textContent = t; }
      const ev = Object.entries(eventos).sort((a, b) => b[1].aberto - a[1].aberto).find(([nome, e]) => e.aberto || /Abre em/i.test(e.info));
      const evl = el('[data-v2="evento-linha"]'); if (evl) { evl.style.display = ev ? '' : 'none'; if (ev) el('[data-v2="evento"]').textContent = `${ev[0]} · ${ev[1].aberto ? 'aberto!' : ev[1].info.replace(/^.*?(Abre em [^·]+).*$/i, '$1').trim()}`; }
      if (CONFIG.cacarBestiario && !tarefas.conquistas.ligada) api.iniciarConquistas(); // mantém o Bestiário atualizado
    }
    const ligarDia = () => { if (CONFIG.resgatarDiaria || CONFIG.missaoDeCaca) ligar('diaria', 30000); else desligar('diaria', true); };
    for (const k of ['resgatarDiaria', 'missaoDeCaca']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => { tarefas.diaria.ligada = false; ligarDia(); });
    ligarDia();

    // ---------- Acompanhamento: tudo o que você começou (contratos, chaves, mascote…) num painel flutuante ----------
    // Lê o diálogo "Escolher" do quadro "Acompanhando" da caça (abre e fecha sem mudar nada) e, de passagem,
    // as linhas do quadro quando ele está aberto. Mostra todos os itens (não só os 3 do canto) e uma previsão de término.
    const IMG_ACOMP = location.origin + '/assets/ui/pedido.webp';
    const amostrasAcomp = {}; // nome -> [[ms, tem]] para estimar o ritmo
    const fracao = (t) => { const m = String(t).match(/([\d.]+)\s*\/\s*([\d.]+)/); return m ? [numero(m[1]), numero(m[2])] : [null, null]; };
    function anotarAmostra(nome, tem) {
      const a = (amostrasAcomp[nome] ||= []);
      if (!a.length || a[a.length - 1][1] !== tem) a.push([Date.now(), tem]);
      while (a.length > 30 || (a.length > 2 && Date.now() - a[0][0] > 3 * 3600000)) a.shift();
    }
    function previsao(i) {
      const a = amostrasAcomp[i.nome]; if (!a || a.length < 2 || i.tem == null || !i.total || i.tem >= i.total) return '';
      const [t0, v0] = a[0], [t1, v1] = a[a.length - 1]; const ritmo = (v1 - v0) / ((t1 - t0) / 60000); // por minuto
      if (!(ritmo > 0)) return '';
      const min = Math.ceil((i.total - i.tem) / ritmo);
      return min < 60 ? `≈ ${min} min` : min < 48 * 60 ? `≈ ${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}` : `≈ ${Math.round(min / 1440)} dias`;
    }
    function guardarAcomp(itens) {
      for (const i of itens) if (i.tem != null) anotarAmostra(i.nome, i.tem);
      if (JSON.stringify(itens) !== JSON.stringify(acompanhamento?.itens)) { acompanhamento = { itens, quando: Date.now() }; persistir(); }
      else acompanhamento.quando = Date.now();
    }
    // leitura de passagem: o diálogo "Escolher" aberto (por você) ou as linhas do quadro da caça
    function lerTelaAcomp() {
      const ops = $$('.acompanhar-opcao').filter(visivel);
      if (ops.length) {
        guardarAcomp(ops.map((o) => { const sub = $('.acompanhar-opcao__sub', o)?.innerText.trim() || ''; const [tem, total] = fracao(sub); return { nome: $('.acompanhar-opcao__nome', o)?.innerText.trim() || '', sub, img: $('img', o)?.getAttribute('src') || '', tem, total, noCanto: $('[role="switch"]', o)?.getAttribute('aria-checked') === 'true' }; }).filter((i) => i.nome));
        return;
      }
      const linhas = $$('.acompanhando__linha').filter(visivel);
      if (!linhas.length || !acompanhamento?.itens) return;
      let mudou = false;
      const itens = acompanhamento.itens.map((i) => ({ ...i }));
      for (const l of linhas) {
        const nome = $('.acompanhando__nome', l)?.innerText.trim() || ''; const [tem, total] = fracao($('.acompanhando__conta', l)?.innerText || '');
        const it = itens.find((x) => x.nome === nome || x.nome.endsWith(' ' + nome));
        if (it && tem != null && it.tem !== tem) {
          it.tem = tem; it.total = total || it.total;
          it.sub = it.sub.replace(/[\d.]+\s*\/\s*[\d.]+/, `${tem.toLocaleString('pt-BR')}/${(total || it.total).toLocaleString('pt-BR')}`);
          mudou = true;
        }
      }
      if (mudou) guardarAcomp(itens);
    }
    async function lerAcompanhamento() {
      status('acompanhamento: lendo…');
      gv('aba-caca')?.click(); await sleep(500); await sairDeSubtelas();
      const ic = await esperar(() => visivel(gv('acompanhando')) && gv('acompanhando'), 4000);
      if (!ic) throw new Error('o quadro "Acompanhando" não apareceu (só aparece na caça)');
      const estavaFechado = ic.getAttribute('aria-expanded') !== 'true';
      if (estavaFechado) { ic.click(); await sleep(500); }
      const esc = await esperar(() => clicavel($$('.acompanhando__escolher').find(visivel)) && $$('.acompanhando__escolher').find(visivel), 3000);
      if (!esc) throw new Error('botão Escolher não apareceu');
      esc.click();
      if (await esperar(() => $$('.acompanhar-opcao').some(visivel), 4000)) { await sleep(300); lerTelaAcomp(); }
      const fechar = $$('.acompanhar-janela__fechar').find(visivel); fechar?.click(); await sleep(400);
      if (estavaFechado && gv('acompanhando')?.getAttribute('aria-expanded') === 'true') { gv('acompanhando').click(); await sleep(300); }
      status('acompanhamento: atualizado');
    }
    async function abrirItemAcomp(nome) {
      const chefe = (nome.match(/^Contrato d[oa]s? (.+)$/) || [])[1];
      if (chefe) return abrirChefeNoJogo(chefe);
      const m = masmorrasConhecidas.find((x) => x.chave === nome || nome.endsWith(x.nome.replace(/^Masmorra /, '')));
      if (m) return abrirChaveNoJogo(m.nome);
      return abrirTomNoJogo(); // mascote e o resto: o Tom
    }
    const atalhoAcomp = fazAtalho('bot-calibia-acomp', 'Acompanhamento (arraste para mudar de lugar)', 'posAcomp', [() => innerWidth - 80, () => innerHeight - 530], () => abrirJanelaAcomp());
    function atualizarAtalhoAcomp() {
      const its = (acompanhamento?.itens || []).filter((i) => i.total);
      const top = its.filter((i) => i.tem < i.total).sort((a, b) => b.tem / b.total - a.tem / a.total)[0];
      const pct = top ? Math.round((top.tem / top.total) * 100) : 0;
      const html = `<img src="${IMG_ACOMP}" alt="" style="position:absolute;inset:6px 8px 14px;width:calc(100% - 16px);height:calc(100% - 20px);object-fit:contain;image-rendering:pixelated">`
        + (top ? `<span style="position:absolute;left:8px;right:8px;bottom:12px;height:3px;background:#1a140e;border-radius:2px;overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:#ffd36b"></i></span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 9px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${top ? pct + '%' : 'Acompanhar'}</span>`;
      if (atalhoAcomp.dataset.html !== html) { atalhoAcomp.dataset.html = html; atalhoAcomp.innerHTML = html; atalhoAcomp.title = top ? `${top.nome}: ${fmt(top.tem)}/${fmt(top.total)} (arraste para mudar de lugar)` : 'Acompanhamento (arraste para mudar de lugar)'; }
    }
    let janelaAcomp = null, desenhouAcomp = '', tentouAcomp = 0;
    const HTML_JANELA_ACOMP = `<style>.ja{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.ja h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.ja .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.ja .it{display:flex;align-items:center;gap:8px;margin-top:6px;padding:5px;border:1px solid #8a6a2f55;border-radius:8px;cursor:pointer;background:#3a2c1a66}.ja .it:hover{background:#3a2c1a}.ja .it.canto{border-color:#c9a04a}.ja .it.feito{border-color:#7fe08a99}.ja .ic{flex:none;width:40px;height:40px;border-radius:6px;background:#1a140e;display:flex;align-items:center;justify-content:center;overflow:hidden}.ja .ic img{width:36px;height:36px;object-fit:contain;image-rendering:pixelated}.ja .tx{flex:1;min-width:0;display:flex;flex-direction:column}.ja .top{display:flex;justify-content:space-between;gap:8px}.ja .top b:last-child{color:#ffd36b;white-space:nowrap}.ja .bar{height:6px;background:#1a140e;border-radius:3px;margin:3px 0 2px;overflow:hidden}.ja .bar i{display:block;height:100%;background:linear-gradient(90deg,#c9a04a,#ffd36b)}.ja .it.feito .bar i{background:#7fe08a}.ja small{opacity:.75;font-size:11px}.ja .pv{color:#9fd3ff;font-size:11px;white-space:nowrap}.ja .tag{font-size:10px;color:#c9a04a}.ja .st{margin-top:8px;font-size:11px;opacity:.75}</style>
      <div class="ja"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_ACOMP}" alt="" style="width:24px;height:24px;object-fit:contain;image-rendering:pixelated">Acompanhamento</span><span><button class="x" data-ja="atualizar" title="Atualizar">↻</button><button class="x" data-ja="fechar" title="Fechar">✕</button></span></h3><div data-ja="lista"><div class="st">lendo o que você acompanha…</div></div><div class="st" data-ja="status"></div></div>`;
    async function abrirJanelaAcomp() {
      if (janelaAcomp) { janelaAcomp.win?.focus(); return; }
      janelaAcomp = await criarJanela('bot-calibia-janela-acomp', 330, 430, HTML_JANELA_ACOMP, () => { janelaAcomp = null; });
      janelaAcomp.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ja]');
        if (b?.dataset.ja === 'fechar') return fecharJanelaAcomp();
        if (b?.dataset.ja === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('acomp'); }
        const linha = e.target.closest('[data-item]'); if (linha) abrirItemAcomp(linha.dataset.item);
      });
      desenhouAcomp = ''; renderJanelaAcomp();
    }
    function fecharJanelaAcomp() { if (!janelaAcomp) return; if (janelaAcomp.win) janelaAcomp.win.close(); else janelaAcomp.raiz.remove(); janelaAcomp = null; }
    function renderJanelaAcomp() {
      if (!janelaAcomp) return;
      const q = (k) => janelaAcomp.raiz.querySelector(`[data-ja="${k}"]`); if (!q('lista')) return;
      // com a janela aberta, relê a cada CONFIG.acompanharACadaMin min (a leitura de passagem cuida do resto)
      if ((!acompanhamento || Date.now() - acompanhamento.quando > CONFIG.acompanharACadaMin * 60000) && !ocupado && !emLuta() && Date.now() - tentouAcomp > 30000) { tentouAcomp = Date.now(); executar('acomp'); }
      const its = acompanhamento?.itens || [];
      q('status').textContent = `${acompanhamento ? `lido às ${new Date(acompanhamento.quando).toLocaleTimeString().slice(0, 5)} · ` : ''}${el('.bc-status').textContent}`;
      const prevs = its.map(previsao);
      const chave = JSON.stringify([its, prevs]); if (chave === desenhouAcomp) return; desenhouAcomp = chave;
      let html = '';
      its.forEach((i, k) => {
        const pct = i.total ? Math.min(100, Math.round((i.tem / i.total) * 100)) : 0; const feito = i.total && i.tem >= i.total;
        const resto = i.sub.replace(/^[\d.]+\s*\/\s*[\d.]+\s*/, '');
        html += `<div class="it${i.noCanto ? ' canto' : ''}${feito ? ' feito' : ''}" data-item="${esc(i.nome)}" title="Clique para abrir no jogo"><span class="ic"><img src="${esc(urlJogo(i.img))}" alt=""></span><span class="tx"><span class="top"><b>${esc(i.nome)}</b><b>${i.total ? `${fmt(i.tem)}/${fmt(i.total)}` : ''}</b></span><span class="bar"><i style="width:${pct}%"></i></span><span class="top"><small>${esc(resto)}${i.noCanto ? ' · <span class="tag">no canto da caça</span>' : ''}</small><span class="pv">${feito ? '✓ pronto' : prevs[k]}</span></span></span></div>`;
      });
      q('lista').innerHTML = html || '<div class="st">nada lido ainda — toque em ↻ (precisa estar caçando)</div>';
    }

    // ---------- Chat em janela separada ----------
    // Com a janela aberta, o chat do jogo fica aberto mas escondido (fora da tela) e a janela copia as mensagens.
    // O que você escreve aqui vai para o campo do jogo e é enviado por ele. Avisa quando alguém escreve @seu nome.
    const IMG_CHAT = location.origin + '/assets/ui/chat.webp';
    let mensagensChat = [], chatNaoLidas = 0, chatLido = false, abriuChatDoJogo = false;
    const meuNome = () => (infoCabecalho().split(/\s+/)[0] || '').trim();
    const estiloChat = document.createElement('style');
    estiloChat.id = 'bot-calibia-chat-oculto';
    // o jogo esconde a cena quando o chat abre: com o chat fora da tela, a cena continua aparecendo
  estiloChat.textContent = '.painel.chat{position:fixed!important;left:-10000px!important;top:0!important;width:380px!important} .tela:has(> .painel.chat) > .tela__conteudo{display:flex!important}';
    function lerChatDoJogo() {
      const chat = $('.painel.chat'); if (!chat) return;
      const ids = new Set(mensagensChat.map((x) => x.id)); const eu = meuNome(); let chegaram = 0;
      for (const m of $$('.chat-msg', chat)) {
        const x = { nome: $('.chat-msg__nome', m)?.innerText.trim() || '', nivel: $('.chat-msg__nivel', m)?.innerText.trim() || '', titulo: $('.chat-msg__titulo', m)?.innerText.trim() || '', hora: $('.chat-msg__hora', m)?.innerText.trim() || '', texto: $('.chat-msg__texto', m)?.innerText.trim() || '', rosto: $('.chat-msg__rosto img', m)?.getAttribute('src') || '', minha: m.classList.contains('chat-msg--minha'), patrono: !!m.querySelector('.nome-patrono') };
        if (!x.texto && !x.nome) continue;
        x.id = `${x.nome}|${x.hora}|${x.texto}`;
        if (ids.has(x.id)) continue;
        ids.add(x.id); mensagensChat.push(x);
        if (chatLido && !x.minha) {
          chegaram++;
          if (eu && new RegExp(`@${eu}\\b`, 'i').test(x.texto)) { status(`💬 ${x.nome} falou com você`); avisar(`💬 ${x.nome} falou com você`, x.texto); }
        }
      }
      chatLido = true;
      if (mensagensChat.length > 200) mensagensChat = mensagensChat.slice(-200);
      if (chegaram && !janelaChat) chatNaoLidas += chegaram;
    }
    // mantém o chat do jogo aberto (escondido) enquanto a janela estiver aberta
    // Chat do jogo fixo: com os quadros separados, ele fica aberto na coluna da esquerda em todas as abas
    // (o jogo fecha o chat ao trocar de aba; o bot reabre pelo 💬 do lugar). Fechou no ✕ → fica fechado.
    let chatJogoFechadoPorVoce = false, reabriuChatEm = 0;
    const quadrosAtivos = () => estiloTela.isConnected && estiloTela.textContent.includes('grid-template-areas');
    const chatDoJogoFixo = () => CONFIG.chatJogoFixo && !chatJogoFechadoPorVoce && quadrosAtivos();
    if (window.__botCalibiaCliqueChat) document.removeEventListener('click', window.__botCalibiaCliqueChat, true);
    window.__botCalibiaCliqueChat = (e) => {
      if (!e.isTrusted) return; // só cliques seus
      const t = e.target instanceof Element ? e.target : null; if (!t) return;
      if (t.closest('.painel.chat button[aria-label="Fechar o chat"]')) chatJogoFechadoPorVoce = true;
      else if (t.closest('.barra-lugar__chat, .chat-na-caca__botao')) chatJogoFechadoPorVoce = !!$('.painel.chat'); // estava aberto → você fechou
    };
    document.addEventListener('click', window.__botCalibiaCliqueChat, true);
    function manterChatDoJogoFixo() {
      if (!chatDoJogoFixo() || $('.painel.chat') || ocupado || Date.now() - reabriuChatEm < 2000) return;
      if ($('.aviso-novidades, [role="dialog"]')) return; // não atrapalha janelas abertas
      const b = $$('.barra-lugar__chat').find(visivel) || $$('.chat-na-caca__botao').find(visivel);
      if (b && b.getAttribute('aria-pressed') !== 'true') { reabriuChatEm = Date.now(); b.click(); }
    }
    function manterChatAberto() {
      if (!janelaChat) return;
      if (chatDoJogoFixo()) document.getElementById(estiloChat.id)?.remove(); else if (!document.getElementById(estiloChat.id)) document.head.appendChild(estiloChat);
      if (ocupado || emLuta() || abaAtual() !== 'aba-caca') return;
      const b = $$('.chat-na-caca__botao').find(visivel);
      if (b && b.getAttribute('aria-pressed') !== 'true') { b.click(); abriuChatDoJogo = true; }
    }
    async function enviarNoChat(texto) {
      texto = texto.trim().slice(0, 200); if (!texto) return false;
      let entrada = $('.painel.chat .chat__entrada');
      if (!entrada) {
        if (ocupado) { status('chat: o bot está ocupado, a mensagem vai quando ele terminar'); if (!(await esperar(() => !ocupado, 60000))) return false; }
        gv('aba-caca')?.click(); await sleep(500);
        const b = $$('.chat-na-caca__botao').find(visivel); if (b && b.getAttribute('aria-pressed') !== 'true') { b.click(); abriuChatDoJogo = true; }
        entrada = await esperar(() => $('.painel.chat .chat__entrada'), 4000);
        if (!entrada) { status('chat: não consegui abrir o chat do jogo'); return false; }
      }
      const tipo = $$('.painel.chat .chat__tipo').find((t) => /Conversa/i.test(t.innerText)); if (tipo && tipo.getAttribute('aria-selected') !== 'true') { tipo.click(); await sleep(200); }
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(entrada, texto);
      entrada.dispatchEvent(new Event('input', { bubbles: true }));
      const enviar = await esperar(() => { const e = $('.painel.chat .chat__enviar'); return e && !e.disabled && e; }, 2000);
      if (!enviar) { status('chat: o botão Enviar não liberou'); return false; }
      enviar.click();
      await esperar(() => !$('.painel.chat .chat__entrada')?.value, 3000);
      return true;
    }
    const atalhoChat = fazAtalho('bot-calibia-chat', 'Chat (arraste para mudar de lugar)', 'posChat', [() => innerWidth - 80, () => innerHeight - 600], () => abrirJanelaChat());
    function atualizarAtalhoChat() {
      const n = chatNaoLidas;
      const html = `<img src="${IMG_CHAT}" alt="" style="position:absolute;inset:7px 8px 14px;width:calc(100% - 16px);height:calc(100% - 21px);object-fit:contain;image-rendering:pixelated">`
        + (n ? `<span style="position:absolute;top:2px;right:2px;min-width:16px;height:16px;padding:0 3px;border-radius:8px;background:#c0392b;color:#fff;font:700 10px/16px system-ui,sans-serif;text-align:center;box-sizing:border-box">${n > 99 ? '99+' : n}</span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Chat</span>`;
      if (atalhoChat.dataset.html !== html) { atalhoChat.dataset.html = html; atalhoChat.innerHTML = html; }
    }
    let janelaChat = null, desenhouChat = '';
    const HTML_JANELA_CHAT = `<style>.jx{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;height:100%;display:flex;flex-direction:column}.jx h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move;flex:none}.jx .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.jx .lista{flex:1;min-height:200px;max-height:60vh;overflow-y:auto;padding-right:4px}.jx .m{display:flex;gap:7px;margin-top:6px}.jx .m img.r{flex:none;width:30px;height:30px;border-radius:50%;background:#1a140e;object-fit:cover;border:1px solid #8a6a2f66}.jx .c{flex:1;min-width:0}.jx .l{display:flex;flex-wrap:wrap;align-items:baseline;gap:5px;font-size:11px}.jx .n{font-weight:700;color:#ffd36b;cursor:pointer;font-size:12px}.jx .n.pat{color:#e89cff}.jx .t{opacity:.6}.jx .h{margin-left:auto;opacity:.55}.jx .tx{white-space:pre-wrap;word-break:break-word;background:#3a2c1a66;border-radius:0 8px 8px 8px;padding:3px 7px;margin-top:2px;display:inline-block;max-width:100%}.jx .m.eu{flex-direction:row-reverse}.jx .m.eu .tx{background:#2f5a3a;border-radius:8px 0 8px 8px}.jx .m.eu .l{flex-direction:row-reverse}.jx .m.eu .c{text-align:right}.jx .m.ment .tx{outline:1px solid #ffd36b}.jx form{display:flex;gap:6px;margin-top:8px;flex:none}.jx input{flex:1;min-width:0;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;padding:6px 8px}.jx button.env{border:0;border-radius:6px;background:#c9a04a;color:#2a2118;font-weight:700;padding:0 12px;cursor:pointer}.jx button.env:disabled{opacity:.5}.jx .st{font-size:11px;opacity:.7;margin-top:4px;flex:none}</style>
      <div class="jx"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_CHAT}" alt="" style="width:24px;height:24px;object-fit:contain">Chat de todos</span><span><button class="x" data-jx="fixar" title="Fixar a janela neste lugar (ela reabre aqui quando o jogo carrega)">📌</button><button class="x" data-jx="fechar" title="Fechar">✕</button></span></h3><div class="lista" data-jx="lista"><div class="st">abrindo o chat do jogo…</div></div><form data-jx="form"><input data-jx="campo" maxlength="200" placeholder="Escreva para todos..." autocomplete="off"><button class="env" type="submit">Enviar</button></form><div class="st" data-jx="status">Clique num nome para responder com @.</div></div>`;
    async function abrirJanelaChat() {
      if (janelaChat) { janelaChat.win?.focus(); return; }
      janelaChat = await criarJanela('bot-calibia-janela-chat', 380, 560, HTML_JANELA_CHAT, () => { janelaChat = null; soltarChatDoJogo(); }, { naPagina: chatFixo });
      marcarChatFixo();
      chatNaoLidas = 0; desenhouChat = '';
      const q = (k) => janelaChat.raiz.querySelector(`[data-jx="${k}"]`);
      janelaChat.raiz.addEventListener('click', (e) => {
        if (e.target.closest('[data-jx="fechar"]')) return fecharJanelaChat();
        if (e.target.closest('[data-jx="fixar"]')) return alternarChatFixo();
        const n = e.target.closest('[data-nome]'); if (n) { const c = q('campo'); c.value = `@${n.dataset.nome} ` + c.value.replace(/^@\S+\s*/, ''); c.focus(); }
      });
      q('form').addEventListener('submit', async (e) => {
        e.preventDefault(); const c = q('campo'), botao = janelaChat.raiz.querySelector('.env'); const texto = c.value;
        if (!texto.trim()) return;
        botao.disabled = true; q('status').textContent = 'enviando…';
        const ok = await enviarNoChat(texto);
        if (janelaChat) { botao.disabled = false; if (ok) c.value = ''; q('status').textContent = ok ? 'enviada ✓' : 'não foi — veja o status do bot'; }
      });
      manterChatAberto(); renderJanelaChat();
    }
    function marcarChatFixo() {
      if (!janelaChat) return;
      const r = janelaChat.raiz, b = r.querySelector('[data-jx="fixar"]');
      if (b) { b.style.opacity = chatFixo ? '1' : '.45'; b.title = chatFixo ? 'Fixada: clique para soltar' : 'Fixar a janela neste lugar (ela reabre aqui quando o jogo carrega)'; }
      if (!janelaChat.win) { r.dataset.fixo = chatFixo ? '1' : ''; r.style.resize = chatFixo ? 'none' : 'both'; const h = r.querySelector('h3'); if (h) h.style.cursor = chatFixo ? 'default' : 'move'; }
    }
    async function alternarChatFixo() {
      chatFixo = !chatFixo; persistir();
      if (chatFixo && janelaChat?.win) { fecharJanelaChat(); await abrirJanelaChat(); } // janela própria → presa dentro da página
      marcarChatFixo(); status(chatFixo ? 'chat: janela fixada neste lugar 📌' : 'chat: janela solta');
    }
    if (chatFixo) setTimeout(() => abrirJanelaChat(), 1500); // fixada: reabre no mesmo lugar
    function soltarChatDoJogo() {
      document.getElementById(estiloChat.id)?.remove();
      if (abriuChatDoJogo) { const b = $$('.chat-na-caca__botao').find(visivel); if (b?.getAttribute('aria-pressed') === 'true') b.click(); abriuChatDoJogo = false; }
    }
    function fecharJanelaChat() { if (!janelaChat) return; if (janelaChat.win) janelaChat.win.close(); else janelaChat.raiz.remove(); janelaChat = null; soltarChatDoJogo(); }
    function renderJanelaChat() {
      if (!janelaChat) return;
      const lista = janelaChat.raiz.querySelector('[data-jx="lista"]'); if (!lista) return;
      const chave = mensagensChat.length ? mensagensChat[mensagensChat.length - 1].id + mensagensChat.length : ''; if (chave === desenhouChat) return; desenhouChat = chave;
      const noFim = lista.scrollHeight - lista.scrollTop - lista.clientHeight < 40;
      const eu = meuNome(), rx = eu ? new RegExp(`@${eu}\\b`, 'i') : null;
      lista.innerHTML = mensagensChat.map((x) => `<div class="m${x.minha ? ' eu' : ''}${rx && rx.test(x.texto) && !x.minha ? ' ment' : ''}"><img class="r" src="${esc(urlJogo(x.rosto))}" alt=""><div class="c"><div class="l"><span class="n${x.patrono ? ' pat' : ''}" data-nome="${esc(x.nome)}" title="Responder">${esc(x.nome)}</span><span class="t">${esc(x.nivel)}${x.titulo ? ' · ' + esc(x.titulo) : ''}</span><span class="h">${esc(x.hora)}</span></div><div class="tx">${esc(x.texto)}</div></div></div>`).join('') || '<div class="st">sem mensagens ainda — o chat abre quando o herói estiver na tela de caça</div>';
      if (noFim) lista.scrollTop = lista.scrollHeight;
    }

    // ---------- 🛡️ "O bot nunca vende": botão no detalhe do item da Mochila ----------
    const nuncaVender = (nome) => !!nome && CONFIG.espoliosProtegidos.some((x) => x.toLowerCase() === nome.trim().toLowerCase());
    function alternarNuncaVender(nome) {
      const lista = CONFIG.espoliosProtegidos.filter((x) => x.toLowerCase() !== nome.toLowerCase());
      const protegeu = lista.length === CONFIG.espoliosProtegidos.length;
      if (protegeu) lista.push(nome);
      CONFIG.espoliosProtegidos = lista;
      if (JSON.stringify(lista) === JSON.stringify(CONFIG_PADRAO.espoliosProtegidos)) delete configSalva.espoliosProtegidos; else configSalva.espoliosProtegidos = lista;
      persistir(); if (painel.classList.contains('bc-com-config')) preencherConfig();
      status(protegeu ? `🛡️ ${nome}: o bot nunca vende` : `${nome}: o bot pode vender de novo`);
    }
    function marcarDetalheItem() {
      for (const d of $$('.detalhe-item').filter(visivel)) {
        const nomeEl = $('.detalhe-item__nome', d); if (!nomeEl) continue;
        const nome = nomeEl.innerText.trim(); if (!nome) continue;
        let b = $('.bc-nunca-vender', d);
        if (!b) {
          b = document.createElement('button'); b.type = 'button'; b.className = 'bc-nunca-vender';
          b.style.cssText = 'display:inline-flex;align-items:center;gap:4px;margin:4px 0;padding:2px 8px;border-radius:8px;border:1px solid #8a6a2f;font:600 12px system-ui,sans-serif;cursor:pointer';
          b.addEventListener('click', (e) => { e.stopPropagation(); alternarNuncaVender(b.dataset.nome); marcarDetalheItem(); });
          nomeEl.after(b);
        }
        const on = nuncaVender(nome);
        if (b.dataset.nome === nome && b.dataset.on === String(on)) continue;
        b.dataset.nome = nome; b.dataset.on = String(on);
        b.textContent = on ? '🛡️ O bot nunca vende' : '🛡️ Bot pode vender';
        b.title = on ? 'Clique para o bot poder vender de novo' : 'Clique para o bot nunca vender este item (nem no Mercado, nem no Ferreiro)';
        b.style.background = on ? '#2f6b2f' : '#2a2118'; b.style.color = on ? '#fff' : '#c9b48a';
      }
    }

    // ---------- ☕ Pedido de doação (Pix) — aparece de hora em hora ----------
    const PIX_COPIA_E_COLA = '00020126580014br.gov.bcb.pix0136f196b377-9bec-4b13-ac38-20eba505eef7520400005303986540568.005802BR5917ALBERTO RODRIGUES6009SAO PAULO62070503***630416F8';
    const PIX_CHAVE = 'f196b377-9bec-4b13-ac38-20eba505eef7';
    const PIX_QR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" shape-rendering="crispEdges" style="width:180px;height:180px;display:block;margin:8px auto;border-radius:6px"><rect width="49" height="49" fill="#fff"/><path fill="#000" d="M2 2h7v1h-7zM11 2h1v1h-1zM15 2h2v1h-2zM21 2h1v1h-1zM23 2h2v1h-2zM29 2h4v1h-4zM35 2h1v1h-1zM38 2h1v1h-1zM40 2h7v1h-7zM2 3h1v1h-1zM8 3h1v1h-1zM15 3h2v1h-2zM18 3h2v1h-2zM21 3h1v1h-1zM23 3h1v1h-1zM26 3h1v1h-1zM29 3h1v1h-1zM33 3h1v1h-1zM35 3h1v1h-1zM37 3h1v1h-1zM40 3h1v1h-1zM46 3h1v1h-1zM2 4h1v1h-1zM4 4h3v1h-3zM8 4h1v1h-1zM10 4h1v1h-1zM12 4h2v1h-2zM15 4h7v1h-7zM23 4h1v1h-1zM28 4h3v1h-3zM32 4h4v1h-4zM37 4h1v1h-1zM40 4h1v1h-1zM42 4h3v1h-3zM46 4h1v1h-1zM2 5h1v1h-1zM4 5h3v1h-3zM8 5h1v1h-1zM10 5h4v1h-4zM15 5h1v1h-1zM17 5h3v1h-3zM21 5h4v1h-4zM26 5h2v1h-2zM29 5h1v1h-1zM31 5h1v1h-1zM37 5h2v1h-2zM40 5h1v1h-1zM42 5h3v1h-3zM46 5h1v1h-1zM2 6h1v1h-1zM4 6h3v1h-3zM8 6h1v1h-1zM10 6h3v1h-3zM15 6h1v1h-1zM18 6h1v1h-1zM22 6h7v1h-7zM30 6h1v1h-1zM32 6h1v1h-1zM34 6h1v1h-1zM36 6h3v1h-3zM40 6h1v1h-1zM42 6h3v1h-3zM46 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h4v1h-4zM19 7h2v1h-2zM22 7h1v1h-1zM26 7h2v1h-2zM29 7h1v1h-1zM40 7h1v1h-1zM46 7h1v1h-1zM2 8h7v1h-7zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM20 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM38 8h1v1h-1zM40 8h7v1h-7zM10 9h2v1h-2zM14 9h1v1h-1zM16 9h1v1h-1zM18 9h1v1h-1zM22 9h1v1h-1zM26 9h2v1h-2zM30 9h1v1h-1zM32 9h1v1h-1zM34 9h1v1h-1zM2 10h1v1h-1zM4 10h5v1h-5zM12 10h1v1h-1zM17 10h1v1h-1zM22 10h5v1h-5zM28 10h1v1h-1zM31 10h1v1h-1zM34 10h1v1h-1zM38 10h1v1h-1zM40 10h5v1h-5zM4 11h4v1h-4zM9 11h3v1h-3zM22 11h1v1h-1zM24 11h1v1h-1zM26 11h1v1h-1zM30 11h1v1h-1zM34 11h2v1h-2zM38 11h1v1h-1zM41 11h1v1h-1zM43 11h4v1h-4zM3 12h3v1h-3zM7 12h3v1h-3zM11 12h1v1h-1zM13 12h1v1h-1zM15 12h2v1h-2zM18 12h1v1h-1zM20 12h1v1h-1zM22 12h2v1h-2zM26 12h1v1h-1zM28 12h1v1h-1zM30 12h1v1h-1zM32 12h3v1h-3zM36 12h1v1h-1zM38 12h4v1h-4zM3 13h2v1h-2zM6 13h1v1h-1zM9 13h1v1h-1zM12 13h7v1h-7zM20 13h2v1h-2zM26 13h4v1h-4zM31 13h2v1h-2zM34 13h1v1h-1zM38 13h2v1h-2zM43 13h2v1h-2zM6 14h1v1h-1zM8 14h2v1h-2zM11 14h3v1h-3zM15 14h2v1h-2zM20 14h1v1h-1zM23 14h1v1h-1zM25 14h1v1h-1zM27 14h1v1h-1zM29 14h3v1h-3zM33 14h1v1h-1zM36 14h2v1h-2zM40 14h2v1h-2zM2 15h2v1h-2zM6 15h2v1h-2zM9 15h2v1h-2zM13 15h2v1h-2zM16 15h1v1h-1zM18 15h2v1h-2zM23 15h2v1h-2zM26 15h2v1h-2zM29 15h3v1h-3zM33 15h1v1h-1zM35 15h1v1h-1zM38 15h2v1h-2zM44 15h3v1h-3zM2 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM12 16h5v1h-5zM20 16h2v1h-2zM23 16h1v1h-1zM25 16h1v1h-1zM28 16h1v1h-1zM31 16h3v1h-3zM35 16h3v1h-3zM40 16h1v1h-1zM42 16h1v1h-1zM44 16h1v1h-1zM2 17h2v1h-2zM5 17h3v1h-3zM10 17h4v1h-4zM16 17h3v1h-3zM21 17h1v1h-1zM23 17h2v1h-2zM29 17h2v1h-2zM32 17h8v1h-8zM41 17h2v1h-2zM44 17h1v1h-1zM46 17h1v1h-1zM5 18h1v1h-1zM7 18h4v1h-4zM12 18h2v1h-2zM15 18h2v1h-2zM18 18h4v1h-4zM23 18h1v1h-1zM26 18h1v1h-1zM35 18h3v1h-3zM40 18h1v1h-1zM43 18h1v1h-1zM45 18h1v1h-1zM2 19h1v1h-1zM4 19h2v1h-2zM9 19h2v1h-2zM12 19h1v1h-1zM14 19h1v1h-1zM18 19h1v1h-1zM24 19h2v1h-2zM28 19h1v1h-1zM30 19h4v1h-4zM35 19h1v1h-1zM38 19h1v1h-1zM45 19h2v1h-2zM3 20h1v1h-1zM5 20h2v1h-2zM8 20h2v1h-2zM14 20h4v1h-4zM20 20h1v1h-1zM22 20h3v1h-3zM26 20h1v1h-1zM28 20h1v1h-1zM31 20h1v1h-1zM35 20h1v1h-1zM39 20h1v1h-1zM43 20h2v1h-2zM7 21h1v1h-1zM11 21h3v1h-3zM15 21h1v1h-1zM17 21h1v1h-1zM21 21h1v1h-1zM25 21h1v1h-1zM28 21h1v1h-1zM30 21h2v1h-2zM33 21h3v1h-3zM37 21h3v1h-3zM42 21h1v1h-1zM45 21h1v1h-1zM3 22h1v1h-1zM6 22h6v1h-6zM15 22h2v1h-2zM18 22h1v1h-1zM22 22h5v1h-5zM29 22h1v1h-1zM31 22h3v1h-3zM35 22h1v1h-1zM38 22h6v1h-6zM45 22h1v1h-1zM2 23h5v1h-5zM10 23h1v1h-1zM12 23h1v1h-1zM15 23h1v1h-1zM18 23h3v1h-3zM22 23h1v1h-1zM26 23h3v1h-3zM32 23h2v1h-2zM35 23h1v1h-1zM38 23h1v1h-1zM42 23h1v1h-1zM44 23h3v1h-3zM5 24h2v1h-2zM8 24h1v1h-1zM10 24h3v1h-3zM14 24h2v1h-2zM17 24h1v1h-1zM22 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM28 24h2v1h-2zM31 24h1v1h-1zM35 24h1v1h-1zM38 24h1v1h-1zM40 24h1v1h-1zM42 24h1v1h-1zM44 24h1v1h-1zM2 25h1v1h-1zM5 25h2v1h-2zM10 25h1v1h-1zM12 25h1v1h-1zM14 25h1v1h-1zM22 25h1v1h-1zM26 25h5v1h-5zM32 25h1v1h-1zM35 25h4v1h-4zM42 25h1v1h-1zM44 25h3v1h-3zM2 26h1v1h-1zM4 26h1v1h-1zM6 26h5v1h-5zM12 26h2v1h-2zM15 26h1v1h-1zM17 26h3v1h-3zM21 26h6v1h-6zM28 26h1v1h-1zM31 26h1v1h-1zM34 26h2v1h-2zM38 26h6v1h-6zM5 27h2v1h-2zM9 27h4v1h-4zM15 27h4v1h-4zM20 27h3v1h-3zM24 27h1v1h-1zM26 27h2v1h-2zM30 27h1v1h-1zM33 27h1v1h-1zM35 27h1v1h-1zM39 27h1v1h-1zM41 27h1v1h-1zM43 27h4v1h-4zM4 28h1v1h-1zM6 28h4v1h-4zM11 28h1v1h-1zM14 28h1v1h-1zM16 28h1v1h-1zM22 28h1v1h-1zM24 28h1v1h-1zM28 28h1v1h-1zM32 28h1v1h-1zM34 28h1v1h-1zM36 28h1v1h-1zM39 28h2v1h-2zM2 29h1v1h-1zM4 29h3v1h-3zM15 29h1v1h-1zM17 29h2v1h-2zM25 29h2v1h-2zM31 29h2v1h-2zM34 29h1v1h-1zM36 29h2v1h-2zM39 29h1v1h-1zM41 29h2v1h-2zM44 29h3v1h-3zM2 30h4v1h-4zM7 30h2v1h-2zM10 30h1v1h-1zM13 30h1v1h-1zM15 30h1v1h-1zM17 30h3v1h-3zM21 30h1v1h-1zM23 30h1v1h-1zM25 30h1v1h-1zM27 30h1v1h-1zM29 30h1v1h-1zM31 30h3v1h-3zM37 30h2v1h-2zM42 30h2v1h-2zM2 31h3v1h-3zM11 31h3v1h-3zM15 31h2v1h-2zM18 31h3v1h-3zM22 31h1v1h-1zM24 31h1v1h-1zM26 31h2v1h-2zM29 31h1v1h-1zM34 31h2v1h-2zM37 31h3v1h-3zM41 31h1v1h-1zM43 31h2v1h-2zM46 31h1v1h-1zM2 32h2v1h-2zM5 32h4v1h-4zM10 32h1v1h-1zM13 32h1v1h-1zM23 32h1v1h-1zM25 32h2v1h-2zM28 32h1v1h-1zM30 32h2v1h-2zM36 32h2v1h-2zM41 32h4v1h-4zM46 32h1v1h-1zM2 33h1v1h-1zM4 33h3v1h-3zM14 33h4v1h-4zM24 33h2v1h-2zM27 33h1v1h-1zM30 33h1v1h-1zM32 33h4v1h-4zM37 33h5v1h-5zM43 33h3v1h-3zM2 34h1v1h-1zM6 34h1v1h-1zM8 34h3v1h-3zM13 34h1v1h-1zM15 34h1v1h-1zM17 34h1v1h-1zM19 34h2v1h-2zM22 34h2v1h-2zM25 34h3v1h-3zM30 34h1v1h-1zM35 34h1v1h-1zM41 34h1v1h-1zM2 35h1v1h-1zM5 35h3v1h-3zM11 35h2v1h-2zM14 35h3v1h-3zM18 35h3v1h-3zM22 35h5v1h-5zM28 35h1v1h-1zM32 35h1v1h-1zM35 35h1v1h-1zM37 35h2v1h-2zM40 35h1v1h-1zM42 35h2v1h-2zM45 35h2v1h-2zM6 36h1v1h-1zM8 36h5v1h-5zM14 36h2v1h-2zM17 36h1v1h-1zM20 36h1v1h-1zM23 36h3v1h-3zM28 36h2v1h-2zM35 36h1v1h-1zM41 36h2v1h-2zM3 37h4v1h-4zM10 37h5v1h-5zM17 37h4v1h-4zM22 37h2v1h-2zM26 37h1v1h-1zM30 37h4v1h-4zM35 37h7v1h-7zM44 37h2v1h-2zM2 38h1v1h-1zM5 38h2v1h-2zM8 38h2v1h-2zM11 38h1v1h-1zM13 38h2v1h-2zM17 38h1v1h-1zM21 38h7v1h-7zM29 38h1v1h-1zM32 38h3v1h-3zM38 38h5v1h-5zM10 39h2v1h-2zM14 39h1v1h-1zM16 39h1v1h-1zM18 39h1v1h-1zM20 39h3v1h-3zM26 39h1v1h-1zM29 39h4v1h-4zM34 39h3v1h-3zM38 39h1v1h-1zM42 39h1v1h-1zM44 39h3v1h-3zM2 40h7v1h-7zM11 40h5v1h-5zM17 40h3v1h-3zM21 40h2v1h-2zM24 40h1v1h-1zM26 40h2v1h-2zM29 40h1v1h-1zM33 40h2v1h-2zM37 40h2v1h-2zM40 40h1v1h-1zM42 40h1v1h-1zM44 40h1v1h-1zM2 41h1v1h-1zM8 41h1v1h-1zM10 41h1v1h-1zM13 41h1v1h-1zM16 41h4v1h-4zM22 41h1v1h-1zM26 41h1v1h-1zM29 41h2v1h-2zM35 41h1v1h-1zM38 41h1v1h-1zM42 41h1v1h-1zM44 41h2v1h-2zM2 42h1v1h-1zM4 42h3v1h-3zM8 42h1v1h-1zM10 42h1v1h-1zM12 42h6v1h-6zM20 42h1v1h-1zM22 42h5v1h-5zM28 42h1v1h-1zM32 42h2v1h-2zM35 42h1v1h-1zM38 42h6v1h-6zM2 43h1v1h-1zM4 43h3v1h-3zM8 43h1v1h-1zM10 43h9v1h-9zM22 43h3v1h-3zM26 43h2v1h-2zM29 43h2v1h-2zM32 43h1v1h-1zM35 43h1v1h-1zM41 43h2v1h-2zM44 43h1v1h-1zM2 44h1v1h-1zM4 44h3v1h-3zM8 44h1v1h-1zM10 44h1v1h-1zM12 44h1v1h-1zM16 44h4v1h-4zM23 44h1v1h-1zM26 44h1v1h-1zM28 44h1v1h-1zM30 44h1v1h-1zM34 44h1v1h-1zM36 44h1v1h-1zM43 44h3v1h-3zM2 45h1v1h-1zM8 45h1v1h-1zM11 45h1v1h-1zM15 45h1v1h-1zM18 45h1v1h-1zM22 45h2v1h-2zM25 45h1v1h-1zM30 45h1v1h-1zM34 45h3v1h-3zM38 45h2v1h-2zM44 45h1v1h-1zM2 46h7v1h-7zM10 46h1v1h-1zM13 46h1v1h-1zM16 46h2v1h-2zM21 46h1v1h-1zM23 46h1v1h-1zM26 46h3v1h-3zM32 46h2v1h-2zM37 46h1v1h-1zM39 46h1v1h-1zM43 46h1v1h-1zM45 46h1v1h-1z"/></svg>';
    const CHAVE_DOACAO = 'botCalibia.doacao';
    let avisoDoacao = null;
    function lerDoacao() { try { return +localStorage.getItem(CHAVE_DOACAO) || 0; } catch { return 0; } }
    function gravarDoacao(t) { try { localStorage.setItem(CHAVE_DOACAO, String(t)); } catch {} }
    if (!lerDoacao()) gravarDoacao(Date.now()); // primeira vez: só daqui a 1 h
    function fecharDoacao() { avisoDoacao?.remove(); avisoDoacao = null; }
    function mostrarDoacao() {
      if (avisoDoacao) return;
      gravarDoacao(Date.now());
      const d = document.createElement('div');
      d.id = 'bot-calibia-doacao';
      d.style.cssText = 'position:fixed;z-index:2147483647;left:50%;top:50%;transform:translate(-50%,-50%);width:300px;padding:14px 16px;background:#2a2118;color:#f3e6c8;border:2px solid #c9a24a;border-radius:12px;box-shadow:0 10px 40px #000c;font:14px/1.4 system-ui,sans-serif;text-align:center';
      d.innerHTML = '<div style="font-weight:700;font-size:16px;color:#f5c542">☕ Gostou do Bot Calibia?</div>'
        + '<div style="margin-top:6px">O bot é gratuito e feito nas horas vagas. Se ele te ajuda, considere uma doação de <b>R$ 68,00</b> via <b>Pix</b>. Isso ajuda a manter as atualizações. 💛</div>'
        + PIX_QR
        + '<button data-dz="copiar" style="width:100%;padding:7px;border:0;border-radius:8px;background:#3c8d3c;color:#fff;font-weight:700;cursor:pointer">📋 Copiar Pix de R$ 68,00 (copia e cola)</button>'
        + `<div style="margin-top:6px;font-size:11px;color:#c9b48a;word-break:break-all">Chave Pix: ${PIX_CHAVE}</div>`
        + '<div data-dz="msg" style="min-height:16px;font-size:12px;color:#8fd18f;margin-top:4px"></div>'
        + '<button data-dz="fechar" style="margin-top:4px;padding:5px 14px;border:1px solid #8a6a2f;border-radius:8px;background:transparent;color:#c9b48a;cursor:pointer">Agora não</button>';
      d.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-dz]'); if (!b) return;
        if (b.dataset.dz === 'fechar') return fecharDoacao();
        if (b.dataset.dz === 'copiar') {
          let ok = false;
          try { await navigator.clipboard.writeText(PIX_COPIA_E_COLA); ok = true; } catch {
            const t = document.createElement('textarea'); t.value = PIX_COPIA_E_COLA; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch {} t.remove();
          }
          d.querySelector('[data-dz="msg"]').textContent = ok ? 'Copiado! Cole no app do seu banco em Pix → Copia e Cola. Obrigado! 🙏' : 'Não consegui copiar — use o QR Code ou a chave acima.';
        }
      });
      document.body.appendChild(d);
      avisoDoacao = d;
    }
    function verDoacao() { if (CONFIG.pedirDoacao && !avisoDoacao && Date.now() - lerDoacao() >= 60 * 60000) mostrarDoacao(); }

    // ---------- 🧙 Skin do herói: troca o desenho do seu herói (cena, retrato, tela do Herói) só na sua tela ----------
    const SKIN_MAGO = { corpo: 'data:image/webp;base64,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', rosto: 'data:image/webp;base64,UklGRmQTAABXRUJQVlA4IFgTAADQPwCdASqAAIAAPl0mjUUjoiEZvO3oOAXEtgBo3SAtrxCzI8M7wN1K64f69EXmE86bzDecL+KvvA/uX7R+4R/S/7T1oXoAftN6dHsq/3D/yekdqy0ljdz998DfGN7K/ZP3I/untQYg+tbUO+QffX9Z+Z/tT30/GH/F9QX2R/ovDp2iVp/QO91PuP+48STVH6xvcA/nf9f/2n5s+sl4ZXn/sBfz3+3f7n/Hfkz9NP9V/5v9j+a3tf/Q/8N/4f8v/jf2J+wj+af1r/d/4L98f8585Ps0/cn2XP2eWiWVcDwaumRor0UWbNxh3B/F++tgTZNv2MukIjNhKRM/oV8PiIhipihf0ROgHEM06mP0n7GKjF1O0pFiZu1uf1q7GcW1Qv1q9yC+jaVPWX74DKPgX4YI9se+mMO44LJ2KHvAWigZO6fkQ3dqDc6/3YzETr/14TGBXrGR0IZQYIOQU3B7fAvKGawwcjOnRtjr3FCRFWsccOrsnqUg59al0F/qb+1TAZtPQ4xU7QIMrMjxhnhWoi0qEzdB7jc+XpSzdccTajjR2KCZ9fpMxvgDr8/KxBc3in/NEBPej4EEBDEMbkHm97sMwBhTZpz5g88jBfbb+yHkPLwHRQ4dXs7k4jDZcadlFhpYDcYAM07/o/J/1ObFzRyscj8uhoo0zVeB7yhN8fidN/uN34HxyQAA/v4PTVSV4gw5mWFLEXT/9P7F/sPqiOA9a7PzA5/4batlIWsb90T7Zr43ZAwPL/zQpQ2qNzFdcmLdPQIc4Wkk4A4UCu7s7hdt8zo35yv99n4wdMENlv67DvVDeMzbb+tgkvtTMTdEzgG0MmAIOTObWMqz2+IHmEtVFkoF7IZ0Y1cYQQ8eu//qr+xDScW4+ibLKnTHv4Y1O669BrnmPbkIsKEduq47aCzxakPvAlaeoa63t5PQAyyOwDW6d4ifyFrrkzWFNHdaBvvLJOnSqiFnk9pnmwm5yjzhvfuAhKNgpRGWEV/bAWnInPhDHOqCAP8ak6ae+Ii+ad7XXehctfN/pmoLIqCBokZA5J6Zf1DpiT585BWWIQketestK0fdvj5Y3AU8AX/Rb6DDdihwqJUkBuH4oiMPCbYgrYDHXmcV0V5ctEVWE9eg8EUFrScvn7aWAJbI4tQp8mtTnqW3rRKSkjDckCgS4383P9CXtjz+jYpu23XNM5xIHGbn8xLel6+sQzhRepx3RA1KvK2C632Q3gL0Lo7SS1Bnd1jerCmC1MpQ72Xh68iIxqNIZWeCRSqa7U9ZcPxEOXk1/Gw+HFaEgShqYPgrKDphyOReGoJvk4r9kVtc/sGlSHJVzQk1rzcBWdz8t+fB2ppM/e+Yx/S0TRrufYWuWXSXNPDFPfW9VzKdD6U93/yRZmooq6XsaH2+zzx0zDtb/zUFGdDImJVHjv3aSqoa1R/4RyYWLsH2zVlM+PnI3jpFGZ4Amgjeb2uzWUKVllRHPdtuqMKVbc6h5z6Jszmga62BmWgF91AsNvNlCX+gWAoNyYZksPCK+YNMQFzpBd3JKfiC0657Txtm00kFx2rI0L4btFTSgV+ZjWasIPePsJh2vztnRuI7lUP/h/cQSpHMl08aa1PaqS8gPGIM2i0WOroyf51603HxdefmKhZbKADpBdNO2nyNvxDD1be90ZbGgbBJl2W37xSlbX7odXTOvBTZDl4hdXutA790QDCQ6bvKu6CPKLBbjEGG+5ovujVris/Ag6yYI82Gf91lV0qNrJ66mcXzjgEt3Bu19gQQZplaKCEW1LodhtpsvstQ8WDabHSuHB/duwojEr6t58Oh7WsEXLV0MOIIMoiOXxlqxYIzg2vy0NZxY4PbCIpqE8V8iPmUMNnI71ue4FeGeHW0j7TPObxqqnJeFaHXHCjuZ4zxHviJj38uL7ymJPTgZyt/lJFmz5EsN3Dte34mslpc8e5980ZcEQOadSitcrHqhPc9j1hyu6H3/K5o2xTThPCtfbXone0SmIf3g/1MX60lzlBt2m0nodmsJA12b9dh9q//pbRTn2GjWhfxd4HY/5rr7PMtAYGH6LhcRio1nVx96+onmhMqfIfGCONsrH/UnJZ5EZL4XQvtSVSjb9tCz5m+0LRN/BY6bKZbWGNMiMKN38eUbmwl6R/afbo9K1niflkNGikb65YjX9q6keuI90Iu4ywaGthpFzWLmfe7zF7kBhq51yTJeCA6PGxwdS5AGwB4w1PJKhdlUdz343dERwkfo1dmj5lJhmXV/aTG/e+rnIQbRn8CEBnyaicK8g964vp7x/Rf5XWFjVyX6GGDevvmoZHBs4s22KNx5AyDQhbSGD/rXg2vO4jzAX7KSTv44vFJf7YkoLQF2DLcK6ubH7v2wb1SuEXLYrqAHm5v3Y5okai94zb0zYxKsimHQFyPiMR2yXl5IGAn5Hvlpt7zX8HZGnTOq0f/HwUPOlTELgs/kGSz+TYrCdEF4Q3RqaT8YFFXQxhI+x9N2MfXh4LLXyOCNS66gCME3d3QNqivCD0xkm0/5pnU+U6Z13YtTXHrvTiHcjvYyYpOK9aLarUAAOH4b3Uxq76HNxQuwEeOn/d11GNvtqbDHaHfS+IumTqbTc5wZPT83sN20R1Ea9PwsF5jscC+FvM75OryJuoRMJKL+jMFSQiLjn4V9XXc6rHDqAvHqwg/ce+JAlPfCC7oGW5pmhNkEGRQinLQ63Um7sYmKWj0q5OZTkcaYMr+fRyPJG/X8Y+d57w/yEeBkN8DTdfbYvL/Xx2nldzwZJSx3l7JmOZptr0LgD3CSf9IJzE4XJWqPc2XOLsYwb+6uv+j7CbjPa7JkvTtfLveeb823yLaJxA36t5pWCTVYiPIuG1xjFFj9GOyDbiE2400fyaAcO6Jbct3tN7+iSZSmaT536lB+U6MMwr5LgMoOzblSaZFSzdpZlp3C9hT6CASZjrA16227eqbaPexMWxtGLKsJOXRlyiTaYet4o3ITX7veisX2NLYGEodHAAenWbfy0gvV91eW84DnB96zJJ0feeq6/isq6zg637zKEgRsXvy859YOsNFq8li/B1VplFlIogDoSnkPoQ2dr3Bv1SpOts711nEcxodhhw7iDJqrMu8xObnBe75qWG0n93VU3Kvb9FYrW+T9dKhFU3UQB9Hqf6Slh3t8G3Qba4m+ErcgP6QZ18gnjdl8bHkCynY/QkW/l1VDnaBVu87TUXQF3f2EX56V/nNpsindWX8DQv1Oky7XXRVKt6JrfQ4nah0iVfxCFXwnjmwqnfDjABypEQiEMTecWSIKJL9szCPCq6sFKYhZ9GaXsAKdyX//IrX63tyg9upz4w9rgts37q6P/meKgN/e38hkZlyD8qBPVv4ODZTa9C2UOBW0CdWfM1orWoSlnnJxa7/e6wDECPcSu07iHlDYHfmBql6KZdTk2An9VLiu5Gtbhbv51JRCOlqTLcsb/x1BQ5uju9u7gaGWnbqxyuaOfYb9uFYqOjysjtC1X6mPFawsKq4/RL7xpwSqGZswVcdtnYmoSBDqU0d1RHrxBzXEn4hTG6zc9Z8grjCY3Kj7ioc/2IDR37txRAh8CbH6XQ5UACIu6Bfvei7nC+kcYmxPnymcxxUBuSNXWkhMNrZsVJnub5p0EyeViMaIfKGhtMfOYZpb+cay7pSiEmgL29H5Ag6IYAZwoxgWmkaCwJl6m4oi04U/tmVoV6mOcZNXTk4h8WknxvhAb++sh3npFOJeajJjSWAdyJIB9IczfqImXsSgTOU71n978mPe+6acsXan3s/N3UZzM8Fpe+tW7GUID9fe2hPWX5YJ/DqoXmTpwcZJZGBM7J3GMolEiF3pKkhQCqGnGbP7ZjxZ9iuJdrqPiS37/iuwjT9CSxSQ3n8FFmXkXvneEv5JELEJ6Y+nbntPPloIhql6xauBAwi7TkEdNHB1GMxCRqoor+hYxYeJIuo5J5Gtmu2F1DAPY0gt+MJ5d2lNpa98VkdRF4yhFl+64ZMlO2sI2uFetOQBmjOfO22esz/AZPvoRyFL7AzGIJPmJzepaCJCGXIj4K918/7UjrDL2x3DRz+YdEQq/lxgOTxEs3RsY9qrSxqXDNej7fIV4KUh+no6I0cGIfacm+AMKBUfthn0lcUYvylKuTU58G4HTmV3Zk2L4dth4rzZztpZ2YMXVJHjDsOwRckMHNIk8HMsKtZwfOFWofo6WEBvncYa+HFYsnfCWU+HfwPnrb5/1KOEONYNGED18V0ZAJVkp8pPQl2R35Jlk5PB+lkSU1Zicm2IJHrIs1gjY01tLlzF9bQDUTsRbK9qzjPALosMJ/3712nL3syrkTMvsrPXld8HpPcu3PV4BhtBihaEqSZSU12QKFq5snkycEf1KwWOvsM9PyG1ETWiMy1swb8p1rfnDxk5OQNmdpi6ulgz/yk7CNwErzCQ5OO5o7Vr4Cd9VCMs/J8FzKjJq7ySWF7S7gYMz4wmnkwQwq7pE2U4jK8hA1a1ajZQCepo57/gMaTwihkFVf3ZRgUNCpcoeJA/EWEtvBGGv8fDBulYBE9cOxl6fBo2U2HhL9tGRLj3qjnQCHMtfTRnR0RHdsjVUglAKKYfNFBpfo9KkKFSrqb7DPNX6nMpcPRTbR7X12gDOe61laDLJdTV7FHaGS+Gs+BlydErgCq3p7UUGd8H3BWuvBU+8aoL0n0uYlEsgZYnleeuwuiN/93ezVuji+nWhNYr895fdmYyDyhUmsXxvhHZt2tvtWVD4jNeAvb4pYbUyuLAeK2smvEr7cqexZCpRhZNsHmxMYCobOu36smhKup8BRKkGICNJRDPA0oKamZEkbr7giJxFWmF0ATT3ZQvidmYOHJ6t91hlRRMLKl23PytqakbwZiYczdLmEDh06tggOsVzYskKtaeGWzQveaNdJCe6mOBgahvAxIasy5nFC9hps2WtR4g7+eKa7unqzryIITlBgxWpBYCHLoYtqCxFB2pfATNKQ2BBIVj8MMHGkAk0Ot1IttcUhLswF/SSKfzEWtJFR2+YQ3SksM3xOUO3eJsQqpuqrGh/b9V5cX3jDkLXqX6toyLySB3q6X0iAIA3+D1Vsl87MWrMllxvdcR0UOQwOlDQKGdymrRyYzO7Mj7e9+/eF4au/EbEu2BDVcfJFwwV+Fn8Yjbx7eEEoykW1ioS53aNTx2aAgRnG51cJg/pefQloJ4GKI4mtXi7TtG9f0pvO8wN43L5Ptf1DCRNzQQiWjVpM4MiceWnarA+O/nKzFrMaHkVESwzMNb9SF08ojiPPYgy6mHe6eWW2La95H/iFYKiPx9SA3WAHOWcWI3lzsNGA1JumejWbUGKOrPtnyggZ19ZmIM4QqKuMvWGm+ebkUi3y9ClSncyCq2NprXynscyLPg5Drec15tRdBYaT6b/LGCxk8kr68WSKhTvPV8XQaqNrE0SC7VBg8oL78c9vluyDuG6Uz4M5i/fFOez2apVlHPZwIXi/gObV6nVyIZ3hiMtMQoK/CofjlGc8cD3R9YSAfydJ3Q7nCq+9ZcLfq9bQnn9GynVT2++MAQM/5yU4mzNgvCmyxuTrpchwypyqD2uC1O4hlDCar857CK+f55BEm86LV+dgUgAtXlin3fD5na9dNp9TPLy/lhwYCId/61d5LkrdqyWTtJnvEWEOXdlP6FZ3moyQru4eHSJr3fe0AEUhhDhsuD6bEPuE7eb5/y9K5JrvFM2UwHaLASZDIWrOPiU/HCzE21C2V9KJvJBkRfFJPfDc1iJbxIe6nrSEN3MZOTuSXAm1RtXaay4G/H5hCUU0OjDojTG2hqvMee+8mkPnCyqqCQMT8Csb+GN+OE6+SUIbKexV0/YADqedFJ8VLqFjq5SF4l5fQA8unzmOaRgL3xyj2Cv+UOvr48nlC83XaZiKNamVbfYYIbwvnaQXWO0ey21q306GUMiGV02y/B8cAGoDYS4WjuYyq7L5oSCcOHqJxlRfrUPgAtXZuZhUGjkPUMXxzSwt9txAegzcwK+IH9BK+JzNztqKsmHUVkidBtHuvzG3r0nq/NH9ljin0USasOBjpo6qBCtXfLkuQCeLn4Trqn2PR4VOrlbCkx5fbRCHOCbnHkebp+q1G/9eCGnp9gMYhbGqJD2LvPR6vwomqJitdtVZm+PH8XE2ZEDvBBVPYIzY3z61WENDshYbCoZCPbyKsmUTqsIWVkXHFfjSdzu8lztePURs8IKSIDWDJ9Zv7/XbtqKqFfVhurqZ4TAcWWNQEwnk8HuEa5EVdhQvC/tK1J234J0HJ9WDEWGH2/YDz+e58uZP5+f0U4ftuohlUx17kYeBDlKcRxblo0HQd1h2R2JuJQT2Gf8MZpFA7jsQ47yy4bkeRfpUEtdr7KUpZ3JrCHIebeySkQa/jkAD4l59CWT5sBDjS4ZOi3ngfR4RpO/yubCMfAyo4Vgj8NHoVVBZUqTWZ/KE2XU1g/d/7N/AXehz2EQmgAB7a3sO7WB5gvKCuW12YDtv9qzQnXFpXPFvKuTHiUeRVKtNw9W5bDlJxZPbY8wb41UCwm97p5OFhWY3uBO0ugpsD+GbW40T8zu7hnnma7D32X6Bd+d+wSEiWFNg0zzYynNStrSPEmu3e2QdSfmsoAA==' };
    let baseHeroi = '';
    const skinAtiva = () => CONFIG.skinHeroi === 'mago' || (CONFIG.skinHeroi === 'auto' && NOME_HEROI === 'Skavazza');
    function aplicarSkin() {
      const imgs = $$('img[src*="/assets/herois/"], img[data-bc-src]');
      if (!skinAtiva()) { for (const i of imgs) if (i.dataset.bcSrc) { i.src = i.dataset.bcSrc; delete i.dataset.bcSrc; i.style.objectFit = ''; } return; }
      const rosto = $('.cabecalho img[src*="/assets/herois/"], .cabecalho img[data-bc-src]');
      const m = (rosto?.dataset.bcSrc || rosto?.getAttribute('src') || '').match(/\/assets\/herois\/([^/?]+?)-rosto\.webp/);
      if (m) baseHeroi = m[1];
      if (!baseHeroi) return;
      for (const i of imgs) {
        const s = i.getAttribute('src') || '';
        if (s.startsWith('data:')) continue;
        const arq = (s.match(/\/assets\/herois\/([^/?]+)\.webp/) || [])[1];
        const nova = arq === baseHeroi ? SKIN_MAGO.corpo : arq === baseHeroi + '-rosto' ? SKIN_MAGO.rosto : null;
        if (!nova) continue;
        i.dataset.bcSrc = s; i.src = nova; i.style.objectFit = 'contain';
      }
    }

    // ---------- Barra fixa dos ícones ----------
    // Junta todos os ícones flutuantes do bot numa barra presa na beirada da tela (⚙️ → Barra dos ícones).
    const barraAtalhos = document.createElement('div');
    barraAtalhos.id = 'bot-calibia-barra';
    const estiloBarra = document.createElement('style');
    estiloBarra.id = 'bot-calibia-barra-estilo';
    estiloBarra.textContent = `#bot-calibia-barra{position:fixed;z-index:2147483646;display:flex;align-items:center;gap:8px;padding:8px;background:#1b140ee6;border:2px solid #8a6a2f;border-radius:14px;box-shadow:0 4px 14px #0008;max-width:calc(100vw - 12px);max-height:calc(100vh - 12px);overflow:auto;scrollbar-width:none}
#bot-calibia-barra[data-lado=esquerda]{left:6px;top:50%;transform:translateY(-50%);flex-direction:column}
#bot-calibia-barra[data-lado=direita]{right:6px;top:50%;transform:translateY(-50%);flex-direction:column}
#bot-calibia-barra[data-lado=topo]{top:6px;left:50%;transform:translateX(-50%);flex-direction:row}
#bot-calibia-barra[data-lado=baixo]{bottom:6px;left:50%;transform:translateX(-50%);flex-direction:row}
#bot-calibia-barra > *{position:relative!important;left:auto!important;top:auto!important;flex:none;box-shadow:none!important}`;
    barraAtalhos.addEventListener('pointerdown', (e) => e.stopPropagation(), true); // na barra os ícones não arrastam
    const ATALHOS_DA_BARRA = () => [atalhoTom, atalhoConq, atalhoDung, atalhoChaves, atalhoChefes, atalhoAcomp, atalhoChat];
    function aplicarBarra() {
      const lado = CONFIG.barraAtalhos || 'esquerda';
      if (lado === 'solto') { for (const a of ATALHOS_DA_BARRA()) if (a.parentNode === barraAtalhos) document.body.appendChild(a); barraAtalhos.remove(); estiloBarra.remove(); return; }
      if (!estiloBarra.isConnected) document.head.appendChild(estiloBarra);
      barraAtalhos.dataset.lado = lado;
      if (!barraAtalhos.isConnected) document.body.appendChild(barraAtalhos);
      for (const a of ATALHOS_DA_BARRA()) barraAtalhos.appendChild(a); // mantém a ordem
    }
    aplicarBarra();
    painel.querySelector('[data-cfg="barraAtalhos"]').addEventListener('change', () => setTimeout(aplicarBarra, 0)); painel.querySelector('[data-cfg=\"skinHeroi\"]').addEventListener('change', () => setTimeout(aplicarSkin, 0));

    // ---------- Tela do jogo para desktop ----------
    // O jogo é desenhado como celular (coluna 9:16 que escala pela largura). Aqui ele passa a escalar pela ALTURA
    // e a moldura fica mais larga: o conteúdo ganha espaço com o mesmo tamanho de letra. Com "Separar os quadros",
    // o personagem, o lugar e o menu vão para uma coluna à esquerda e os quadros de cada tela ficam lado a lado.
    const estiloTela = document.createElement('style');
    estiloTela.id = 'bot-calibia-tela';
    const LARGURAS = { celular: null, larga: 'min(100vw, calc(100dvh * 1.05))', ampla: 'min(100vw, calc(100dvh * 1.6))', cheia: '100vw' };
    const CSS_QUADROS = `
    .tela{display:grid!important;grid-template-columns:calc(620 * var(--px)) minmax(0,1fr);grid-template-rows:auto auto 1fr auto;grid-template-areas:"cab main" "lugar main" ". main" "nav main";column-gap:calc(10 * var(--px))}
    .tela > .cabecalho{grid-area:cab}
    .tela > .tela__barra-do-lugar{grid-area:lugar}
    .tela > .tela__conteudo{grid-area:main;min-height:0}
    .tela > .nav{grid-area:nav}
.tela > .painel.chat{grid-column:1;grid-row:3;min-height:0;align-self:stretch}
    .tela__conteudo--paineis{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(calc(640 * var(--px)),1fr));align-content:start;align-items:start}
    .tela__conteudo--paineis > .titulo-tela,.tela__conteudo--paineis > .npc-faixa{grid-column:1/-1}
    .tela__conteudo--paineis:has(> .painel-cena){grid-template-columns:minmax(0,1fr) calc(768 * var(--px))!important;grid-template-rows:minmax(0,1fr)!important;align-content:stretch!important;align-items:stretch!important;height:100%}
.tela__conteudo--paineis > .painel-cena{min-height:calc(700 * var(--px))}
.tela__conteudo--paineis > .painel-caca{align-self:start;min-width:0;overflow:hidden}
.tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))){grid-template-columns:minmax(0,1fr)!important}
.tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))) > .painel--conteudo:not(:has(> [class*="__lista"])){display:block!important;column-width:calc(620 * var(--px));column-gap:calc(16 * var(--px))}
.tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))) > .painel--conteudo:not(:has(> [class*="__lista"])) > *{break-inside:avoid;margin-bottom:calc(10 * var(--px))}
.tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))) > .painel--conteudo > [class*="__lista"]{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(calc(620 * var(--px)),1fr));gap:calc(10 * var(--px));align-items:start}
.tela__conteudo--paineis:not(:has(> .painel-cena)) .painel--conteudo{overflow:visible!important;overscroll-behavior:auto!important}
.tela > .tela__conteudo{overflow-y:auto}
.jogo{background:transparent!important}`;
    function aplicarTela() {
      const w = LARGURAS[CONFIG.larguraJogo];
      if (!w) { estiloTela.remove(); return; }
      estiloTela.textContent = `:has(> .jogo){width:${w}!important;max-width:none!important}\n.jogo{--px:calc(100dvh / 1366)!important;width:100%!important;max-width:none!important}` + (CONFIG.separarQuadros && Math.min(innerWidth / innerHeight, { larga: 1.05, ampla: 1.6, cheia: 99 }[CONFIG.larguraJogo] || 0) >= 1.4 ? CSS_QUADROS : ''); // só separa com espaço (Ampla/Tela cheia em janela larga)
      if (!estiloTela.isConnected) document.head.appendChild(estiloTela);
    }
    for (const k of ['larguraJogo', 'separarQuadros']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => setTimeout(aplicarTela, 0));
    if (window.__botCalibiaResize) removeEventListener('resize', window.__botCalibiaResize); // não deixa um bot antigo reaplicar a tela
  window.__botCalibiaResize = () => { clearTimeout(aplicarTela.t); aplicarTela.t = setTimeout(aplicarTela, 300); };
  addEventListener('resize', window.__botCalibiaResize);
    aplicarTela();

    window.botCalibia = api;
    window.botBaus = api; // compatibilidade

    timerRelogio = setInterval(() => { try { extrasTick(); diaTick(); lerTelaAcomp(); atualizarAtalhoAcomp(); renderJanelaAcomp(); lerChatDoJogo(); manterChatAberto(); manterChatDoJogoFixo(); marcarDetalheItem(); verDoacao(); aplicarSkin(); atualizarAtalhoChat(); renderJanelaChat(); } catch (e) { console.error("[bot-calibia]", e); } agendador(); render(); lerTelaTom(); lerTelaConquistas(); lerTelaBestiario(); atualizarAtalhoConq(); lerTelaContratos(); lerTelaChaves(); lerTelaMasmorras(); atualizarAtalhoTom(); atualizarAtalhoChefes(); atualizarAtalhoChaves(); atualizarAtalhoMasmorras(); renderJanelaTom(); renderJanelaConquistas(); renderJanelaChefes(); renderJanelaChaves(); renderJanelaMasmorras(); }, 1000);
    render();
   
    // religa o que estava ligado da última vez
    if (ligados.baus) api.iniciarBaus();
    if (ligados.chave) api.iniciarChave();
    if (ligados.venda) api.iniciarVenda();
    if (ligados.espolios) api.iniciarEspolios();
    if (ligados.contrato) api.iniciarContrato();
    if (ligados.masmorra) api.iniciarMasmorra();
    if (ligados.colecao) api.iniciarColecao();
    if (ligados.conquistas) api.iniciarConquistas();
  })();
})();
