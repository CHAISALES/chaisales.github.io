/* Origem da visita · Ayanne Marília Piercing · feito pela Coruja Criativa Tech
   Anota de onde a pessoa chegou (Instagram, Google, QR Code...) só durante a visita,
   sem cookies, e acrescenta essa linha às mensagens que ela mesma envia. */
(function () {
  if (window.ayOrigem) return;
  var K = 'ayanne-origem';
  var MAP = { instagram: 'Instagram', ig: 'Instagram', whatsapp: 'WhatsApp', wa: 'WhatsApp', google: 'Google', gmb: 'Perfil no Google', maps: 'Google Maps', qr: 'QR Code', qrcode: 'QR Code', tiktok: 'TikTok', facebook: 'Facebook', fb: 'Facebook', indicacao: 'Indicação' };
  var MEIO = { bio: 'link da bio', stories: 'stories', story: 'stories', post: 'post', reels: 'reels', status: 'status', catalogo: 'catálogo', perfil: 'perfil', cartao: 'cartão', balcao: 'balcão', anuncio: 'anúncio' };
  function nome() {
    var q = new URLSearchParams(location.search), s = (q.get('utm_source') || '').trim(), m = (q.get('utm_medium') || '').trim(), c = (q.get('utm_campaign') || '').trim();
    if (s) {
      var n = MAP[s.toLowerCase()] || s;
      if (m) n += ', ' + (MEIO[m.toLowerCase()] || m);
      if (c) n += ' · ' + c;
      return n.slice(0, 80);
    }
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
  var o = '';
  try { o = sessionStorage.getItem(K) || ''; } catch (e) {}
  if (!o) { o = nome() || 'direto'; try { sessionStorage.setItem(K, o); } catch (e) {} }
  window.ayOrigem = function () { return o === 'direto' ? 'acesso direto ao site' : o; };
  function marca(t) {
    if (!t || t.indexOf('Cheguei pelo site') > -1) return t;
    return t + '\n\n(Cheguei pelo site · ' + window.ayOrigem() + ')';
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.dataset && a.dataset.msg) a.dataset.msg = marca(a.dataset.msg);
    var h = a.getAttribute('href') || '';
    if (/^https:\/\/wa\.me\//.test(h)) {
      try { var u = new URL(h); u.searchParams.set('text', marca(u.searchParams.get('text') || 'Oi, Ayanne!')); a.setAttribute('href', u.toString()); } catch (x) {}
    }
  }, true);
})();
