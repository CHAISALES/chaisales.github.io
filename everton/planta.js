/* Início: a planta interativa. Os ambientes tocados vão para o pedido de orçamento. */
(()=>{const $=id=>document.getElementById(id);if(!$('plan'))return;
let t='';for(const [x,y,r] of [[920,110,52],[935,235,38],[915,475,56]]){t+=`<circle cx="${x}" cy="${y}" r="${r}"/>`;for(let i=0;i<14;i++){const a=i*Math.PI/7,k=r*(i%2?.9:.65);t+=`<path d="M${x} ${y}L${(x+Math.cos(a)*k).toFixed(1)} ${(y+Math.sin(a)*k).toFixed(1)}"/>`}}
$('trees').innerHTML=t;
const R=[['Sala',20,20,440,320],['Cozinha',460,20,260,320],['Quarto',20,340,380,280],['Banheiro',400,340,320,280],['Área externa',720,20,270,600]];
let sel=EV.ler('amb',[]);
$('plan').insertAdjacentHTML('afterbegin',R.map(([n,x,y,w,h])=>`<button type="button" data-n="${n}" aria-pressed="${sel.includes(n)}" style="left:${x/10}%;top:${y/6.4}%;width:${w/10}%;height:${h/6.4}%">${n}</button>`).join(''));
const conta=()=>{const c=sel.length;$('n').innerHTML=c?`${c} ${c>1?'ambientes selecionados':'ambiente selecionado'} · <a href="orcamento.html">pedir orçamento</a>`:''};
$('plan').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.n,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);sel=on?[...sel,n]:sel.filter(x=>x!==n);EV.gravar('amb',sel);conta()});
conta()})();
