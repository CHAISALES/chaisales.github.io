/* Lembrete da sacola: só com o WhatsApp e o "sim" da cliente.
   Sem endereço configurado (window.AY_LEMBRETE vazio), nada aparece e nada é enviado. */
(function () {
  var URL_ = window.AY_LEMBRETE || '';
  var box = document.getElementById('lem');
  if (!URL_ || !box) { if (box) box.hidden = true; return; }
  box.hidden = false;
  var K = 'ayanne-lembrete';
  var $ = function (id) { return document.getElementById(id); };
  var tel = $('lem-tel'), nome = $('lem-nome'), ok = $('lem-ok'), st = $('lem-st'), bt = $('lem-salva'), cx = $('lem-cancela'), form = $('lem-f');
  var ler = function () { try { return JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return null; } };
  var gravar = function (v) { try { v ? localStorage.setItem(K, JSON.stringify(v)) : localStorage.removeItem(K); } catch (e) {} };
  var itens = function () { try { return JSON.parse(localStorage.getItem('ayanne-sacola') || '[]'); } catch (e) { return []; } };
  var total = function () { var v = $('sac-v'); return v ? v.textContent.trim().slice(0, 40) : ''; };
  var digitos = function (s) { return (s || '').replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, ''); };
  var novoId = function () { var a = new Uint8Array(9); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; }); return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); };
  var manda = function (corpo) {
    try {
      return fetch(URL_, { method: 'POST', mode: 'cors', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r; });
    } catch (e) { return Promise.reject(e); }
  };
  var mostra = function () {
    var L = ler();
    form.hidden = !!L; cx.hidden = !L;
    st.textContent = L ? 'Lembrete combinado para ' + L.tel.replace(/^(\d{2})(\d+)(\d{4})$/, '($1) $2-$3') + '. Se a reserva não for enviada, a Ayanne te chama no WhatsApp.' : '';
  };
  var envia = function (acao) {
    var L = ler(); if (!L) return Promise.resolve();
    var c = { acao: acao, id: L.id };
    if (acao === 'lembrete') { c.nome = L.nome; c.tel = L.tel; c.itens = itens().slice(0, 30); c.total = total(); c.origem = window.ayOrigem ? window.ayOrigem() : ''; }
    return manda(c);
  };

  bt.addEventListener('click', function () {
    var t = digitos(tel.value), n = nome.value.trim().replace(/[^\p{L} '.-]/gu, '').slice(0, 40);
    if (!/^\d{2}9?\d{8}$/.test(t)) { st.textContent = 'Confira o WhatsApp com DDD, por exemplo (81) 98738-7012.'; tel.focus(); return; }
    if (!ok.checked) { st.textContent = 'Para receber o lembrete, marque que você aceita ser chamada no WhatsApp.'; ok.focus(); return; }
    if (!itens().length) { st.textContent = 'A sacola está vazia.'; return; }
    var L = { id: (ler() || {}).id || novoId(), tel: t, nome: n };
    gravar(L); bt.disabled = true; st.textContent = 'Salvando…';
    envia('lembrete').then(function () { mostra(); cx.focus(); },
      function () { gravar(null); st.textContent = 'Não deu para salvar o lembrete agora. Você pode tentar de novo ou enviar a reserva direto.'; })
      .then(function () { bt.disabled = false; });
  });
  cx.addEventListener('click', function () {
    envia('cancelar').catch(function () {});
    gravar(null); ok.checked = false; mostra(); st.textContent = 'Lembrete cancelado. Seu WhatsApp não fica guardado.'; tel.focus();
  });
  /* a reserva saiu: não precisa lembrar */
  window.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#sac-env') && ler()) { envia('enviada').catch(function () {}); gravar(null); mostra(); }
  });
  /* a sacola mudou: atualiza o lembrete (ou cancela, se ficou vazia) */
  var tm = null, lista = $('sac-l');
  if (lista && window.MutationObserver) new MutationObserver(function () {
    if (!ler()) return; clearTimeout(tm);
    tm = setTimeout(function () { if (itens().length) envia('lembrete').catch(function () {}); else { envia('cancelar').catch(function () {}); gravar(null); mostra(); } }, 1500);
  }).observe(lista, { childList: true });
  mostra();
})();
