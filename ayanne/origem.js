/* Origem da visita · Ayanne Marília Piercing · feito pela Coruja Criativa Tech
   Só funciona com o aceite de "Estatística" no aviso de cookies.
   Anota de onde a pessoa chegou (Instagram, Google, QR Code...) durante a visita
   e acrescenta essa linha às mensagens que ela mesma envia. */
(function () {
  if (window.ayOrigem) return;
  var K = 'ayanne-origem', ligado = false;
  var MAP = { instagram: 'Instagram', ig: 'Instagram', whatsapp: 'WhatsApp', wa: 'WhatsApp', google: 'Google', gmb: 'Perfil no Google', maps: 'Google Maps', qr: 'QR Code', qrcode: 'QR Code', tiktok: 'TikTok', facebook: 'Facebook', fb: 'Facebook', indicacao: 'Indicação' };
  var MEIO = { bio: 'link da bio', stories: 'stories', story: 'stories', post: 'post', reels: 'reels', status: 'status', catalogo: 'catálogo', perfil: 'perfil', cartao: 'cartão', balcao: 'balcão', anuncio: 'anúncio' };
  function nome() {
    var q = new URLSearchParams(location.search), s = (q.get('utm_source') || '').trim(), m = (q.get('utm_medium') || '').trim(), c = (q.get('utm_campaign') || '').trim();
    if (s) { var n = MAP[s.toLowerCase()] || s; var mm = MEIO[m.toLowerCase()] || m; if (m && n.toLowerCase().indexOf(mm.toLowerCase()) < 0) n += ', ' + mm; if (c) n += ' · ' + c; return n.slice(0, 80); }
    var r = document.referrer, h;
    if (!r) return '';
    try { h = new URL(r).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
    if (h === location.hostname.replace(/^www\./, '')) return '';
    if (/(^|\.)instagram\.com$/.test(h)) return 'Instagram';
    if (/(^|\.)google\.[a-z.]+$/.test(h)) return 'Google';
    if (/whatsapp|(^|\.)wa\.me$/.test(h)) return 'WhatsApp';
    if (/(^|\.)(facebook|fb)\.com$/.test(h)) return 'Facebook';
    if (/tiktok/.test(h)) return 'TikTok';
    if (/bing|duckduckgo|yahoo/.test(h)) return 'Busca (' + h + ')';
    return h.slice(0, 60);
  }
  var nesta = nome(), o = '';
  window.ayOrigemLiga = function () {
    ligado = true;
    try { o = sessionStorage.getItem(K) || ''; } catch (e) {}
    if (!o) { o = nesta || 'direto'; try { sessionStorage.setItem(K, o); } catch (e) {} }
  };
  window.ayOrigemDesliga = function () { ligado = false; o = ''; try { sessionStorage.removeItem(K); } catch (e) {} };
  window.ayOrigem = function () { return !ligado ? '' : (o === 'direto' ? 'acesso direto ao site' : o); };
  function marca(t) {
    if (!ligado || !t || t.indexOf('Cheguei pelo site') > -1) return t;
    return t + '\n\n(Cheguei pelo site · ' + window.ayOrigem() + ')';
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var contato = /^https:\/\/(wa\.me|ig\.me)\//.test(h);
    if (contato && ligado && window.goatcounter && window.goatcounter.count) {
      try { window.goatcounter.count({ path: (a.id === 'sac-env' ? 'reserva-enviada' : 'contato') + ' · ' + window.ayOrigem(), title: a.id === 'sac-env' ? 'Reserva enviada' : 'Contato', event: true }); } catch (x) {}
    }
    if (a.dataset && a.dataset.msg) a.dataset.msg = marca(a.dataset.msg);
    if (/^https:\/\/wa\.me\//.test(h) && ligado) {
      try { var u = new URL(h); u.searchParams.set('text', marca(u.searchParams.get('text') || 'Oi, Ayanne!')); a.setAttribute('href', u.toString()); } catch (x) {}
    }
  }, true);
})();
