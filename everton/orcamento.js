/* Orçamento: ambientes, simulação e frase do pedido, enviados ao Everton */
(()=>{const $=id=>document.getElementById(id);if(!$('ask'))return;
let sel=EV.ler('amb',[]);const proj=EV.ler('projeto',''),foto=EV.ler('foto',false);
$('amb').innerHTML=EV.AMB.map(n=>`<button type="button" class="am-b" data-n="${n}" aria-pressed="${sel.includes(n)}">${n}</button>`).join('');
const lista=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a[a.length-1]:a[0]||'';
const picked=()=>lista(EV.AMB.filter(n=>sel.includes(n)).map(n=>n.toLowerCase()));
const text=()=>{const d=$('det').value.trim(),b=$('bairro').value.trim();return `Oi, Everton! Quero ${picked()?'reformar '+picked():'fazer uma reforma'} em ${$('tipo').value}${b?', bairro '+b:''}, com início ${$('prazo').value}.`+(proj?` Simulei no site: ${proj.toLowerCase()}`+(foto?' Vou mandar a foto do ambiente.':''):'')+(d?' '+d:'')};
const up=()=>{$('rooms').textContent=picked()?'Quero reformar '+picked():'Quero fazer uma reforma';$('pj').innerHTML=proj?'Projeto simulado: '+proj+(foto?' Anexe a foto do ambiente na conversa.':'')+' <a href="simulador.html">mudar</a>':'Quer ver antes? <a href="simulador.html">Simule o seu ambiente</a>.';$('st').textContent=''};
$('amb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.n,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);sel=on?[...sel,n]:sel.filter(x=>x!==n);EV.gravar('amb',sel);up()});
$('ask').addEventListener('input',up);$('ask').addEventListener('submit',e=>e.preventDefault());
const s=$('send');s.removeAttribute('target');s.href='#';s.textContent=EV.temWhats?'Enviar pelo WhatsApp':'Copiar pedido e abrir o Instagram';
s.addEventListener('click',e=>{e.preventDefault();EV.envia(text(),$('st'))});
up()})();
