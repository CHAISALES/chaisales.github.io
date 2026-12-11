/* Charles · assistente virtual do estúdio Ayanne Marília Piercing · feito pela Coruja Criativa Tech
   Assistente automático com respostas prontas (não é IA generativa).
   Não coleta dados pessoais: nada do que a pessoa digita sai do navegador. */
(function () {
  var d = document, w = window;
  if (w.__corujinha) return; w.__corujinha = 1;

  var IG = 'https://ig.me/m/aybodypiercer';
  function wa(msg) { return 'Oi, Ayanne! Vim pelo Charles do site. ' + msg; }

  /* ---------- Base de respostas ---------- */
  var INICIO = ['provar', 'primeiro', 'cicatriza', 'seguro', 'marcar', 'pessoa'];
  var R = {
    inicio: {
      t: 'Oi! Eu sou o <b>Charles</b>, assistente virtual do estúdio da Ayanne Marília. 🦉<br>Posso te ajudar a escolher seu piercing, entender a cicatrização ou marcar um horário. Por onde começamos?',
      o: INICIO
    },
    provar: {
      q: 'Quero provar um piercing',
      t: 'Boa! No <b>provador</b> você toca nos pontos da orelha, escolhe a cor da joia e vê a previsão de cicatrização. Se quiser, use a sua própria foto: ela fica só no seu aparelho.<br><br>Quando gostar do resultado, o botão manda o projeto pronto para a Ayanne, no WhatsApp ou no Direct do Instagram, como você preferir.',
      l: [['Abrir o provador', 'provador.html']],
      o: ['cicatriza', 'joias', 'marcar']
    },
    primeiro: {
      q: 'É meu primeiro piercing',
      t: 'Que legal! Ter medo é normal, e aqui ninguém tem pressa: a Ayanne conversa antes, explica cada passo e vai no seu ritmo.<br><br>Muita gente começa pelo <b>lóbulo</b>, que costuma cicatrizar mais rápido. No provador tem o estilo "Primeiro furo" para você ver como fica.',
      l: [['Ver o estilo Primeiro furo', 'provador.html']],
      w: 'É meu primeiro piercing e queria tirar umas dúvidas.',
      o: ['dor', 'cicatriza', 'marcar']
    },
    dor: {
      q: 'Dói?',
      t: 'A sensação muda de pessoa para pessoa e de região para região, mas a perfuração costuma ser bem rápida. O mais importante é você estar tranquila: a Ayanne explica tudo antes e só fura quando você estiver pronta.',
      w: 'Tenho medo de doer e queria conversar antes.',
      o: ['primeiro', 'marcar']
    },
    cicatriza: {
      q: 'Quanto tempo leva para cicatrizar?',
      t: 'São médias gerais, e cada corpo tem seu tempo:<br>• <b>Lóbulo:</b> cerca de 6 a 8 semanas.<br>• <b>Cartilagem</b> (hélix, flat, rook, daith, tragus, conch): de 6 a 12 meses.<br><br>A Ayanne acompanha você durante a cicatrização. No provador aparece a previsão para os pontos que você escolher.',
      l: [['Ver previsão no provador', 'provador.html']],
      o: ['cuidados', 'marcar']
    },
    cuidados: {
      q: 'Cuidados depois de furar',
      t: 'O básico: lave as mãos antes de tocar, limpe com soro fisiológico 0,9% <b>1 a 2 vezes ao dia</b> (ou como a Ayanne orientar) e seque sem esfregar. Evite girar a joia, dormir sobre o lado furado, mar e piscina no início, e álcool ou pomadas por conta própria.<br><br><b>É normal nos primeiros dias:</b> inchaço, vermelhidão leve, sensibilidade e secreção clara que forma casquinha.<br><br><b>Procure atendimento médico</b> se tiver febre, pus, dor forte ou vermelhidão que se espalha, e avise a Ayanne. Não retire a joia sem orientação.',
      l: [['Ver todos os cuidados', 'cuidados.html#cuidados']],
      w: 'Furei aí e estou com uma dúvida sobre a cicatrização.',
      o: ['cicatriza', 'kit', 'pessoa']
    },
    joias: {
      q: 'Quais joias vocês têm?',
      t: 'A Ayanne tem duas coleções: <b>titânio</b>, leve, hipoalergênico e com opção de cores por anodização, e <b>ouro 18k</b>, com garantia vitalícia. Tem de luas, serpentes e estrelas a cravejados, argolas e peças pra umbigo. Na <b>Loja</b> do site você vê o valor de cada joia, monta a sua sacola e envia a reserva. O valor é só da joia: a perfuração a Ayanne orça à parte, e a reserva vale depois do pagamento combinado com ela. No furo novo, o topo vai numa haste reta; argolas e pingentes ficam para a orelha cicatrizada. Os modelos disponíveis no dia a Ayanne confirma direto com você.',
      l: [['Ir para a loja', 'joias.html'], ['Provar as joias', 'provador.html']],
      w: 'Queria saber quais joias você tem disponíveis.',
      o: ['marcar', 'provar']
    },
    marcar: {
      q: 'Valores e horários',
      t: 'Valores e horários a Ayanne passa direto no WhatsApp ou no Direct do Instagram, porque dependem do furo e da joia que você escolher. O atendimento é com <b>hora marcada</b>, e o horário fica garantido com um <b>sinal pelo Pix</b>, descontado no valor do dia.',
      l: [['Ver os serviços', 'cuidados.html#servicos']],
      w: 'Quero saber valores e horários.',
      o: ['endereco', 'provar']
    },
    endereco: {
      q: 'Onde fica o estúdio?',
      t: 'Em São Lourenço da Mata (PE): <b>R. Dr. Renato Cunha, 104, Capibaribe</b>. Combine o horário antes de ir.',
      l: [['Abrir no mapa', 'https://www.google.com/maps/search/?api=1&query=Ayanne%20Mar%C3%ADlia%20Piercing&query_place_id=ChIJV-h4s6AbqwcRHbozUS9Ddac']],
      w: 'Quero marcar um horário.',
      o: ['marcar', 'pessoa']
    },
    menor: {
      q: 'Sou menor de idade',
      t: 'Menores de 18 anos só furam com o <b>responsável legal presente</b> e com documento. Idade mínima e quais furos podem ser feitos, a Ayanne explica antes. Peça para o seu responsável chamar a Ayanne no WhatsApp ou no WhatsApp ou no Direct.',
      w: 'Sou responsável por uma pessoa menor de idade e queria saber como funciona.',
      o: ['primeiro', 'pessoa']
    },
    outros: {
      q: 'Outros furos (nariz, septo, umbigo)',
      t: 'O provador do site mostra a <b>orelha</b>. Para nariz, septo, umbigo e outros, a Ayanne avalia a sua anatomia pessoalmente e indica a joia certa para o furo novo.',
      w: 'Quero saber sobre piercing em outro lugar além da orelha.',
      o: ['primeiro', 'marcar']
    },
    duracao: {
      q: 'Quanto tempo leva o atendimento?',
      t: 'Depende de quantos furos e de quanto tempo você precisar para ficar tranquila: aqui ninguém tem pressa. Tem a conversa antes, a escolha da joia e a perfuração. A Ayanne te diz uma estimativa no WhatsApp ou no Direct.',
      w: 'Quanto tempo dura o atendimento?',
      o: ['dor', 'marcar']
    },
    acompanhante: {
      q: 'Posso ir acompanhada?',
      t: 'Ir com alguém de confiança ajuda a ficar tranquila. Se quem vai furar for <b>menor de idade</b>, o responsável legal precisa estar presente. Quantas pessoas podem entrar, a Ayanne confirma no WhatsApp ou no Direct.',
      w: 'Queria saber se posso ir acompanhada.',
      o: ['menor', 'primeiro']
    },
    horario: {
      q: 'Horário de atendimento',
      t: 'O atendimento é com <b>hora marcada</b>. Os horários livres a Ayanne confirma no WhatsApp ou no Direct do Instagram.',
      w: 'Quero saber os horários disponíveis.',
      o: ['marcar', 'endereco']
    },
    frete: {
      q: 'Vocês enviam para outra cidade?',
      t: 'Sim! Dá pra comprar a joia de <b>qualquer lugar do Brasil</b>. Na <b>Loja</b>, monte a sacola, escolha <b>Em casa, para todo o Brasil</b> e coloque o CEP. O <b>frete é por sua conta</b>: a Ayanne te passa o valor do envio pelo WhatsApp e você paga joia + frete direto com ela. Pelo envio, a joia é para <b>troca em furo já cicatrizado</b>; furo novo é feito no estúdio.',
      l: [['Ir para a loja', 'joias.html']],
      w: 'Moro em outra cidade e queria comprar uma joia com envio.',
      o: ['joias', 'pagamento']
    },
    pagamento: {
      q: 'Formas de pagamento',
      t: 'Nas joias, dá pra parcelar no <b>cartão de crédito em até 6x sem juros</b> ou ter <b>5% de desconto no Pix</b> à vista. O horário é garantido com um sinal pelo Pix, descontado no valor do dia.',
      w: 'Quero saber as formas de pagamento.',
      o: ['marcar', 'pessoa']
    },
    tatuagem: {
      q: 'Vocês fazem tatuagem?',
      t: 'Aqui o foco é <b>body piercing</b>. Para outros serviços, pergunte à Ayanne no WhatsApp ou no WhatsApp ou no Direct.',
      w: 'Queria saber se você faz outros serviços além de piercing.',
      o: ['primeiro', 'pessoa']
    },
    quem: {
      q: 'Quem é a Ayanne?',
      t: 'A Ayanne Marília é <b>body piercer e técnica de enfermagem</b>, com mais de 5 anos de experiência e mais de 3.200 perfurações. Por isso o atendimento tem conversa antes, cuidado com a higiene e acompanhamento até a cicatrização.',
      l: [['Conhecer a Ayanne', 'index.html#ayanne']],
      o: ['seguro', 'primeiro']
    },
    formacao: {
      q: 'Quero aprender (formação)',
      t: 'A Ayanne também <b>forma profissionais</b> que querem aprender o método dela de body piercing. Conteúdo, turmas, datas e valores ela passa no WhatsApp ou no Direct.',
      l: [['Ver a formação', 'formacao.html']],
      w: 'Tenho interesse na formação para profissionais. Pode me passar os detalhes?',
      o: ['quem', 'pessoa']
    },
    retorno: {
      q: 'Retorno e troca de joia',
      t: 'Depois de furar, você pode marcar um <b>retorno de acompanhamento</b>: a Ayanne vê a cicatrização, troca a haste quando o inchaço baixar e ajuda a planejar os próximos furos.<br><br>Já cicatrizou? Dá para <b>trocar a joia</b> por outra do seu jeito.',
      l: [['Ver os serviços', 'cuidados.html#servicos'], ['Provar cores no provador', 'provador.html']],
      w: 'Quero marcar um retorno ou trocar minha joia.',
      o: ['cuidados', 'marcar']
    },
    kit: {
      q: 'Kit e guia de cuidados',
      t: 'Você sai do estúdio com o <b>kit de limpeza</b> e o guia de cuidados. O guia também está aqui no site, e dá para imprimir ou salvar em PDF.',
      l: [['Abrir o guia de cuidados', 'cuidados.html#cuidados']],
      o: ['cicatriza', 'retorno']
    },
    seguro: {
      q: 'Como saber se é seguro?',
      t: 'Boa pergunta! Um estúdio sério esteriliza tudo em <b>autoclave</b>, usa <b>agulha nova e descartável</b>, não usa pistola e coloca joia de <b>titânio de grau implante ou ouro maciço</b> no furo novo.<br><br>Pode perguntar tudo isso à Ayanne antes de marcar.',
      l: [['Ver o checklist de segurança', 'cuidados.html#seguranca']],
      w: 'Queria saber sobre a biossegurança e as joias do estúdio.',
      o: ['joias', 'marcar']
    },
    pessoa: {
      q: 'Falar com a Ayanne',
      t: 'Claro! A Ayanne responde pessoalmente no <b>WhatsApp (81) 98738-7012</b> ou no Direct do Instagram <b>@aybodypiercer</b>. Ao tocar no botão, você escolhe por onde e a mensagem já vai pronta.',
      w: 'Queria conversar sobre piercing.',
      o: ['provar', 'cicatriza']
    },
    naosei: {
      t: 'Hmm, essa eu ainda não sei responder. 🦉 Posso te mostrar os assuntos que eu conheço, ou você fala direto com a Ayanne.',
      w: 'Tenho uma dúvida que o Charles não soube responder.',
      o: INICIO
    }
  };
  /* palavras-chave para o que a pessoa digitar */
  var K = [
    ['cuidados', /(pus|febre|inflam|infecc|incha|vermelh|sangr|limp|soro|cuidad|pomada)/],
    ['dor', /(d[oó]i|dor\b|medo|nervos|ansios|p[aâ]nico|desmai)/],
    ['seguro', /(segur|esteril|autoclave|higien|agulha|pistola|biossegur|alergi|f136)/],
    ['frete', /(frete|entreg|correio|\bcep\b|envi(a|o|am|ar) (pra|para)|outra cidade|outro estado|todo o brasil|mora longe|moro longe|sedex)/],
    ['pagamento', /(cart[aã]o|parcel|cr[eé]dito|d[eé]bito|dinheiro|forma de pag|pagamento|pagar)/],
    ['tatuagem', /(tatua|tattoo|micropig|sobrancelha fio)/],
    ['formacao', /(curso|forma[cç][aã]o|aprender|ensina|aula|turma|mentoria|virar piercer|ser piercer|profissionali)/],
    ['quem', /(quem [eé]|enfermag|experi[eê]ncia|forma[cç][aã]o dela|qualifica)/],
    ['horario', /(hor[aá]rio de funcionamento|hor[aá]rio de atendimento|que horas|abre|fecha|dias? da semana|s[aá]bado|domingo)/],
    ['retorno', /(retorno|trocar|troca|downsize|haste|cicatrizou|nova joia|acompanhamento)/],
    ['kit', /(kit|guia|imprimir|pdf|soro)/],
    ['acompanhante', /(acompanh|ir comigo|levar (minha|meu|uma|um|algu)|junto comigo|amiga comigo)/],
    ['menor', /(idade m[ií]nima|menor|anos de idade|\b1[0-7] anos|respons[aá]vel|adolescente)/],
    ['duracao', /(tempo (leva|dura|demora) o atendimento|demora o atendimento|dura o atendimento|quanto tempo (fico|vou ficar)|leva quanto tempo pra furar)/],
    ['cicatriza', /(cicatriz|demora|quanto tempo|sarar|curar)/],
    ['marcar', /(pix|sinal|reserv|pre[cç]o|valor|quanto custa|custa|hor[aá]rio|agend|marcar|vaga|hoje|amanh)/],
    ['endereco', /(onde fica|onde [eé]|endere[cç]o|localiza|como chegar|chegar a[ií]|mapa)/],
    ['joias', /(tit[aâ]nio|joia|j[oó]ia|ouro|dourad|prata|prateado|ros[eé]|argola|bolinha|pedra|material|lua|serpente|cobra|estrela|m[ií]stic|modelo|cat[aá]logo|18k|18 k|cole[cç][aã]o)/],
    ['primeiro', /(primeir|nunca furei|iniciante)/],
    ['outros', /(nariz|septo|umbigo|sobrancelha|l[aá]bio|l[ií]ngua|nostril|smile|labret de boca)/],
    ['provar', /(provar|provador|foto|simular|ver como fica|como fica|l[oó]bulo|h[eé]lix|tragus|conch|daith|rook|flat|orelha)/],
    ['pessoa', /(respond|insta|direct|\bdm\b|whats|falar|contato|telefone|ayanne|humano|pessoa|ligar)/]
  ];
  function achar(txt) {
    var t = txt.toLowerCase();
    for (var i = 0; i < K.length; i++) if (K[i][1].test(t)) return K[i][0];
    return 'naosei';
  }

  /* ---------- Estilo ---------- */
  var css = '' +
    'body.tem-corujinha .wa-float{display:none}' +
    '.cj-btn{position:fixed;right:calc(14px + env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom));z-index:8000;width:72px;height:72px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 16px rgba(4,22,26,.35))}' +
    '.cj-btn img{width:72px;height:72px;display:block}' +
    '.cj-btn:focus-visible{outline:3px solid #E8835F;outline-offset:4px;border-radius:50%}' +
    '.cj-tip{position:fixed;right:106px;bottom:42px;z-index:8000;max-width:220px;background:#ffffff;color:var(--cj-ink,#1f1909);border-radius:16px 16px 4px 16px;padding:10px 32px 10px 14px;font:600 14px/1.35 Figtree,system-ui,sans-serif;box-shadow:0 10px 28px rgba(4,22,26,.25)}' +
    '.cj-tip button{position:absolute;top:4px;right:4px;width:26px;height:26px;border:0;background:none;color:var(--cj-mut,#6b5a35);font-size:18px;cursor:pointer;border-radius:50%}' +
    '.cj-panel{position:fixed;right:16px;bottom:calc(98px + env(safe-area-inset-bottom));z-index:8001;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 140px);max-height:calc(100dvh - 140px);display:flex;flex-direction:column;background:var(--cj-bg,#fffdf8);color:var(--cj-ink,#1f1909);border-radius:22px;box-shadow:0 24px 60px rgba(4,22,26,.4);overflow:hidden;font:15px/1.5 Figtree,system-ui,sans-serif}' +
    '.cj-panel[hidden]{display:none}' +
    '.cj-head{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--cj-ink,#1f1909);color:var(--cj-bg,#fffdf8)}' +
    '.cj-head img{width:46px;height:46px}' +
    '.cj-head b{display:block;font-family:Marcellus,Georgia,serif;font-size:18px;font-weight:600}' +
    '.cj-head small{display:block;color:var(--cj-line,#e6d6ae);font-size:13px}' +
    '.cj-x{margin-left:auto;width:40px;height:40px;border:0;border-radius:50%;background:rgba(244,241,234,.1);color:var(--cj-bg,#fffdf8);font-size:22px;cursor:pointer}' +
    '.cj-log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px}' +
    '.cj-m{max-width:88%;padding:10px 13px;border-radius:16px;word-wrap:break-word}' +
    '.cj-bot{background:#ffffff;border:1px solid var(--cj-line,#e6d6ae);border-bottom-left-radius:4px;align-self:flex-start}' +
    '.cj-eu{background:var(--cj-ink,#1f1909);color:var(--cj-bg,#fffdf8);border-bottom-right-radius:4px;align-self:flex-end}' +
    '.cj-m a{color:var(--cj-acc,#7d5a10);font-weight:600}' +
    '.cj-links{display:flex;flex-direction:column;gap:6px;margin-top:8px}' +
    '.cj-links a{display:block;padding:8px 12px;border-radius:10px;background:var(--cj-bg,#fffdf8);border:1px solid var(--cj-line,#e6d6ae);text-decoration:none;color:var(--cj-ink,#1f1909)}' +
    '.cj-links a:hover{border-color:var(--cj-acc,#7d5a10)}' +
    '.cj-links a.cj-wa{background:var(--cj-ink,#1f1909);color:var(--cj-bg,#fffdf8);border-color:var(--cj-ink,#1f1909)}' +
    '.cj-ops{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%}' +
    '.cj-ops button{min-height:40px;padding:8px 12px;border-radius:999px;border:2px solid var(--cj-acc,#7d5a10);background:transparent;color:var(--cj-acc,#7d5a10);font:600 13px/1.2 Figtree,system-ui,sans-serif;cursor:pointer;text-align:left}' +
    '.cj-ops button:hover{background:var(--cj-acc,#7d5a10);color:#ffffff}' +
    '.cj-form{display:flex;gap:8px;padding:10px;border-top:1px solid var(--cj-line,#e6d6ae);background:#ffffff}' +
    '.cj-form input{flex:1;min-width:0;height:44px;border:1px solid var(--cj-line,#e6d6ae);border-radius:12px;padding:0 12px;font:16px Figtree,system-ui,sans-serif;color:var(--cj-ink,#1f1909);background:#fff}' +
    '.cj-form button{height:44px;padding:0 14px;border:0;border-radius:12px;background:var(--cj-acc,#7d5a10);color:#ffffff;font:700 14px Figtree,system-ui,sans-serif;cursor:pointer}' +
    '.cj-note{padding:0 12px 8px;background:#ffffff;color:var(--cj-mut,#6b5a35);font-size:13px}' +
    '.cj-dots span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:var(--cj-mut,#6b5a35);animation:cjd 1s infinite}' +
    '.cj-dots span:nth-child(2){animation-delay:.15s}.cj-dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes cjd{0%,100%{opacity:.25}50%{opacity:1}}' +
    '@media (max-width:520px){.cj-panel{right:8px;left:8px;width:auto;max-width:none;bottom:calc(84px + env(safe-area-inset-bottom));height:calc(100vh - 160px);height:calc(100dvh - 160px)}.cj-btn,.cj-btn img{width:62px;height:62px}.cj-tip{right:92px;bottom:36px}}' +
    '@media (prefers-reduced-motion:reduce){.cj-dots span{animation:none}}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  /* ---------- Estrutura ---------- */
  var IMG = 'charles.svg';
  var btn = d.createElement('button');
  btn.className = 'cj-btn'; btn.type = 'button';
  btn.setAttribute('aria-label', 'Abrir o Charles, assistente virtual do estúdio');
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'cj-panel');
  
  btn.innerHTML = '<img src="' + IMG + '" alt="" width="72" height="72">';

  var panel = d.createElement('div');
  panel.className = 'cj-panel'; panel.id = 'cj-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Charles, assistente virtual');
  panel.innerHTML =
    '<div class="cj-head"><img src="' + IMG + '" alt="" width="46" height="46"><div><b>Charles</b><small>Assistente virtual do estúdio</small></div>' +
    '<button type="button" class="cj-x" aria-label="Fechar o Charles">×</button></div>' +
    '<div class="cj-log" role="log" aria-live="polite"></div>' +
    '<form class="cj-form"><label for="cj-in" class="sr-only" style="position:absolute;left:-9999px">Escreva sua dúvida</label>' +
    '<input id="cj-in" type="text" maxlength="200" autocomplete="off" placeholder="Escreva sua dúvida…"><button type="submit">Enviar</button></form>' +
    '<div class="cj-note">Respostas prontas, sem IA. Nada do que você escreve é guardado. Assistente criado pela <a href="https://corujacriativatech.com.br/?utm_source=ayanne&utm_medium=charles&utm_campaign=case" target="_blank" rel="noopener" style="color:inherit">Coruja Criativa Tech</a>.</div>';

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
    var dots = add('<span class="cj-dots" role="img" aria-label="Charles digitando"><span></span><span></span><span></span></span>');
    setTimeout(function () {
      var h = r.t;
      if (r.l || r.w) {
        h += '<div class="cj-links">';
        (r.l || []).forEach(function (x) { h += '<a href="' + x[1] + '">' + x[0] + ' →</a>'; });
        if (r.w) h += '<a class="cj-wa" href="' + IG + '" data-msg="' + esc(wa(r.w)) + '" target="_blank" rel="noopener">Falar com a Ayanne ↗</a>';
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
    setTimeout(function () { (w.matchMedia && w.matchMedia('(pointer:fine)').matches ? input : panel.querySelector('.cj-x')).focus(); }, 50);
  }
  function fechar() { aberto = false; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }

  var dica;
  function tirarDica() { if (dica) { dica.remove(); dica = null; } }
  function mostrarDica() {
    try { if (sessionStorage.getItem('cj-dica')) return; sessionStorage.setItem('cj-dica', '1'); } catch (e) {}
    if (aberto) return;
    var alvo = d.getElementById('provador'); if (alvo) { var rr = alvo.getBoundingClientRect(); if (rr.top < w.innerHeight && rr.bottom > 0) return; }
    dica = d.createElement('div'); dica.className = 'cj-tip'; dica.setAttribute('role', 'complementary'); dica.setAttribute('aria-label', 'Dica do Charles');
    dica.innerHTML = 'Oi! Quer ajuda para escolher seu piercing? 🦉<button type="button" aria-label="Fechar aviso">×</button>';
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
    log.addEventListener('click', function (e) { var a = e.target.closest('a[href^="#"]'); if (a && w.innerWidth <= 520) { aberto = false; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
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
  /* iPhone e Android: o teclado não cobre o campo de digitar */
  if (w.visualViewport) {
    var vv = w.visualViewport;
    var ajusta = function () {
      if (!aberto || w.innerWidth > 520) { panel.style.height = ''; panel.style.bottom = ''; return; }
      var teclado = w.innerHeight - vv.height - vv.offsetTop;
      if (teclado > 80) { panel.style.bottom = (teclado + 8) + 'px'; panel.style.height = Math.max(260, vv.height - 76) + 'px'; }
      else { panel.style.height = ''; panel.style.bottom = ''; }
    };
    vv.addEventListener('resize', ajusta); vv.addEventListener('scroll', ajusta);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
