/* Corujinha · assistente virtual da Coruja Criativa Tech
   Assistente automática com respostas prontas (não é IA generativa).
   Não coleta dados pessoais: nada do que a pessoa digita sai do navegador. */
(function () {
  var d = document, w = window;
  if (w.__corujinha) return; w.__corujinha = 1;
  if (/^\/(comercial|painel|producao|oi)\//.test(location.pathname)) return;

  var WA = 'https://wa.me/5581999455944?text=';
  function wa(msg) { return WA + encodeURIComponent('Olá, Chaiane! Vim pela Corujinha do site. ' + msg); }

  /* ---------- Base de respostas ---------- */
  var INICIO = ['comercial', 'rematricula', 'conteudo', 'produtos', 'pessoa'];
  var R = {
    inicio: {
      t: 'Oi! Eu sou a <b>Corujinha</b>, assistente da Coruja Criativa Tech. 🦉<br>Me conta: o que você está buscando hoje?',
      o: INICIO
    },
    comercial: {
      q: 'Quero organizar o comercial da minha escola',
      t: 'Boa! Se a sua escola tem alunos, o comercial <b>já funciona</b>. A estruturação comercial dá dono, prazo e registro ao que hoje depende de memória, em 5 pilares: venda, pós-venda, Customer Success, pedagógico e gestão.<br><br>Costuma levar uns <b>90 dias</b>, sem trocar a equipe nem o jeito de atender.',
      l: [['Como funciona', '/servicos/'], ['Ler o artigo', '/blog/como-estruturar-o-comercial-da-escola/'], ['Ver um case real', '/casos/estruturacao-comercial-e-cs/']],
      w: 'Quero conversar sobre organizar o comercial da minha instituição.',
      o: ['crm', 'tempo', 'pessoa']
    },
    rematricula: {
      q: 'Estamos perdendo alunos',
      t: 'Isso dói, mas tem caminho. A rematrícula começa no primeiro dia de aula: quem acompanha a família ao longo do ano percebe cedo quando algo não vai bem. E a retenção precisa ter dono, porque quando é de todo mundo, é de ninguém.',
      l: [['Rematrícula é a nova captação', '/blog/rematricula-e-a-nova-captacao/'], ['Por que famílias trocam de escola', '/blog/por-que-familias-trocam-de-escola/']],
      w: 'Estamos perdendo alunos e quero entender como melhorar a retenção.',
      o: ['comercial', 'pessoa']
    },
    conteudo: {
      q: 'Quero conteúdos para estudar',
      t: 'Tem bastante coisa aberta no site. Os artigos do blog são gratuitos, as perguntas frequentes respondem as dúvidas mais comuns, e o guia <b>Da mensagem à matrícula</b> é um ebook de R$ 27.',
      l: [['Blog', '/blog/'], ['Perguntas frequentes', '/perguntas/'], ['Ebook', '/ebook/'], ['Ferramentas', '/ferramentas/']],
      o: ['comercial', 'produtos']
    },
    produtos: {
      q: 'Raio-X Digital e Selo',
      t: 'O <b>Raio-X Digital</b> é um diagnóstico de como a sua escola atende e acompanha as famílias. O <b>Selo Escola que Resolve</b> certifica escolas que resolvem o problema da família, com critérios públicos.',
      l: [['Raio-X Digital', '/raio-x/'], ['Selo Escola que Resolve', '/selo/'], ['Loja', '/loja/']],
      o: ['comercial', 'pessoa']
    },
    crm: {
      q: 'Preciso de um CRM?',
      t: 'Não para começar. No primeiro mês, uma planilha bem cuidada resolve: registrar cada contato, o canal, a data e o motivo de cada perda. O CRM vale a pena quando o volume passa do que a equipe acompanha de memória ou quando mais de uma pessoa atende.',
      l: [['Perguntas frequentes', '/perguntas/']],
      o: ['comercial', 'pessoa']
    },
    tempo: {
      q: 'Quanto tempo leva?',
      t: 'Em geral, cerca de 90 dias, em três fases: estruturar, operar junto com a equipe e documentar. Os primeiros efeitos, como menos contatos perdidos e respostas mais rápidas, costumam aparecer no primeiro mês.',
      l: [['Ver um case real', '/casos/estruturacao-comercial-e-cs/']],
      o: ['comercial', 'pessoa']
    },
    preco: {
      q: 'Quanto custa?',
      t: 'A consultoria é sob proposta, porque depende do tamanho da instituição e do que ela já tem funcionando. O Raio-X Digital custa R$ 97 e o ebook R$ 27. Para uma proposta, o melhor é conversar com a Chaiane.',
      w: 'Quero saber o investimento da estruturação comercial.',
      o: ['comercial', 'produtos']
    },
    inclusao: {
      q: 'Famílias atípicas e inclusão',
      t: 'A responsável pedagógica da Coruja, Gilcleide Vicente Sales, é psicopedagoga e prepara equipes para acolher famílias de alunos com dificuldades de aprendizagem, do primeiro contato ao acompanhamento.',
      l: [['Famílias atípicas', '/familias-atipicas/']],
      w: 'Quero conversar sobre acolhimento de famílias atípicas.',
      o: ['comercial', 'pessoa']
    },
    ia: {
      q: 'IA no atendimento',
      t: 'Dá para usar IA no atendimento às famílias, com cuidado: ela ajuda a responder rápido, mas não substitui quem resolve. E as famílias precisam saber quando estão falando com uma máquina. Eu mesma sou uma assistente automática, com respostas prontas. 😉',
      l: [['Política de IA', '/politica-de-ia/'], ['Agente de IA no WhatsApp', '/blog/agente-de-ia-no-whatsapp-para-escolas/']],
      o: ['comercial', 'pessoa']
    },
    pessoa: {
      q: 'Falar com uma pessoa',
      t: 'Claro! A Chaiane responde pessoalmente pelo WhatsApp. Se preferir, também dá para escrever para <a href="mailto:chaianesv@corujacriativatech.com.br">chaianesv@corujacriativatech.com.br</a>.',
      w: 'Quero conversar sobre a minha instituição.',
      o: ['comercial', 'conteudo']
    },
    naosei: {
      t: 'Hmm, essa eu ainda não sei responder. 🦉 Posso te mostrar os assuntos que eu conheço, ou você fala direto com a Chaiane.',
      w: 'Tenho uma dúvida que a Corujinha não soube responder.',
      o: INICIO
    }
  };
  /* palavras-chave para o que a pessoa digitar */
  var K = [
    ['preco', /(pre[cç]o|valor|quanto custa|investimento|or[cç]amento|custa)/],
    ['crm', /\bcrm\b|planilha|sistema/],
    ['tempo', /(quanto tempo|prazo|demora|dura)/],
    ['rematricula', /(rematr[ií]cula|evas[aã]o|perd(er|endo)|cancel|reten[cç][aã]o|sa[ií]ram|transfer)/],
    ['inclusao', /(at[ií]pic|autis|inclus|neuro|tdah|defici|psicopedag)/],
    ['ia', /(\bia\b|intelig[eê]ncia artificial|chatgpt|rob[oô]|agente|automa)/],
    ['produtos', /(raio|selo|certifica|diagn[oó]stico)/],
    ['conteudo', /(ebook|e-book|livro|artigo|blog|conte[uú]do|material|guia)/],
    ['comercial', /(comercial|vend|matr[ií]cula|capta|funil|atendimento|secretaria|estrutur|consultoria|processo)/],
    ['pessoa', /(whats|falar|contato|telefone|e-?mail|humano|pessoa|chaiane|ligar)/]
  ];
  function achar(txt) {
    var t = txt.toLowerCase();
    for (var i = 0; i < K.length; i++) if (K[i][1].test(t)) return K[i][0];
    return 'naosei';
  }

  /* ---------- Estilo ---------- */
  var css = '' +
    'body.tem-corujinha .wa-float{display:none}' +
    '.cj-btn{position:fixed;right:16px;bottom:14px;z-index:8000;width:84px;height:84px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 16px rgba(4,22,26,.35))}' +
    '.cj-btn img{width:84px;height:84px;display:block}' +
    '.cj-btn:focus-visible{outline:3px solid #E8835F;outline-offset:4px;border-radius:50%}' +
    '.cj-tip{position:fixed;right:106px;bottom:42px;z-index:8000;max-width:220px;background:#FBF9F4;color:#12343B;border-radius:16px 16px 4px 16px;padding:10px 32px 10px 14px;font:600 14px/1.35 Inter,system-ui,sans-serif;box-shadow:0 10px 28px rgba(4,22,26,.25)}' +
    '.cj-tip button{position:absolute;top:4px;right:4px;width:26px;height:26px;border:0;background:none;color:#4D6468;font-size:18px;cursor:pointer;border-radius:50%}' +
    '.cj-panel{position:fixed;right:16px;bottom:108px;z-index:8001;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 140px);display:flex;flex-direction:column;background:#F4F1EA;color:#12343B;border-radius:22px;box-shadow:0 24px 60px rgba(4,22,26,.4);overflow:hidden;font:15px/1.5 Inter,system-ui,sans-serif}' +
    '.cj-panel[hidden]{display:none}' +
    '.cj-head{display:flex;align-items:center;gap:12px;padding:12px 14px;background:#0E2B31;color:#F4F1EA}' +
    '.cj-head img{width:46px;height:46px}' +
    '.cj-head b{display:block;font-family:Fraunces,Georgia,serif;font-size:18px;font-weight:600}' +
    '.cj-head small{display:block;color:#A9C2C5;font-size:12px}' +
    '.cj-x{margin-left:auto;width:40px;height:40px;border:0;border-radius:50%;background:rgba(244,241,234,.1);color:#F4F1EA;font-size:22px;cursor:pointer}' +
    '.cj-log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px}' +
    '.cj-m{max-width:88%;padding:10px 13px;border-radius:16px;word-wrap:break-word}' +
    '.cj-bot{background:#FBF9F4;border:1px solid #D9CFBF;border-bottom-left-radius:4px;align-self:flex-start}' +
    '.cj-eu{background:#1F4952;color:#F4F1EA;border-bottom-right-radius:4px;align-self:flex-end}' +
    '.cj-m a{color:#B24A27;font-weight:600}' +
    '.cj-links{display:flex;flex-direction:column;gap:6px;margin-top:8px}' +
    '.cj-links a{display:block;padding:8px 12px;border-radius:10px;background:#F4F1EA;border:1px solid #D9CFBF;text-decoration:none;color:#12343B}' +
    '.cj-links a:hover{border-color:#B24A27}' +
    '.cj-links a.cj-wa{background:#0E2B31;color:#F4F1EA;border-color:#0E2B31}' +
    '.cj-ops{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%}' +
    '.cj-ops button{min-height:40px;padding:8px 12px;border-radius:999px;border:2px solid #B24A27;background:transparent;color:#B24A27;font:600 13px/1.2 Inter,system-ui,sans-serif;cursor:pointer;text-align:left}' +
    '.cj-ops button:hover{background:#B24A27;color:#FBF9F4}' +
    '.cj-form{display:flex;gap:8px;padding:10px;border-top:1px solid #D9CFBF;background:#FBF9F4}' +
    '.cj-form input{flex:1;min-width:0;height:44px;border:1px solid #D9CFBF;border-radius:12px;padding:0 12px;font:15px Inter,system-ui,sans-serif;color:#12343B;background:#fff}' +
    '.cj-form button{height:44px;padding:0 14px;border:0;border-radius:12px;background:#B24A27;color:#FBF9F4;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}' +
    '.cj-note{padding:0 12px 8px;background:#FBF9F4;color:#4D6468;font-size:11px}' +
    '.cj-dots span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#4D6468;animation:cjd 1s infinite}' +
    '.cj-dots span:nth-child(2){animation-delay:.15s}.cj-dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes cjd{0%,100%{opacity:.25}50%{opacity:1}}' +
    '@media (max-width:520px){.cj-panel{right:8px;left:8px;width:auto;max-width:none;bottom:100px;height:calc(100vh - 120px)}.cj-btn,.cj-btn img{width:72px;height:72px}.cj-tip{right:92px;bottom:36px}}' +
    '@media (prefers-reduced-motion:reduce){.cj-dots span{animation:none}}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  /* ---------- Estrutura ---------- */
  var IMG = '/assets/corujinha.svg';
  var btn = d.createElement('button');
  btn.className = 'cj-btn'; btn.type = 'button';
  btn.setAttribute('aria-label', 'Abrir a Corujinha, assistente virtual da Coruja');
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'cj-panel');
  btn.setAttribute('data-track', 'corujinha_aberta');
  btn.innerHTML = '<img src="' + IMG + '" alt="" width="84" height="84">';

  var panel = d.createElement('div');
  panel.className = 'cj-panel'; panel.id = 'cj-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Corujinha, assistente virtual');
  panel.innerHTML =
    '<div class="cj-head"><img src="' + IMG + '" alt="" width="46" height="46"><div><b>Corujinha</b><small>Assistente automática da Coruja</small></div>' +
    '<button type="button" class="cj-x" aria-label="Fechar a Corujinha">×</button></div>' +
    '<div class="cj-log" role="log" aria-live="polite"></div>' +
    '<form class="cj-form"><label for="cj-in" class="sr-only" style="position:absolute;left:-9999px">Escreva sua dúvida</label>' +
    '<input id="cj-in" type="text" maxlength="200" autocomplete="off" placeholder="Escreva sua dúvida…"><button type="submit">Enviar</button></form>' +
    '<div class="cj-note">Respostas prontas, sem IA. Nada do que você escreve é guardado.</div>';

  var log, input, aberto = false, comecou = false;

  function add(html, quem) {
    var m = d.createElement('div');
    m.className = 'cj-m ' + (quem === 'eu' ? 'cj-eu' : 'cj-bot');
    m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function opcoes(ids) {
    var box = d.createElement('div'); box.className = 'cj-ops';
    ids.forEach(function (id) {
      var b = d.createElement('button'); b.type = 'button'; b.textContent = R[id].q;
      b.addEventListener('click', function () { box.remove(); add(esc(R[id].q), 'eu'); responder(id); });
      box.appendChild(b);
    });
    if (ids !== INICIO) {
      var v = d.createElement('button'); v.type = 'button'; v.textContent = '↺ Início';
      v.addEventListener('click', function () { box.remove(); responder('inicio'); });
      box.appendChild(v);
    }
    log.appendChild(box); log.scrollTop = log.scrollHeight;
  }
  function responder(id) {
    var r = R[id];
    var dots = add('<span class="cj-dots" aria-label="Corujinha digitando"><span></span><span></span><span></span></span>');
    setTimeout(function () {
      var h = r.t;
      if (r.l || r.w) {
        h += '<div class="cj-links">';
        (r.l || []).forEach(function (x) { h += '<a href="' + x[1] + '">' + x[0] + ' →</a>'; });
        if (r.w) h += '<a class="cj-wa" href="' + wa(r.w) + '" target="_blank" rel="noopener">Falar com a Chaiane no WhatsApp ↗</a>';
        h += '</div>';
      }
      dots.innerHTML = h;
      log.scrollTop = log.scrollHeight;
      if (r.o) opcoes(r.o);
    }, 650);
  }
  function abrir() {
    aberto = true; panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); tirarDica();
    if (!comecou) { comecou = true; responder('inicio'); }
    setTimeout(function () { input.focus(); }, 50);
  }
  function fechar() { aberto = false; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }

  var dica;
  function tirarDica() { if (dica) { dica.remove(); dica = null; } }
  function mostrarDica() {
    try { if (sessionStorage.getItem('cj-dica')) return; sessionStorage.setItem('cj-dica', '1'); } catch (e) {}
    if (aberto) return;
    dica = d.createElement('div'); dica.className = 'cj-tip';
    dica.innerHTML = 'Oi! Posso ajudar? 🦉<button type="button" aria-label="Fechar aviso">×</button>';
    dica.querySelector('button').addEventListener('click', tirarDica);
    dica.addEventListener('click', function (e) { if (e.target === dica) abrir(); });
    d.body.appendChild(dica);
    setTimeout(tirarDica, 9000);
  }

  function iniciar() {
    d.body.classList.add('tem-corujinha');
    d.body.appendChild(panel); d.body.appendChild(btn);
    log = panel.querySelector('.cj-log'); input = panel.querySelector('#cj-in');
    btn.addEventListener('click', function () { aberto ? fechar() : abrir(); });
    panel.querySelector('.cj-x').addEventListener('click', fechar);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && aberto) fechar(); });
    panel.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim(); if (!v) return;
      input.value = '';
      var abertas = log.querySelectorAll('.cj-ops'); abertas.forEach(function (b) { b.remove(); });
      add(esc(v), 'eu'); responder(achar(v));
    });
    setTimeout(mostrarDica, 7000);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
