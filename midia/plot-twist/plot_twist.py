#!/usr/bin/env python3
"""Escreve um plot twist no filtro de cafe, com as letras da Chai, sobre uma foto.
Uso: python3 plot_twist.py --frase "A FRASE, SEM 'PLOT TWIST:'" --cena mesa --saida 1.jpg
     --fundo foto.jpg   usa uma foto de lugar em vez de uma cena pronta
     --linhas "UMA LINHA|OUTRA LINHA"   quebra as linhas a mao
Precisa de: pip install --break-system-packages opencv-python-headless numpy"""
import argparse,os,sys,random,zlib,unicodedata
import cv2,numpy as np
D=os.path.dirname(os.path.abspath(__file__));W,H=1080,1350
# cena: arquivo, escala, x, y do filtro, luz (azul, verde, vermelho), sombra
CENAS={'mesa':('mesa.jpg',None,0,0,(1,1,1),0),
 'marco-zero':('marco-zero.jpg',.81,-34,-108,(1.06,1.07,1.09),.30),
 'praia':('praia.jpg',.81,-34,-112,(1.07,1.09,1.11),.30),
 'igreja':('igreja.jpg',.78,-26,30,(1.10,1.07,1.05),.30)}
VERM=(48,28,178);AZUL=(150,44,36)   # BGR
ANG=18.0;Z=2.0                      # inclinacao da escrita; as letras estao em 2x
AC={'\u0301':'acute','\u0300':'grave','\u0302':'circ','\u0303':'til','\u0327':'ced'}
# miolo do papel onde cabe texto (coordenadas de filtro-na-mao.png)
MIOLO=np.array([[222,505],[330,500],[500,520],[680,585],[900,715],[1090,870],[1230,1035],[1290,1130],[1250,1215],[860,1405],[560,1560],[440,1470],[262,1375],[238,1000]],np.float32)

def letras():
    z=np.load(os.path.join(D,'letras.npz'));G={}
    for k in z.files:
        c,i=k.rsplit('|',1);G.setdefault(c,[]).append(z[k])
    G['grave']=[g[:,::-1] for g in G['acute']];G["'"]=G[','];G['"']=G['“'];G['—']=G['–']=G['-'];return G

def palavra(p,G,rng,ini,uso):
    """lista de (imagem, x, y do topo em relacao a linha de base) e a largura"""
    out=[];x=0
    for j,c in enumerate(p):
        n=unicodedata.normalize('NFD',c);b=n[0];ac=[AC[q] for q in n[1:] if q in AC]
        if b not in G:sys.exit(f'Sem desenho para o caractere: {c!r}')
        k=b+'0' if (ini and j==0 and b+'0' in G) else b
        ops=G[k];u=uso.get(k,rng.randrange(len(ops)));uso[k]=u+1;g=ops[u%len(ops)]
        e=rng.uniform(.95,1.05)
        if b in 'BFJKXYZ0123456789':e*=.98
        g=cv2.resize(g,None,fx=e,fy=e*rng.uniform(.97,1.03),interpolation=cv2.INTER_LINEAR)
        r=rng.uniform(-3,3);h,w=g.shape;M=cv2.getRotationMatrix2D((w/2,h/2),r,1);M[:,2]+=5
        g=cv2.warpAffine(g,M,(w+10,h+10));h,w=g.shape
        dy=rng.uniform(-4,4);topo=-h+dy+(12 if k!=b else 0)
        if b in '“”"\'':topo=-108+dy
        if b=='-' or b in '–—':topo=-62+dy
        if b==',':topo=-20+dy
        out.append((g,x,topo))
        for a in ac:
            t=G[a][rng.randrange(len(G[a]))]
            t=cv2.resize(t,None,fx=.85,fy=.85)
            ax=x+(w-t.shape[1])/2+(6 if a=='acute' else 0)
            out.append((t,ax,(topo+h-10) if a=='ced' else topo-t.shape[0]+9))
        x+=w-(4 if b in '.,!' else 0)+rng.uniform(-1,5)-6
    return out,x

def escreve(frase,linhas,seed):
    G=letras();rng=random.Random(seed)
    N=2900;a=np.deg2rad(ANG);c0=np.array([680.,1050.])
    R=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])  # foto -> escrita (texto reto)
    M=np.hstack([Z*R,(np.array([1450,1450])-Z*R@c0)[:,None]])
    pol=(M[:,:2]@MIOLO.T+M[:,2:]).T
    mk=np.zeros((N,N),np.uint8);cv2.fillPoly(mk,[pol.astype(np.int32)],1)
    def faixa(y0,y1):
        y0,y1=int(max(0,y0)),int(min(N-1,y1));col=mk[y0:y1+1].min(0);xs=np.where(col)[0]
        return (xs[0],xs[-1]) if len(xs) else None
    ys=np.where(mk.any(1))[0];topo=ys[0]
    al=[l.split() for l in linhas] if linhas else None
    pal=frase.split();melhor=None
    for esc in np.arange(1.27,.68,-.03):
        r2=random.Random(seed);uso={}
        ped=[];pt=cv2.resize(G['PLOT'][0],None,fx=min(esc,1.12)*.95,fy=min(esc,1.12)*.95)
        # o titulo entra na primeira altura em que cabe
        y=topo
        while y<N-600:
            f=faixa(y+60,y+pt.shape[0]-40)
            if f and f[1]-f[0]>pt.shape[1]*.93:break
            y+=10
        else:continue
        ped.append((pt,f[0]-10,y,VERM));y+=pt.shape[0]+60*esc
        alt=146*esc;i=0;li=0;ok=True;ini=True
        while i<len(pal):
            f=faixa(y,y+104*esc)
            if not f:ok=False;break
            x0=f[0]+r2.uniform(6,34);lim=f[1]-10;x=x0;k=0;alvo=len(al[li]) if al else 99
            while i<len(pal) and k<alvo:
                it,w=palavra(pal[i],G,r2,ini or (k==0 and r2.random()<.3),uso)
                if x+w*esc>lim:break
                sobe=-(x-x0)*.012
                for g,gx,gy in it:ped.append((cv2.resize(g,None,fx=esc,fy=esc),x+gx*esc,y+104*esc+gy*esc+sobe,AZUL))
                x+=w*esc+r2.uniform(34,46)*esc;ini=pal[i][-1] in '.!?';i+=1;k+=1
            if k==0 or (al and k<alvo):ok=False;break
            li+=1;y+=alt+r2.uniform(-3,5)
        if not ok:continue
        ch=cv2.resize(G['CHAI'][0],None,fx=.95,fy=.95);y+=6
        achou=None
        for yy in range(int(y),int(y)+260,8):
            f=faixa(yy+30,yy+ch.shape[0]-20)
            if f and f[1]-f[0]>ch.shape[1]*.95:achou=(f[0]+(f[1]-f[0]-ch.shape[1])*.55,yy);break
        if not achou:continue
        ped.append((ch,achou[0],achou[1],AZUL));melhor=(esc,ped,li);break
    if not melhor:sys.exit('A frase nao cabe no filtro. Encurte (ate uns 14 palavras) ou use linhas mais curtas em --linhas (ate uns 16 caracteres; a primeira, ate 12).')
    esc,ped,nl=melhor;al_=np.zeros((N,N),np.float32);cor=np.zeros((N,N),np.uint8)
    for g,x,y,co in ped:
        x,y=int(round(x)),int(round(y));h,w=g.shape
        r=al_[y:y+h,x:x+w];q=g[:r.shape[0],:r.shape[1]].astype(np.float32)/255;np.maximum(r,q,out=r)
        if co==VERM:cor[y-5:y+h+5,x-5:x+w+5]=1
    print(f'{nl} linhas, letra {esc:.2f}');return al_,cor,M

def main():
    p=argparse.ArgumentParser();p.add_argument('--frase',default='');p.add_argument('--linhas');p.add_argument('--cena',default='mesa',choices=list(CENAS))
    p.add_argument('--fundo');p.add_argument('--saida',required=True);a=p.parse_args()
    fr=(a.linhas.replace('|',' ') if a.linhas else a.frase).upper().strip()
    if fr.startswith('PLOT TWIST'):sys.exit('Escreva so a frase: "PLOT TWIST:" ja entra sozinho.')
    seed=zlib.crc32(fr.encode());A,cor,M=escreve(fr,a.linhas.upper().split('|') if a.linhas else None,seed)
    f=cv2.imread(os.path.join(D,'filtro-na-mao.png'),-1);h,w=f.shape[:2]
    inv=cv2.WARP_INVERSE_MAP|cv2.INTER_AREA
    A=cv2.GaussianBlur(A,(0,0),.9)
    T=cv2.warpAffine(A,M,(w,h),flags=cv2.WARP_INVERSE_MAP|cv2.INTER_LINEAR);C=cv2.warpAffine(cor,M,(w,h),flags=cv2.WARP_INVERSE_MAP|cv2.INTER_NEAREST)
    R=np.random.default_rng(seed);t=cv2.GaussianBlur(R.normal(0,1,(h,w)).astype(np.float32),(0,0),1.4);t/=t.std();u=cv2.GaussianBlur(R.normal(0,1,(h//8+1,w//8+1)).astype(np.float32),(0,0),4);u=cv2.resize(u/u.std(),(w,h))
    T=np.clip(T*(.86+.08*t+.05*u),0,.97)[...,None]
    tinta=np.where(C[...,None]>0,np.float32(VERM),np.float32(AZUL))
    pap=f[...,:3].astype(np.float32);luz=pap.mean(2,keepdims=True)/205
    pap=pap*(1-T)+(tinta*.92*luz+pap*.08)*T
    arq,s,tx,ty,g,sb=CENAS[a.cena]
    if a.fundo:
        arq,s,tx,ty,g,sb=None,.78,-26,30,(1.05,1.05,1.05),.28
        b=cv2.imread(a.fundo)
        if b is None:sys.exit('Nao abri a foto de fundo.')
        k=max(W/b.shape[1],H/b.shape[0]);b=cv2.resize(b,None,fx=k,fy=k,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC);y0=(b.shape[0]-H)//2;x0=(b.shape[1]-W)//2;b=b[y0:y0+H,x0:x0+W];b=cv2.GaussianBlur(b,(0,0),1.6)
    else:b=cv2.imread(os.path.join(D,'fundos',arq))
    al=f[...,3:].astype(np.float32)/255
    if s is None:
        o=b.astype(np.float32)*(1-al)+pap*al;o=cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA)
    else:
        pap=np.clip(pap*np.float32(g),0,250);S=np.float32([[s,0,tx],[0,s,ty]])
        q=cv2.GaussianBlur(np.dstack([pap*al,al]),(0,0),.45/s)
        q=cv2.warpAffine(q,S,(W,H),flags=cv2.INTER_LINEAR);b=b.astype(np.float32)
        sh=cv2.GaussianBlur(np.roll(q[...,3],(16,12),(0,1)),(0,0),20)[...,None]*sb
        o=b*(1-sh)*(1-q[...,3:])+q[...,:3]
    o=o+R.normal(0,1.6,(H,W,1))
    cv2.imwrite(a.saida,np.clip(o,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93]);print('ok',a.saida)
main()
