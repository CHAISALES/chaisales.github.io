/* Everton Reformas · partes comuns: estado do pedido, menu, envio e assistente de dúvidas */
(()=>{
const $=id=>document.getElementById(id),C=window.EVERTON||{};
const AMB=['Sala','Cozinha','Quarto','Banheiro','Área externa'];
const ler=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('ev-'+k));return v==null?d:v}catch(e){return d}};
const gravar=(k,v)=>{try{localStorage.setItem('ev-'+k,JSON.stringify(v))}catch(e){}};
/* envia o texto: WhatsApp se houver número; senão copia e abre o Direct */
const envia=(txt,status)=>{if(C.whats){const u='https://wa.me/'+C.whats+'?text='+encodeURIComponent(txt);const w=window.open(u,'_blank');if(!w)location.href=u;return}
 const ig='https://ig.me/m/'+(C.instagram||'everton_reformas');const ok=()=>{status&&(status.textContent='Pedido copiado. É só colar na conversa do Instagram.');window.open(ig,'_blank')||(location.href=ig)};
 (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(ok,()=>{status&&(status.textContent='Copie e cole na conversa: '+txt);window.open(ig,'_blank')})};
window.EV={AMB,ler,gravar,envia,temWhats:!!C.whats};
/* menu do celular */
const mb=$('menu'),nl=$('nl');if(mb&&nl){mb.addEventListener('click',()=>{const a=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',a);nl.classList.toggle('on',a)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nl.classList.contains('on')){nl.classList.remove('on');mb.setAttribute('aria-expanded',false);mb.focus()}})}
/* links de ajuda com mensagem pronta (botão do painel de acessibilidade) */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-msg]');if(!a)return;e.preventDefault();envia(a.dataset.msg)});
/* assistente de dúvidas */
const P=[['Quanto o forro rebaixa o teto?','Para spots e sanca, o forro costuma descer cerca de 10 a 15 cm. Na visita, o Everton mede o pé-direito e mostra quanto dá para baixar sem deixar o ambiente apertado.'],
['Gesso ou drywall?','O forro de gesso usa placas fixadas no teto. O drywall usa chapas parafusadas numa estrutura metálica e serve para forros, paredes e painéis. Na visita ele indica o melhor para o seu caso.'],
['Preciso trocar a fiação para os spots?','Nem sempre. A visita verifica os fios e se o circuito aguenta a nova carga, seguindo a norma ABNT NBR 5410.'],
['Moro em apartamento. E o condomínio?','Pela norma ABNT NBR 16280, a reforma deve ser comunicada ao síndico antes de começar.'],
['Como funciona o orçamento?','Você manda o pedido pelo site, com a simulação se quiser. Depois vem a visita para medir e conferir a fiação, e a proposta por escrito com escopo, valor e prazo.']];
const b=$('aj-b'),p=$('aj'),q=$('aj-q'),r=$('aj-r');if(b&&p){
 q.innerHTML=P.map((x,i)=>`<button type="button" data-i="${i}">${x[0]}</button>`).join('');
 const abre=v=>{p.hidden=!v;b.setAttribute('aria-expanded',v);if(v)q.querySelector('button').focus();else b.focus()};
 b.addEventListener('click',()=>abre(p.hidden));$('aj-x').addEventListener('click',()=>abre(false));
 q.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;q.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===t));r.textContent=P[+t.dataset.i][1]});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden)abre(false)})}
})();
