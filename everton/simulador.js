/* Simulador de gesso e luz (original do site, adaptado para página própria) */
(()=>{const $=id=>document.getElementById(id);if(!$('stage'))return;
/* simulador */
const base=$('base'),out=$('out');let W=1400,H=1000,user=false,chosen='';
const opt={teto:.2,forro:'sanca',spots:4,luz:'quente',acesa:true};
const demo=()=>{const c=document.createElement('canvas');c.width=1400;c.height=1000;const g=c.getContext('2d');
const P=(pts,f)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=f;g.fill()};
P([[0,0],[1400,0],[1180,200],[220,200]],'#e4e0da');P([[0,0],[220,200],[220,740],[0,1000]],'#cdbfae');P([[1400,0],[1180,200],[1180,740],[1400,1000]],'#c6b7a5');
g.fillStyle='#d8ccbd';g.fillRect(220,200,960,540);P([[220,740],[1180,740],[1400,1000],[0,1000]],'#a7845f');
g.strokeStyle='#97754f';g.lineWidth=2;for(let i=1;i<9;i++){g.beginPath();g.moveTo(220+i*120,740);g.lineTo(-700+i*312,1000);g.stroke()}
const s=g.createLinearGradient(0,290,0,560);s.addColorStop(0,'#bfe0ef');s.addColorStop(1,'#eef6f7');g.fillStyle='#f4f1ec';g.fillRect(300,270,330,310);g.fillStyle=s;g.fillRect(314,284,302,282);g.fillStyle='#b9c7a6';g.beginPath();g.moveTo(314,566);g.quadraticCurveTo(420,470,616,520);g.lineTo(616,566);g.fill();g.fillStyle='#f4f1ec';g.fillRect(459,284,12,282);
g.fillStyle='#2f1d45';g.fillRect(760,330,150,190);g.fillStyle='#e9b9a0';g.fillRect(774,344,122,162);
g.fillStyle='#5a4a70';g.beginPath();g.roundRect(640,600,460,120,24);g.fill();g.fillStyle='#4a3a60';g.beginPath();g.roundRect(610,640,520,120,26);g.fill();g.fillStyle='#85ced1';g.beginPath();g.roundRect(680,612,110,70,12);g.fill();
g.fillStyle='#c4572e';g.beginPath();g.moveTo(255,820);g.lineTo(355,820);g.lineTo(340,900);g.lineTo(270,900);g.fill();g.fillStyle='#6f8a63';for(let i=0;i<7;i++){g.save();g.translate(305,820);g.rotate(-1.2+i*.4);g.beginPath();g.ellipse(0,-80,22,80,0,0,7);g.fill();g.restore()}
return c};
const setSrc=(img,w,h)=>{const k=Math.min(1,1400/w);W=Math.round(w*k);H=Math.round(h*k);for(const c of [base,out]){c.width=W;c.height=H}base.getContext('2d').drawImage(img,0,0,W,H);$('stage').style.aspectRatio=W+'/'+H;render()};
const shade=(g,y,h,a)=>{const s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,`rgba(20,10,30,${a})`);s.addColorStop(1,'rgba(20,10,30,0)');g.fillStyle=s;g.fillRect(0,y,W,h)};
function render(){const g=out.getContext('2d');g.globalCompositeOperation='source-over';g.drawImage(base,0,0);
const y0=opt.teto*H,f=opt.forro!=='nenhum',yc=f?y0+H*.04:y0,lip=opt.forro==='sanca'?H*.028:0;
if(f){const s=g.createLinearGradient(0,0,0,yc);s.addColorStop(0,'#d6d2cc');s.addColorStop(1,'#f3f1ed');g.fillStyle=s;g.fillRect(0,0,W,yc);
if(lip){g.fillStyle='#f7f5f1';g.fillRect(0,yc,W,lip);g.fillStyle='rgba(30,20,40,.18)';g.fillRect(0,yc+lip-2,W,2);shade(g,yc+lip,H*.02,.14)}
else{g.fillStyle='rgba(30,20,40,.5)';g.fillRect(0,yc,W,Math.max(2,H*.004));shade(g,yc+H*.004,H*.02,.16)}}
const C=opt.luz==='quente'?'255,184,110':'255,238,210',a=x=>`rgba(${C},${x})`,r=W*.011,ys=Math.max(r,yc*.58),xs=[...Array(opt.spots)].map((_,i)=>(i+.5)*W/opt.spots);
if(opt.acesa){g.globalCompositeOperation='multiply';g.fillStyle='#a8a2b1';g.fillRect(0,0,W,H);g.globalCompositeOperation='screen';
if(lip){const top=yc+lip,s=g.createLinearGradient(0,top,0,top+H*.32);s.addColorStop(0,a(.9));s.addColorStop(.22,a(.38));s.addColorStop(1,a(0));g.fillStyle=s;g.fillRect(0,top,W,H*.32);g.fillStyle=a(1);g.fillRect(0,top-1,W,3)}
for(const x of xs){const s=g.createLinearGradient(0,ys,0,ys+H*.5);s.addColorStop(0,a(.42));s.addColorStop(1,a(0));g.fillStyle=s;g.beginPath();g.moveTo(x-r,ys);g.lineTo(x+r,ys);g.lineTo(x+W*.075,ys+H*.5);g.lineTo(x-W*.075,ys+H*.5);g.fill();
g.save();g.translate(x,yc+lip+H*.13);g.scale(1,1.7);const q=g.createRadialGradient(0,0,0,0,0,W*.05);q.addColorStop(0,a(.5));q.addColorStop(1,a(0));g.fillStyle=q;g.beginPath();g.arc(0,0,W*.05,0,7);g.fill();g.restore()}}
g.globalCompositeOperation='source-over';
for(const x of xs){g.fillStyle='#b9b3aa';g.beginPath();g.ellipse(x,ys,r,r*.42,0,0,7);g.fill();g.fillStyle=opt.acesa?'#fffbea':'#e6e2da';g.beginPath();g.ellipse(x,ys,r*.66,r*.28,0,0,7);g.fill()}
$('proj').textContent=proj();$('spn').textContent=opt.spots}
const proj=()=>({sanca:'Forro rebaixado com sanca de LED',tabica:'Forro rebaixado com tabica',nenhum:'Sem forro novo'})[opt.forro]+(opt.spots?`, ${opt.spots} spots embutidos`:'')+` e luz ${opt.luz}.`;
const sync=()=>{$('teto').value=Math.round(opt.teto*100);$('spots').value=opt.spots;document.querySelector(`[name=forro][value=${opt.forro}]`).checked=true;document.querySelector(`[name=luz][value=${opt.luz}]`).checked=true;$('acesa').checked=opt.acesa};
let gt;$('ctl').addEventListener('input',e=>{opt.teto=$('teto').value/100;opt.spots=+$('spots').value;opt.forro=document.querySelector('[name=forro]:checked').value;opt.luz=document.querySelector('[name=luz]:checked').value;opt.acesa=$('acesa').checked;
if(e.target.id==='teto'){$('guide').style.top=opt.teto*100+'%';$('guide').classList.add('on');clearTimeout(gt);gt=setTimeout(()=>$('guide').classList.remove('on'),1300)}render()});
$('ctl').addEventListener('submit',e=>e.preventDefault());
$('rg').addEventListener('input',e=>$('stage').style.setProperty('--x',e.target.value+'%'));
$('foto').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;$('st2').textContent='';
try{const b=await createImageBitmap(f);setSrc(b,b.width,b.height);user=true;$('ex').textContent='Sua foto. Ela fica só neste aparelho.';$('ait').textContent='';$('st2').textContent='Ajuste a linha do teto para onde ele encontra a parede.'}
catch(_){$('st2').textContent='Não consegui abrir essa imagem. Tente uma foto em JPG ou PNG.'}});
let AI=null;(async()=>{try{const s=await window.claude?.use?.('sample');if(!s)return;const l=await s.limits?.();if(l&&l.images===false)return;AI=s;$('ai').hidden=false}catch(_){}})();
const ASK='Você é especialista em forro de gesso e iluminação residencial. Analise a foto do ambiente e responda só com JSON, sem texto fora dele: {"teto": número de 0 a 0.6 com a fração da altura da imagem, de cima para baixo, onde o teto encontra a parede do fundo (0 se o teto não aparece), "forro": "sanca" ou "tabica", "spots": inteiro de 0 a 8, "luz": "quente" ou "neutra", "texto": no máximo duas frases em português do Brasil explicando o projeto de gesso e iluminação sugerido para este ambiente}';
$('aib').addEventListener('click',async()=>{if(!AI)return;if(!user){$('ait').textContent='Envie a foto do seu ambiente primeiro.';return}
$('aib').disabled=true;$('ait').textContent='Analisando a foto...';
try{const blob=await new Promise(res=>{const c=document.createElement('canvas'),k=Math.min(1,1024/W);c.width=Math.round(W*k);c.height=Math.round(H*k);c.getContext('2d').drawImage(base,0,0,c.width,c.height);c.toBlob(res,'image/jpeg',.82)});
const o={images:[blob]};const v=typeof AI.json==='function'?await AI.json(ASK,o):JSON.parse((await AI(ASK,o)).text.match(/\{[\s\S]*\}/)[0]);
const n=Number(v.teto);if(n>=0&&n<=.6)opt.teto=n;if(['sanca','tabica'].includes(v.forro))opt.forro=v.forro;const sp=Math.round(Number(v.spots));if(sp>=0&&sp<=8)opt.spots=sp;if(['quente','neutra'].includes(v.luz))opt.luz=v.luz;
sync();render();$('ait').textContent=typeof v.texto==='string'?v.texto.slice(0,400):'Sugestão aplicada.'}
catch(e){$('ait').textContent=e&&e.code==='rate_limited'?'Muitos pedidos agora. Tente em alguns minutos.':e&&e.code==='not_granted'?'A sugestão por IA não está disponível aqui.':'Não foi possível gerar a sugestão agora.'}
$('aib').disabled=false});
$('quero').addEventListener('click',()=>{EV.gravar('projeto',proj());EV.gravar('foto',user);location.href='orcamento.html'});
setSrc(demo(),1400,1000);

})();
