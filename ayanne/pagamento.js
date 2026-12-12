/* Pagamento na sacola: Pix (QR Code e copia e cola com o valor) e cartão (link da Ayanne). */
(()=>{
const C=window.PAGAMENTO||{},temPix=!!(C.pix&&C.pix.chave&&C.pix.nome&&C.pix.cidade),temCartao=!!(C.cartao&&C.cartao.link);
const box=document.getElementById('sac-pg');if(!box||(!temPix&&!temCartao))return;
const $=i=>document.getElementById(i),R=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const D=C.descontoPix||0,P=(C.cartao&&C.cartao.parcelas)||6;
/* Pix copia e cola (padrão EMV do Banco Central) */
const lim=(s,n)=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9 .@+-]/g,'').toUpperCase().slice(0,n);
const f=(id,v)=>id+String(v.length).padStart(2,'0')+v;
const crc=s=>{let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021):(c<<1);c&=0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')};
const pix=(valor,txid)=>{const p=f('00','01')+f('26',f('00','br.gov.bcb.pix')+f('01',C.pix.chave.trim()))+f('52','0000')+f('53','986')+f('54',valor.toFixed(2))+f('58','BR')+f('59',lim(C.pix.nome,25))+f('60',lim(C.pix.cidade,15))+f('62',f('05',txid))+'6304';return p+crc(p)};
const qrSvg=txt=>{const q=qrcode(0,'M');q.addData(txt);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})};
box.hidden=false;
const op=[];if(temPix)op.push(['pix','Pix',D?'com '+Math.round(D*100)+'% de desconto':'na hora']);if(temCartao)op.push(['cartao','Cartão','em até '+P+'x sem juros']);op.push(['depois','Combinar com a Ayanne','pelo WhatsApp']);
box.innerHTML='<fieldset class="sac-f pg-f"><legend>Como você quer pagar?</legend>'+op.map((o,i)=>'<label><input type="radio" name="sac-pg" value="'+o[0]+'"'+(i===op.length-1?' checked':'')+'> <span><b>'+o[1]+'</b> <small>'+o[2]+'</small></span></label>').join('')+'</fieldset>'+
 '<div class="pg-d" id="pg-d" aria-live="polite"></div>';
const tot=()=>{try{const L=window.LOJA||(typeof LOJA!=='undefined'?LOJA:[]);return JSON.parse(localStorage.getItem('ayanne-sacola')||'[]').reduce((a,c)=>{const p=L.find(x=>x[0]===c);return a+(p?p[3]:0)},0)}catch(e){return 0}},envio=()=>(document.querySelector('[name=sac-rec]:checked')||{}).value==='envio';
const forma=()=>(document.querySelector('[name=sac-pg]:checked')||{}).value||'depois';
const pinta=()=>{const d=$('pg-d'),t=tot(),fr=envio()?' O frete a Ayanne cobra à parte, depois da cotação.':'';d.innerHTML='';
 const aviso='<p class="pg-n">Pague depois que a Ayanne confirmar no WhatsApp que as joias estão disponíveis. A sua sacola fica salva neste aparelho.'+fr+'</p>';
 if(!t){return}
 if(forma()==='pix'){const v=Math.round(t*(1-D)*100)/100,code=pix(v,'LOJA'+String(Date.now()).slice(-8));
  d.innerHTML='<p class="pg-v">Valor no Pix: <b>'+R(v)+'</b>'+(D?' <s>'+R(t)+'</s>':'')+'</p><div class="pg-qr" role="img" aria-label="QR Code do Pix de '+R(v)+'">'+qrSvg(code)+'</div>'+
   '<label class="pg-cc">Pix copia e cola<textarea id="pg-code" readonly rows="3">'+code+'</textarea></label><button type="button" class="btn2" id="pg-copia">Copiar código Pix</button>'+aviso;
  $('pg-copia').onclick=()=>{const ta=$('pg-code');(navigator.clipboard?navigator.clipboard.writeText(code):Promise.reject()).catch(()=>{ta.select();document.execCommand('copy')}).finally(()=>{$('pg-copia').textContent='Código copiado ✓'})}}
 else if(forma()==='cartao'){d.innerHTML='<p class="pg-v">Total no cartão: <b>'+R(t)+'</b> ou '+P+'x de '+R(t/P)+' sem juros</p><a class="btn" id="pg-link" href="'+C.cartao.link+'" target="_blank" rel="noopener">Pagar no cartão</a><p class="pg-n">No link, digite o valor <b>'+R(t)+'</b> e escolha as parcelas.</p>'+aviso}
 else d.innerHTML='<p class="pg-n">A Ayanne te passa o Pix ou o link do cartão pelo WhatsApp.</p>'};
window.__pgMsg=()=>{const t=tot();if(!t)return '';const f=forma();return f==='pix'?'\nPagamento: Pix, '+R(Math.round(t*(1-D)*100)/100)+' com desconto (mando o comprovante aqui)':f==='cartao'?'\nPagamento: cartão, '+R(t)+' (até '+P+'x sem juros)':'\nPagamento: quero combinar com você'};
window.__pg=pinta;window.__pgForma=forma;box.addEventListener('change',pinta);pinta();
})();
