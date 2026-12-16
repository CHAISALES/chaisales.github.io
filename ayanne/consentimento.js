/* Aviso de cookies e consentimento · Ayanne Marília Piercing · feito pela Coruja Criativa Tech
   Necessários: sempre ativos (sacola, acessibilidade).
   Estatística: só com aceite (origem da visita nas mensagens e contagem de visitas sem identificar ninguém). */
(function () {
  var K = 'ayanne-consentimento', d = document, w = window, VALIDADE = 1000 * 60 * 60 * 24 * 180;
  function ler() { try { var c = JSON.parse(localStorage.getItem(K) || 'null'); if (c && Date.now() - c.t < VALIDADE) return c; } catch (e) {} return null; }
  function salvar(est) { var c = { est: !!est, t: Date.now() }; try { localStorage.setItem(K, JSON.stringify(c)); } catch (e) {} return c; }
  var atual = ler();
  w.ayConsente = function (cat) { return cat === 'necessarios' ? true : !!(atual && atual.est); };
  function aplicar() {
    if (w.ayConsente('estatistica')) {
      if (w.ayOrigemLiga) w.ayOrigemLiga();
      if (w.AY_GC && !d.getElementById('gc-js')) {
        var s = d.createElement('script'); s.id = 'gc-js'; s.async = true; s.src = 'https://gc.zgo.at/count.js';
        s.setAttribute('data-goatcounter', 'https://' + w.AY_GC + '.goatcounter.com/count'); d.body.appendChild(s);
      }
    } else if (w.ayOrigemDesliga) w.ayOrigemDesliga();
  }
  function fecha(b) { if (b) { b.classList.add('ck-sai'); setTimeout(function () { b.remove(); }, 250); } }
  function escolhe(est) { atual = salvar(est); fecha(d.getElementById('ck')); aplicar(); }
  function monta(config) {
    var v = d.getElementById('ck'); if (v) v.remove();
    var b = d.createElement('section'); b.id = 'ck'; b.className = 'ck'; b.setAttribute('aria-label', 'Aviso de cookies');
    b.innerHTML = '<div class="ck-in"><p class="ck-t"><b>Sua privacidade importa aqui.</b> Usamos o armazenamento do navegador para a sacola e a acessibilidade funcionarem. Com o seu aceite, também contamos as visitas sem identificar você e anotamos por onde você chegou (por exemplo, Instagram). <a href="privacidade.html">Saiba mais</a></p>'
      + '<div class="ck-op" id="ck-op"' + (config ? '' : ' hidden') + '><label><input type="checkbox" checked disabled> Necessários <span>sempre ativos: sacola, acessibilidade</span></label><label><input type="checkbox" id="ck-est"' + (atual && atual.est ? ' checked' : '') + '> Estatística <span>contagem de visitas e origem da visita, sem identificar você</span></label></div>'
      + '<div class="ck-b"><button type="button" class="ck-ac" id="ck-ac">Aceitar todos</button><button type="button" class="ck-ne" id="ck-ne">Só os necessários</button>'
      + '<button type="button" class="ck-cf" id="ck-cf">' + (config ? 'Salvar escolha' : 'Configurar') + '</button></div></div>';
    d.body.appendChild(b);
    d.getElementById('ck-ac').onclick = function () { escolhe(true); };
    d.getElementById('ck-ne').onclick = function () { escolhe(false); };
    d.getElementById('ck-cf').onclick = function () {
      var op = d.getElementById('ck-op');
      if (op.hidden) { op.hidden = false; this.textContent = 'Salvar escolha'; d.getElementById('ck-est').focus(); }
      else escolhe(d.getElementById('ck-est').checked);
    };
  }
  w.ayCookies = function () { monta(true); var e = d.getElementById('ck-est'); if (e) e.focus(); };
  d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-cookies]'); if (a) { e.preventDefault(); w.ayCookies(); } });
  function inicio() { aplicar(); if (!atual) monta(false); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', inicio); else inicio();
})();
