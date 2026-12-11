/* Joia flutuando: frente e verso, com giro por arraste. Funciona dentro do zoom da loja (#lb). */
(()=>{
const lb=document.getElementById('lb'),im=document.getElementById('lb-img');
if(!lb||!im)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const L=(typeof LOJA!=='undefined')?LOJA:[];
const info=c=>L.find(p=>p[0]===c)||[c,'ti','tops'];

/* palco */
const st=document.createElement('div');st.className='j3';st.id='j3';
st.innerHTML='<div class="j3-luz" aria-hidden="true"></div><div class="j3-fl"><div class="j3-bal"><div class="j3-rot" id="j3-rot">'+
'<img class="j3-f" id="j3-f" alt="" draggable="false"><canvas class="j3-v" id="j3-v" role="img"></canvas></div></div></div><div class="j3-sh" aria-hidden="true"></div>';
im.insertAdjacentElement('afterend',st);
const ctl=document.createElement('div');ctl.className='j3-c';
ctl.innerHTML='<div class="j3-seg" role="group" aria-label="Lado da joia"><button type="button" id="j3-fr" aria-pressed="true">Frente</button><button type="button" id="j3-vs" aria-pressed="false">Verso</button></div>'+
'<p class="j3-d" id="j3-d">Arraste a joia para girar</p>';
st.insertAdjacentElement('afterend',ctl);
const rot=st.querySelector('#j3-rot'),fr=st.querySelector('#j3-f'),cv=st.querySelector('#j3-v'),bF=ctl.querySelector('#j3-fr'),bV=ctl.querySelector('#j3-vs'),dica=ctl.querySelector('#j3-d');

let ang=0,cod='',tipo='tops',mat='ti';
const aplica=(anima=true)=>{rot.style.transition=anima&&!RM?'transform .9s cubic-bezier(.2,.8,.2,1)':'none';rot.style.transform='rotateY('+ang+'deg)';
  const verso=Math.round(ang/180)%2!==0;bF.setAttribute('aria-pressed',!verso);bV.setAttribute('aria-pressed',verso);
  dica.textContent=verso?legenda():'Arraste a joia para girar';st.classList.toggle('vs',verso)};
const legenda=()=>(tipo==='argolas'?'Verso: a argola vista por trás.':(tipo==='tops'||tipo==='nariz')?'Verso: a base e a haste que entra no furo.':'Verso da peça.')+' Ilustração feita a partir da foto; o fecho você confirma com a Ayanne.';
bF.addEventListener('click',()=>{ang=Math.round(ang/360)*360;aplica()});
bV.addEventListener('click',()=>{ang=Math.round((ang-180)/360)*360+180;aplica()});

/* arrastar para girar */
let x0=null,a0=0,mov=false;
st.addEventListener('pointerdown',e=>{x0=e.clientX;a0=ang;mov=false;st.setPointerCapture(e.pointerId);st.classList.add('arr')});
st.addEventListener('pointermove',e=>{if(x0===null)return;const dx=e.clientX-x0;if(Math.abs(dx)>4)mov=true;ang=a0+dx*.7;aplica(false)});
const solta=()=>{if(x0===null)return;x0=null;st.classList.remove('arr');if(!mov){ang+=180}ang=Math.round(ang/180)*180;aplica()};
st.addEventListener('pointerup',solta);st.addEventListener('pointercancel',solta);
st.addEventListener('touchmove',e=>{if(x0!==null)e.preventDefault()},{passive:false});

/* verso ilustrado: espelha o recorte e transforma em metal polido */
const METAL={au:[[247,226,170],[214,170,96],[150,104,46]],ti:[[244,244,247],[190,192,200],[118,121,130]]};
const mistura=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const verso=img=>{
  const w=img.naturalWidth,h=img.naturalHeight,S=Math.max(w,h),k=Math.min(2,560/S),Z=Math.round(S*k);
  cv.width=Z;cv.height=Z;const x=cv.getContext('2d');x.clearRect(0,0,Z,Z);
  x.save();x.translate(Z,0);x.scale(-1,1);x.drawImage(img,(Z-w*k)/2,(Z-h*k)/2,w*k,h*k);x.restore();
  const d=x.getImageData(0,0,Z,Z),p=d.data,M=METAL[mat]||METAL.ti;let sx=0,sy=0,n=0,y0=Z,y1=0,x0=Z,x1=0;
  for(let y=0;y<Z;y++)for(let xx=0;xx<Z;xx++){const i=(y*Z+xx)*4,a=p[i+3];if(a<20)continue;
    sx+=xx*a;sy+=y*a;n+=a;if(y<y0)y0=y;if(y>y1)y1=y;if(xx<x0)x0=xx;if(xx>x1)x1=xx}
  const H=Math.max(1,y1-y0),W=Math.max(1,x1-x0);
  for(let y=0;y<Z;y++)for(let xx=0;xx<Z;xx++){const i=(y*Z+xx)*4;if(p[i+3]<8)continue;
    const lu=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255;
    const t=Math.min(1,Math.max(0,((y-y0)/H)*.8+((xx-x0)/W)*.2));
    let c=t<.5?mistura(M[0],M[1],t*2):mistura(M[1],M[2],(t-.5)*2);
    const brilho=Math.exp(-Math.pow(((xx-x0)/W)-((y-y0)/H)*.6-.22,2)/.006)*.45;
    const f=.62+.38*lu+brilho;p[i]=Math.min(255,c[0]*f);p[i+1]=Math.min(255,c[1]*f);p[i+2]=Math.min(255,c[2]*f)}
  x.putImageData(d,0,0);
  if((tipo==='tops'||tipo==='nariz')&&n){
    const cx=sx/n,cy=sy/n,r=Math.max(7,Math.min(W,H)*.11);
    x.save();x.shadowColor='rgba(40,25,10,.45)';x.shadowBlur=r*.8;x.shadowOffsetY=r*.25;
    const g=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);g.addColorStop(0,`rgb(${M[0]})`);g.addColorStop(.55,`rgb(${M[1]})`);g.addColorStop(1,`rgb(${M[2]})`);
    x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill();x.restore();
    x.strokeStyle='rgba(60,40,20,.35)';x.lineWidth=Math.max(1,r*.12);x.beginPath();x.arc(cx,cy,r*.55,0,Math.PI*2);x.stroke();
    x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(cx-r*.35,cy-r*.38,r*.18,0,Math.PI*2);x.fill()}
  cv.setAttribute('aria-label','Verso ilustrado da joia '+cod);
};

const monta=()=>{
  const s=im.getAttribute('src')||'',m=s.match(/loja\/([a-z]{2}\d{4})\.webp/);
  lb.classList.toggle('j3d',!!m);if(!m)return;
  cod=m[1].toUpperCase();const p=info(cod);mat=p[1];tipo=p[2];
  fr.alt=im.alt||('Joia '+cod);ang=0;aplica(false);
  st.classList.remove('ok');
  const src='loja/cut/'+m[1]+'.webp';fr.onload=()=>{try{verso(fr)}catch(e){}st.classList.add('ok')};fr.src=src;if(fr.complete&&fr.naturalWidth)fr.onload();
};
new MutationObserver(monta).observe(im,{attributes:true,attributeFilter:['src','alt']});
monta();
})();
