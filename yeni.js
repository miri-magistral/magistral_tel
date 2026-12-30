// ---- Yeni maşınlar. Sıra: ad, sürət, təcil, model, uzunluq, r, təkər oxları, oturacaq
[['VAZ 2110',170,31,'v2110',4.27,0.29,[-1.3,1.17]],['Sonata',210,38,'sonata',4.8,0.31,[-1.43,1.27]],['W211',240,45,'w211',4.85,0.32,[-1.57,1.3]],
['Elantra N',250,55,'elantra',4.7,0.33,[-1.43,1.29]],['BMW M4',290,68,'m4',4.67,0.33,[-1.52,1.25]],['Kamaz',110,16,'kamaz',6.6,0.5,[-1.9,1.68],[-.6,1.7,-1.8,1]]]
.forEach(([n,v,a,f,len,r,z,seat])=>{CARS.push([n,'sedan',0x8a93a5,v,a,1,1,0]);MODELS.push({file:f+'.js',yaw:Math.PI,len,r,z,plate:null});SEAT.push(seat||[-.38,.52,-.1,.92])});
CARS.push(['Taksi','sedan',0xffc400,200,36,1,1,0]);MODELS.push({file:'taxi.js',yaw:Math.PI,len:4.9,r:.31,z:[-1.45,1.23],plate:null});SEAT.push([-.4,.55,-.15,.92]);
CARS.push(['DYP patrul','sedan',0xeef2f7,230,44,1,1,0]);MODELS.push({...POLICE,plate:null});SEAT.push([-.38,.52,-.1,.92]);
const PRICE={'Taksi':0,'VAZ 2110':0,'06':2000,'07':3000,'Niva':5000,'Sonata':9000,'BMW E39':12000,'W211':15000,'BMW E60':19000,'Kamaz':22000,'DYP patrul':25000,'Elantra N':30000,'W212':36000,'BMW M4':70000};
let G={own:['VAZ 2110'],col:{},rim:{}};try{G=JSON.parse(localStorage.getItem('garaj'))||G}catch(e){}
if(!G.own.includes('Taksi'))G.own.push('Taksi');
const save=()=>{try{localStorage.setItem('garaj',JSON.stringify(G))}catch(e){}},cop_=()=>CARS[sel][0]==='DYP patrul';
// Modellər yalnız seçiləndə yüklənir
const load0=loadModel;loadModel=i=>{const f=MODELS[i].file;if(window.M3D&&M3D[f])return load0(i);if(state[i])return;state[i]=1;const s=document.createElement('script');s.src=f;s.onload=()=>{state[i]=0;load0(i);if(sel===i)build()};s.onerror=()=>{state[i]=3};document.head.append(s)};
// Rəng və disk
const COLORS=[0xeeeeee,0x111318,0xb3121f,0x1746a2,0x0f7a4f,0xe0a100,0x6b2a8c];
const PAINT=/paint|kuzov|^body(_2|_001)?$|body_color|kam_body|materiale\.002/i,isTaxi=()=>CARS[sel][0]==='Taksi';
function tune(){const n=CARS[sel][0];if(!ready[sel])return;
 if(isTaxi()||n==='Kamaz')[body,...me.wheels].forEach(g=>g.traverse(m=>{const t=m.material;if(m.isMesh&&t.map&&!m.userData.rim){t.metalness=.25;t.roughness=.55;t.metalnessMap=t.roughnessMap=t.aoMap=t.normalMap=null;t.needsUpdate=true}}));
 if(isTaxi()){if(!body.userData.sign){body.userData.sign=1;const bx=new T.Box3();body.traverse(m=>{if(m.isMesh&&/taxi_sign/i.test(m.material.name)){m.geometry.computeBoundingBox();bx.union(m.geometry.boundingBox);m.visible=false}});
   const c=document.createElement('canvas');c.width=128;c.height=32;const x=c.getContext('2d');for(let i=0;i<16;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#111':'#ffd000';x.fillRect(i*8,j*8,8,8)}
   const sign=new T.Mesh(new T.BoxGeometry(.9,.22,.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color:0xcccccc}));if(!bx.isEmpty())sign.position.set(0,bx.min.y+.11,(bx.min.z+bx.max.z)/2);body.add(sign)}return}
 if(cop_())return;
 const paint=o=>{if(o===me.driver)return;const t=o.material;if(o.isMesh&&PAINT.test(t.name)&&!/plate|writ/i.test(t.name)){if(!o.userData.m0)o.userData.m0=t;const c=G.col[n];if(c==null)o.material=o.userData.m0;else{const q=o.userData.m0.clone();q.color.setHex(c);q.map=null;q.vertexColors=false;o.material=q}}o.children.forEach(paint)};paint(body);
 me.wheels.forEach(ax=>{ax.children.filter(c=>c.userData.rim).forEach(c=>ax.remove(c));const d=window.RIMS&&RIMS[G.rim[n]];if(!d)return;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setIndex(d.i);const f=g.toNonIndexed();f.computeVertexNormals();f.computeBoundingBox();const thick=f.boundingBox.max.y-f.boundingBox.min.y;
  const R0=MODELS[sel].r;for(const s of[-1,1]){const xs=[];ax.children.forEach(c=>{const P=c.geometry.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i)*s,h=Math.hypot(P.getY(i),P.getZ(i));if(x>0&&h>R0*.75&&h<R0*1.05)xs.push(x)}});if(!xs.length)continue;xs.sort((a,b)=>a-b);
   const rad=R0*.66,w=new T.Mesh(f,new T.MeshStandardMaterial({color:0xd5dae3,metalness:.85,roughness:.3,side:T.DoubleSide}));w.userData.rim=1;w.rotation.z=-s*Math.PI/2;w.scale.set(rad,.06/thick,rad);
   w.position.set(s*(xs[xs.length>>1]+.085),0,0);ax.add(w)}})}
// Mağaza və giriş ekranı
document.head.insertAdjacentHTML('beforeend',`<style>#menu>div:last-of-type{background:#10151ff2!important;border-top:3px solid #ffb000;width:min(720px,100%)!important}
#list{display:flex!important;overflow-x:auto;touch-action:pan-x;padding-bottom:6px}#list button{flex:0 0 118px;padding:10px 4px;font-size:15px;border-radius:6px}
#shop{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#shop button{flex:0 0 auto;padding:7px 10px;font-size:13px}#go{background:#ffb000;color:#14100a;border:0;border-radius:6px}
#radar{position:fixed;left:50%;transform:translateX(-50%);top:8px;z-index:4;background:#061a10ee;border:2px solid #38d977;border-radius:8px;padding:8px 12px;text-align:center;display:none;min-width:210px}#radar button{padding:6px 10px;font-size:14px;margin:3px}</style>`);
$('list').insertAdjacentHTML('afterend','<div id="shop"></div>');
function shop(){const n=CARS[sel][0],has=G.own.includes(n),L=$('list'),x=L.scrollLeft;L.innerHTML='';
 CARS.map((c,i)=>i).filter(i=>CARS[i][0]!=='Kamaz').sort((a,b)=>PRICE[CARS[a][0]]-PRICE[CARS[b][0]]).forEach(i=>{const[m,,,v]=CARS[i],b=document.createElement('button');b.innerHTML=`${m}<br><small>${v} km/saat<br>${G.own.includes(m)?'Sənindir':PRICE[m]+' AZN'}</small>`;b.style.borderColor=i===sel?'#ffb000':'#3a4660';b.onclick=()=>{sel=i;build()};L.append(b)});L.scrollLeft=x;
 const S=$('shop');S.innerHTML=`<b style="width:100%">Balans: ${bal} AZN</b>`;
 const btn=(t,fn,c)=>{const b=document.createElement('button');b.textContent=t;if(c!=null)b.style.background='#'+c.toString(16).padStart(6,'0');b.onclick=fn;S.append(b)};
 const pay=(p,fn)=>{if(bal<p)return void($('load').textContent='Pul çatmır: '+p+' AZN lazımdır');money(-p);fn();save();build()};
 $('go').disabled=!has;$('go').textContent=has?'Sürməyə başla':'Əvvəlcə maşını al';
 if(!has)btn('Al: '+PRICE[n]+' AZN',()=>pay(PRICE[n],()=>G.own.push(n)));
 else if(isTaxi())S.append('Pulsuzdur. Kirayə: hər 10 dəqiqəyə 200 AZN');
 else if(!cop_()){COLORS.forEach(c=>btn(' ',()=>pay(200,()=>G.col[n]=c),c));(window.RIMS||[]).forEach((_,k)=>btn('Disk '+(k+1)+' (500)',()=>pay(500,()=>G.rim[n]=k)));btn('Zavod diski',()=>{delete G.rim[n];save();build()})}}
const build0=build;build=()=>{build0();tune();shop()};
// DYP rejimi: radar, nömrə ilə saxlama, sağa çəkmə, maşından düşmə, dayanacaq
document.body.insertAdjacentHTML('beforeend','<div id="radar"></div><button id="mqk" style="position:fixed;right:8px;top:8px;z-index:5;display:none;flex:none;padding:10px 12px;font-size:14px"></button>');
let tg=null,mode='',txt='',miq=true,sc=null,dsir=null,dsg=null;const police0=police;police=(dt,m)=>{if(!cop_())police0(dt,m)};
const WHY=[null,null,['Sürət həddini aşma',50],['Konstruksiya dəyişikliyi',150],['Fifa siqnalı',500]];
// Sənəd problemləri radarda görünmür, yalnız sənədləri istəyəndə üzə çıxır: [ad, cərimə, payı]
const DOCS=[['Sürücülük vəsiqəsi yoxdur',200,.18],['Sığorta şəhadətnaməsinin vaxtı bitib',50,.12],['Texniki baxışdan keçməyib',50,.1]];
const docPick=()=>{let r=R();return DOCS.find(d=>(r-=d[2])<0)||null};
const found=()=>sc&&sc.asked?tg.w.doc:null,cerime=()=>(tg.w.k?tg.w.k[1]:0)+(found()?found()[1]:0)+(drunk()?drunk()[1]:0);
// Alkotester: 0,3 promildən sərxoş sayılır (İXM 333.1), imtina İXM 343.1
const LIMIT=.3,alPick=()=>{const r=R();return r<.4?+(LIMIT+R()*1.7).toFixed(2):r<.55?+(.05+R()*.2).toFixed(2):0};
const drunk=()=>!sc?null:sc.alk==='imtina'?['Alkotestdən imtina (İXM 343.1)',400]:sc.alk>=LIMIT?['Sərxoş vəziyyətdə idarəetmə (İXM 333.1)',400]:null;
function tag(c){if(c.ctrl)return;if(!c.w||c.w.z>c.position.z+100){const k=WHY[R()*WHY.length|0];const fast=k&&k[0]==='Sürət həddini aşma',rs=fast?95+R()*50|0:45+R()*35|0;c.w={k:fast?[k[0],suretCerime(rs)]:k,rs,doc:docPick(),al:alPick(),ref:R()<.15}}c.w.z=c.position.z}

// Miqalka: qırmızı və göy növbə ilə, hər tərəf iki dəfə yanıb-sönür
const bar=new T.Group();
const beacons=[[-.3,0xff1020],[.3,0x1060ff]].map(([x,k])=>{const on=glow(k,5),off=std(new T.Color(k).multiplyScalar(.25),.3,.4),m=new T.Mesh(new T.BoxGeometry(.42,.12,.22),off),l=new T.PointLight(k,0,16);
 m.position.set(x,1.62,.1);l.position.set(x*2,2,.1);bar.add(m,l);return{m,l,on,off}});
function miqalka(){const cop=cop_();if(cop&&bar.parent!==body)body.add(bar);bar.visible=cop;if(!cop)return;
 const t=clock.elapsedTime%.8,side=t<.4?0:1,flash=(t%.4)<.12||((t%.4)>.18&&(t%.4)<.3);
 beacons.forEach((b,i)=>{const lit=miq&&i===side&&flash;b.m.material=lit?b.on:b.off;b.l.intensity=lit?3:0})}
function setMiq(v){miq=v;const b=$('mqk');b.textContent='🚨';b.style.borderColor=v?'#ffd35a':'#6f8bc0'}
setMiq(true);$('mqk').onclick=()=>{$('mqk').blur();setMiq(!miq)};
function sirena(on){if(!ac)return;if(!dsir){dsir=ac.createOscillator();dsg=ac.createGain();dsg.gain.value=0;dsir.connect(dsg).connect(ac.destination);dsir.start()}
 dsir.frequency.value=clock.elapsedTime*2%1<.5?650:900;dsg.gain.value=on?(ses?.03:.012):0}
// Səs siqnalı: U düyməsi və ya ekrandakı düymə
let ses=false,sesT=0;
document.body.insertAdjacentHTML('beforeend','<button id="sesb" style="position:fixed;right:8px;top:56px;z-index:5;display:none;flex:none;padding:10px 12px;font-size:14px"></button>');
function setSes(v){ses=v;sesT=0;const b=$('sesb');b.textContent='🔊';b.style.borderColor=v?'#ffd35a':'#6f8bc0';if(v){audio();if(ac)ac.resume()}}
setSes(false);$('sesb').onclick=()=>{$('sesb').blur();setSes(!ses)};
addEventListener('keydown',e=>{if(e.code==='KeyU'&&!e.repeat&&cop_()&&!menu&&!halted&&!(e.target.closest&&e.target.closest('input,select')))setSes(!ses)});

// Saxlanılan maşının nömrəsini səsləndir (rəqəmlər səslə, hərflər yazıda)
function elan(c){const m=/^(\d\d)-[A-Z]{2}-(\d{3})$/.exec(c.num||''),q=m?[...numSeq(m[1]),...numSeq(m[2]),10]:[11,10];
 say('DYP: '+(c.num||'sürücü')+', sağa çək!');radio(q)}

const others=()=>traffic.filter(q=>q!==tg);
const clear=(x,z,len)=>!others().some(q=>Math.abs(q.position.x-x)<2.15&&Math.abs(q.position.z-z)<len+(q.ext||0)+(tg.ext||0));
const ahead=(x,z,len)=>others().filter(q=>Math.abs(q.position.x-x)<2.1&&z-q.position.z>0&&z-q.position.z<len+(q.ext||0)+(tg&&tg.ext||0)).sort((a,b)=>b.position.z-a.position.z)[0];
const toward=(v,w,up,down)=>v+Math.max(-down,Math.min(up,w-v));
const SIDE=6.6;
// Növbəti zolaq (sağa doğru)
const nextX=x=>x<-3.7?-1.8:x<-.1?1.8:x<3.5?5.4:SIDE;

function startPull(){mode='pull';tg.ctrl=true;tg.want=null;tg.vx=tg.spin=0;tg.rotation.y=0;sc={t:0,tx:tg.position.x};setMiq(true);elan(tg);txt=''}

function pull(dt){const p=tg.position,m=me.position;sc.t+=dt;
 for(const k in keys)keys[k]=false;hd=sa=vxm=0;stunt=0;
 // sağ zolaqdakılar yol verir
 others().forEach(q=>{const z=q.position.z;if(!q.hit&&q.lane>3&&z>-25&&z<60&&q.want===null&&freeLane(q,1.8)){q.want=1.8;q.wait=.2}});
 // saxlanılan maşın: yalnız boş yer olanda yan zolağa keçir
 if(Math.abs(p.x-sc.tx)<.05&&p.x<SIDE-.05){const n=nextX(p.x);if(clear(n,p.z,9))sc.tx=n}
 const dx=sc.tx-p.x,free=clear(sc.tx,p.z,6.5),step=free?Math.sign(dx)*Math.min(Math.abs(dx),2.2*dt):0;p.x+=step;
 tg.rotation.y+=(-step/Math.max(dt,.001)*.05-tg.rotation.y)*Math.min(1,8*dt);
 const side=p.x>SIDE-.1;let want=side?0:p.x>5.3?22:34;
 const f=ahead(p.x,p.z,11);if(f)want=Math.min(want,Math.max(0,f.v+(p.z-f.position.z-7)*4));
 tg.v=toward(tg.v,want,25*dt,(side?22:40)*dt);p.z+=(speed-tg.v)/3.6*dt;
 tg.lane=lanes.reduce((a,b)=>Math.abs(b-p.x)<Math.abs(a-p.x)?b:a);
 tg.b[0].visible=false;tg.b[1].visible=clock.elapsedTime*3%1<.5;
 // sizin maşın arxasınca gedir
 const gap=m.z-p.z,x=gap>5.5?p.x:m.x,mx=x-m.x;
 if(Math.abs(mx)>.02&&clear(m.x+Math.sign(mx)*Math.min(Math.abs(mx),1.9),0,6))m.x+=Math.sign(mx)*Math.min(Math.abs(mx),2.6*dt);
 me.rotation.y+=(-Math.sign(mx)*Math.min(.12,Math.abs(mx)*.1)-me.rotation.y)*Math.min(1,6*dt);
 let v=Math.max(0,Math.min(80,tg.v+(gap-8.5)*5));
 const g=ahead(m.x,0,11);if(g)v=Math.min(v,Math.max(0,g.v+(-g.position.z-7)*4));
 if(gap<6)v=0;
 speed=toward(speed,v,30*dt,90*dt);
 // arxadan heç vaxt içinə girmir
 if(Math.abs(m.x-p.x)<2.2){if(gap<10)speed=Math.min(speed,tg.v+Math.max(0,gap-6)*7);if(gap<5.2+(tg.ext||0)){p.z=m.z-5.2-(tg.ext||0);speed=Math.min(speed,tg.v)}}
 if(side&&tg.v<.5&&speed<1.5&&gap<10.5&&Math.abs(m.x-p.x)<.4)arrive_()}

function flee_(dt){const p=tg.position,gap=-p.z;sc.t+=dt;
 if(Math.abs(p.x-sc.tx)<.05&&ahead(p.x,p.z,18)){const n=lanes.filter(x=>Math.abs(x-p.x)<3.7&&Math.abs(x-p.x)>.5&&clear(x,p.z,10)&&!(Math.abs(x-me.position.x)<2.2&&Math.abs(p.z)<8))[0];if(n!==undefined)sc.tx=n}
 const dx=sc.tx-p.x,step=clear(sc.tx,p.z,6)?Math.sign(dx)*Math.min(Math.abs(dx),4*dt):0;p.x+=step;
 tg.rotation.y+=(-step/Math.max(dt,.001)*.04-tg.rotation.y)*Math.min(1,8*dt);
 let want=Math.min(tg.w.rs+50,CARS[sel][3]-35);const f=ahead(p.x,p.z,12);if(f)want=Math.min(want,f.v+(p.z-f.position.z-6)*4);
 tg.v=toward(tg.v,Math.max(0,want),45*dt,120*dt);p.z+=(speed-tg.v)/3.6*dt;tg.lane=sc.tx;tg.b[0].visible=tg.b[1].visible=false;
 if(Math.abs(p.x-me.position.x)<1.95&&Math.abs(p.z)<4.4){p.z=p.z<0?-4.4:4.4;speed=Math.min(speed,tg.v)}
 if(-p.z>160){say('Qaçdı!');end()}
 else if(sc.t>3&&gap<14&&gap>-6&&Math.abs(p.x-me.position.x)<4.5){say('Təslim oldu!');startPull()}}

// Maşından düşüb vətəndaşa yaxınlaşma
const title=()=>$('stop').querySelector('b');
function arrive_(){mode='talk';halted=true;speed=0;tg.v=0;tg.rotation.y=0;me.rotation.set(0,0,0);tg.position.x=me.position.x=SIDE;tg.b[1].visible=false;
 if(vis){vis.rotation.z=0;vis.position.set(0,0,0)}stunt=tilt=0;if(body)body.rotation.z=0;
 others().forEach((c,i)=>{if(c.position.x>2.5&&c.position.z>-30&&c.position.z<25)c.position.z=-130-i*15});
 const k=tg.w.k,f=(k?k[1]:0)+(tg.w.doc?tg.w.doc[1]:0);sc={t:0,walk:0,phase:'walk',out:false,lot:false,asked:false,anger:k?20:35,max:f?f*2+100+R()*150:40+R()*120,line:'Maşından düşüb sürücüyə yaxınlaşırsınız…'};
 if(walker){walker.visible=true;walker.position.set(me.position.x-1.45,0,-.4);walker.rotation.y=0}
 if(me.driver)me.driver.visible=false;
 title().textContent='Vətəndaşı saxladınız: '+(tg.num||'');title().nextElementSibling.firstChild.textContent='Sürücünün əsəbi: ';
 $('restart').style.display='none';$('stop').style.display='block';menu_();if(!walker)greet()}
function greet(){sc.phase='talk';const slur=tg.w.al>=.8;if(walker){legs(walker,0);walker.rotation.y=-Math.PI/2}sc.line=slur?'Sürücü (dili dolaşır): "Sa-salam, rəiiis... nə olub kiii?"':'Sürücü: "Salam, rəis. Nə olub ki?"';menu_()}
function citizen(out){sc.out=out;if(!stander)return;stander.visible=out;if(out){stander.position.set(tg.position.x-1.5,0,tg.position.z-1.25);stander.rotation.y=Math.PI}}

// Pul almaq: 25% hallarda daxili təhlükəsizlik tutur
function take(n,msg){if(R()<.25){money(-500);end('Daxili təhlükəsizlik tutdu: -500 AZN')}else{money(n);end(msg+': +'+n+' AZN')}}
function demand(n){if(n<=sc.max)return take(n,'Sürücü pulu verdi');
 sc.anger=Math.min(100,sc.anger+(n>sc.max*2?30:15));const o=Math.max(10,round10(sc.max*(1-sc.anger/300)));sc.offer=o;
 sc.line=sc.anger>=100?'Sürücü: "Heç nə vermirəm! Şikayət edəcəm!"':'Sürücü: "'+n+' AZN çoxdur, rəis. '+o+' AZN verim, bağlayaq."';
 if(sc.anger>=100)sc.offer=0;menu_()}
function tow(){sc.lot=true;sc.phase='talk';flash=.9;$('flash').style.opacity=.9;setTimeout(()=>$('flash').style.opacity=0,250);
 scenery(false);others().forEach(c=>c.visible=false);lotG.visible=true;lotG.position.z=0;gate.position.y=.9;
 tg.position.set(22,0,0);tg.rotation.y=0;me.visible=false;
 if(walker){walker.position.set(19.3,0,.4);walker.rotation.y=-Math.PI/2;legs(walker,0)}
 sc.out=true;if(stander){stander.visible=true;stander.position.set(19.4,0,-1.2);stander.rotation.y=Math.PI}
 sc.extra=round10(sc.max+150+R()*200);sc.line='Maşın dayanacağa qoyuldu. Sürücü: "Rəis, maşını qaytarın, '+sc.extra+' AZN verim!"';menu_()}

function menu_(){const k=tg.w.k;$('line').textContent=sc.line;
 $('why').innerHTML='Nömrə: <b>'+(tg.num||'—')+'</b> · Radar: '+tg.w.rs+' km/saat<br>'+(k?k[0]+' — cərimə '+k[1]+' AZN':'Pozuntu görünmür')+(found()?'<br><b style="color:#ff6b5a">'+found()[0]+' — cərimə '+found()[1]+' AZN</b>':'')+(drunk()?'<br><b style="color:#ff6b5a">'+drunk()[0]+' — cərimə '+drunk()[1]+' AZN</b>':'')+'<br>Balans: '+bal+' AZN';
 alkoShow();
 $('anger').textContent=Math.round(sc.anger)+'%';const s=$('abar').style;s.width=sc.anger+'%';s.background=sc.anger<40?'#3fbf6a':sc.anger<70?'#e8a21c':'#ef3340';
 const box=$('acts');box.innerHTML='';if(sc.phase!=='talk')return;
 const btn=(t,fn,off)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='padding:9px 8px;font-size:14px;flex:1 1 30%';b.disabled=!!off;b.style.opacity=off?.45:1;b.onclick=()=>{b.blur();fn()};box.appendChild(b)};
 if(sc.lot){btn(sc.extra+' AZN al, maşını qaytar',()=>take(sc.extra,'Əlavə pul'));
  btn(cerime()?'Dayanacaqda qalsın (+150 AZN mükafat)':'Dayanacaqda qalsın (əsassız: -200 AZN)',()=>{if(cerime()){money(150);end('Maşın dayanacaqda qaldı: +150 AZN')}else{money(-200);end('Əsassız dayanacaq: -200 AZN')}});return}
 btn('Alkotester çıxart',alkoStart,sc.alk!==undefined);
 btn('Sənədləri istə',()=>{sc.asked=true;const d=tg.w.doc;if(d)sc.anger=Math.min(90,sc.anger+10);sc.line=d?d[0]+'! Sürücü: "Rəis, gəl yola verək də..."':k?'Sənədlər qaydasındadır. Sürücü: "Bir dəfəlik bağışla, rəis."':'Sənədlər qaydasındadır. Sürücü: "Mən heç nə pozmamışam."';menu_()},sc.asked);
 btn(sc.out?'Maşına mindir':'Maşından düşür',()=>{citizen(!sc.out);sc.line=sc.out?'Sürücü maşından düşdü.':'Sürücü maşına mindi.';menu_()});
 btn('Cərimə yaz'+(cerime()?' (+'+cerime()+')':''),()=>{const c=cerime(),n=c||-100;money(n);end(c?'Protokol yazıldı: +'+n+' AZN':'Əsassız cərimə: -100 AZN')});
 for(const n of[50,100,200,300])btn(n+' AZN istə',()=>demand(n),sc.anger>=100);
 if(sc.offer)btn('Razıyam: '+sc.offer+' AZN',()=>take(sc.offer,'Razılaşdınız'));
 btn('Dayanacağa göndər',tow);btn('Burax',()=>end('Sürücünü buraxdınız'))}

function end(msg){if(mode&&tg){const lot=sc&&sc.lot;tg.ctrl=false;tg.w=null;tg.skip=clock.elapsedTime+25;tg.want=null;tg.v=55;tg.c=null;tg.b[0].visible=tg.b[1].visible=false;
  if(lot){scenery(true);lotG.visible=false;traffic.forEach(c=>c.visible=true);tg.position.set(5.4,0,-300)}
  tg.lane=mode==='talk'&&!lot?5.4:lanes.reduce((a,b)=>Math.abs(b-tg.position.x)<Math.abs(a-tg.position.x)?b:a);tg.t=3}
 if(mode==='talk'){halted=false;speed=0;$('stop').style.display='none';if(walker)walker.visible=false;if(stander)stander.visible=false;if(me.driver)me.driver.visible=true}
 me.visible=true;title().textContent='Polis sizi saxladı';title().nextElementSibling.firstChild.textContent='Polisin əsəbi: ';$('restart').style.display='';
 tg=null;mode='';sc=null;txt='';alkoShow();if(msg)say(msg)}

// Dayanma səhnəsi: polis NPC-sinin yerinə siz gedirsiniz
const stop0=stopScene;stopScene=dt=>{if(!cop_()||mode!=='talk')return stop0(dt);miqalka();sirena(false);alkoRun(dt);
 if(sc.phase==='walk'&&walker){sc.t+=dt;if(sc.t>.5){const w=walker.position,goal=tg.position.z-.1-(tg.ext||0)*1.8,d=goal-w.z,s=1.7*dt;
   if(Math.abs(d)<=s){w.z=goal;greet()}else{w.z+=Math.sign(d)*s;walker.rotation.y=0;sc.walk+=dt;legs(walker,Math.sin(sc.walk*6.5)*.42)}}}
 const tall=cam.aspect<1,k=Math.min(1,3*dt),x=tg.position.x,z=tg.position.z;
 if(sc.lot){eye.set(x-(tall?11:7),tall?4:3,z+(tall?5:4));aim.set(x-1,tall?2:1.4,z)}
 else{eye.set(x-(tall?11:7),tall?3.6:2.6,z+1.5);aim.set(x-.4,tall?2.2:1.5,z+2.5)}
 cam.position.lerp(eye,k);look.lerp(aim,k);cam.fov=tall?64:54;cam.updateProjectionMatrix();cam.lookAt(look)};

// Alkotester cihazı: paneldə ekran, polisin əlində 3D model
$('line').insertAdjacentHTML('afterend','<div id="alko" style="display:none;margin:3px auto;width:190px;background:#f2b705;color:#14100a;border-radius:14px;padding:3px 10px 5px;font:700 10px system-ui">ALKOTESTER<div id="alkov" style="background:#0b1f14;color:#5dff9b;border-radius:6px;margin:2px 0;padding:1px;font:700 20px monospace"></div><div style="height:6px;background:#0004;border-radius:3px"><div id="alkob" style="height:6px;width:0;background:#14100a;border-radius:3px"></div></div><div id="alkot" style="margin-top:2px"></div></div>');
const dev=new T.Group();dev.visible=false;scene.add(dev);
const lcd=glow(0x38d977,1.5);
[[.09,.2,.06,std(0xf2b705,.5,.2),0,0,0],[.065,.07,.01,lcd,-.01,.03,.035],[.035,.07,.035,std(0xf5f5f5,.4,0),0,.135,0]].forEach(([w,h,d,m,x,y,z])=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);dev.add(b)});
dev.scale.setScalar(1.4);
function beep(f,len){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+len)}
const fmt=v=>v.toFixed(2).replace('.',',')+' ‰';
function alkoShow(){const box=$('alko'),on=!!(sc&&sc.alk!==undefined&&!sc.lot&&mode==='talk');box.style.display=on?'block':'none';dev.visible=on&&!!walker;if(!on||sc.alk==='run')return;
 const bad=!!drunk(),v=$('alkov');v.textContent=sc.alk==='imtina'?'İMTİNA':fmt(sc.alk);v.style.color=bad?'#ff6b5a':'#5dff9b';lcd.color.setHex(bad?0xff3020:0x38d977);
 $('alkob').style.width='100%';$('alkot').textContent=sc.alk==='imtina'?'Sürücü üfləmədi':bad?'SƏRXOŞDUR (hədd 0,3 ‰)':'Norma daxilindədir (hədd 0,3 ‰)'}
function alkoStart(){sc.alk='run';sc.blow=0;sc.phase='test';sc.offer=0;sc.line='Rəis: "Alkotesterə üfləyin, dayanmayın..."';
 $('alkov').textContent='0,00 ‰';$('alkov').style.color='#5dff9b';$('alkot').textContent='Üfləyir...';$('alkob').style.width='0';lcd.color.setHex(0xffb000);beep(880,.15);menu_();$('stop').scrollTop=0}
function alkoRun(dt){if(!sc||sc.alk===undefined||sc.lot)return;
 if(walker){const w=walker.position;dev.position.set(w.x+.38,1.3,w.z+(sc.out?-.45:.18));dev.rotation.set(0,-Math.PI/2,-.3)}
 if(sc.alk!=='run')return;sc.blow+=dt;const k=Math.min(1,sc.blow/2.6),al=tg.w.al;
 if(tg.w.ref&&al>=LIMIT){if(sc.blow<1)return;sc.alk='imtina'}
 else{$('alkob').style.width=k*100+'%';$('alkov').textContent=fmt(al*Math.max(0,(k-.35)/.65));if(k<1)return;sc.alk=al}
 sc.phase='talk';const d=drunk();
 if(d){sc.anger=Math.min(90,sc.anger+15);sc.max+=300;sc.line=sc.alk==='imtina'?'Sürücü: "Üfləmirəm! Mən içməmişəm!"':'Sürücü: "Cəmi bir stəkan içmişəm, rəis..."';beep(300,.6)}
 else{sc.anger=Math.min(90,sc.anger+5);sc.line='Sürücü: "Gördün, rəis? İçməmişəm."';beep(1200,.2)}
 menu_()}

function act(a){if(a==='stop'&&tg&&!mode){if(speed<0)return;if(R()<(tg.w.k||tg.w.doc?.45:.12)){mode='flee';tg.ctrl=true;sc={t:0,tx:tg.lane};setMiq(true);elan(tg);say('Qaçır: '+(tg.num||''))}else startPull();txt=''}}
function radar(dt){const box=$('radar'),on=cop_()&&!menu&&hp>0;$('mqk').style.display=on&&mode!=='talk'?'block':'none';miqalka();
 if(mode&&(!on||(mode==='talk'&&!halted)))end();
 box.style.display=on&&mode!=='talk'?'block':'none';$('sesb').style.display=on&&mode!=='talk'?'block':'none';
 if(ses&&(!on||mode==='talk'))setSes(false);
 if(!on){tg=null;sirena(false);return}
 // sirena açıq olanda qabaqdakı maşınlar yol verir
 if(ses&&(sesT-=dt)<0){sesT=.4;giveWay()}
 traffic.forEach(tag);
 if(!mode)tg=traffic.filter(c=>c.position.z<-6&&c.position.z>-70&&!c.hit&&!(c.skip>clock.elapsedTime)).sort((a,b)=>Math.abs(a.position.x-me.position.x)-Math.abs(b.position.x-me.position.x)||b.position.z-a.position.z)[0]||null;
 if(mode==='pull')pull(dt);else if(mode==='flee')flee_(dt);
 sirena(ses||mode==='pull'||mode==='flee');if(mode==='talk')return;
 const k=tg&&tg.w&&tg.w.k,h=!tg?'Radar: qarşıda maşın yoxdur':`<b>${tg.num||''}</b><br>Radar: <b>${tg.w.rs}</b> km/saat<br>${k?k[0]:'Pozuntu görünmür'}<br>`+(mode==='flee'?'Qaçır! Arxasınca: '+Math.round(-tg.position.z/5)*5+' m':mode==='pull'?'Sağa çəkir…':'<button data-a="stop">Saxla (R)</button>');
 if(h!==txt){box.innerHTML=txt=h}}
$('radar').onpointerdown=e=>act(e.target.dataset.a);
addEventListener('keydown',e=>{if(e.code==='KeyR'&&cop_()&&!menu)act('stop');if(e.code==='KeyB'&&cop_())setMiq(!miq)});
$('go').addEventListener('click',()=>{hd=sa=0;end()});
// Online: rejim seçimi, otaqlar, dostun maşını
const me_=Math.random().toString(36).slice(2,10),peers={},MAX=4;let db,ch,room='',live=false,sent=0,listAt=0,joined=0,nick='Sürücü';try{nick=localStorage.getItem('nick')||nick}catch(e){}
document.head.insertAdjacentHTML('beforeend','<style>#net{margin-bottom:8px}#net button{flex:0 0 auto;padding:8px 12px;font-size:14px}#net input{user-select:text;font-size:16px;padding:6px;min-width:0}#net .r{display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap}#net .on{background:#ffb000;color:#14100a}#mates{position:fixed;left:50%;transform:translateX(-50%);bottom:250px;z-index:3;display:flex;gap:6px}#mates button{padding:6px 10px;font-size:12px}</style>');
$('list').insertAdjacentHTML('beforebegin',`<div id="net"><div class="r" style="margin:0"><button id="solo" class="on">Tək sürmək</button><button id="multi">Online</button></div>
<div id="lobby" hidden><div class="r">Adın <input id="nick" maxlength="12" size="10"></div>
<div class="r" id="join"><button id="mk">Otaq yarat</button><input id="code" maxlength="5" size="6" placeholder="KOD" style="text-transform:uppercase"><button id="jn">Qoşul</button></div>
<div class="r" id="inroom" hidden><b id="rc"></b><button id="inv">Linki kopyala</button><button id="lv_">Otaqdan çıx</button></div><div id="st" style="margin-top:4px"></div></div></div>`);
document.body.insertAdjacentHTML('beforeend','<div id="mates"></div>');
for(const i of['nick','code'])$(i).onkeydown=e=>e.stopPropagation();
$('nick').value=nick;$('nick').oninput=()=>{nick=$('nick').value;try{localStorage.setItem('nick',nick)}catch(e){};if(live)ch.track({n:nick,t:joined})};
const mode_=m=>{$('lobby').hidden=!m;$('multi').className=m?'on':'';$('solo').className=m?'':'on';if(!m)leave()};
$('solo').onclick=()=>mode_(false);$('multi').onclick=()=>mode_(true);
function drop(id){scene.remove(peers[id].m);delete peers[id]}
function leave(){if(ch){db.removeChannel(ch);db=null}ch=null;live=false;room='';Object.keys(peers).forEach(drop);$('join').hidden=false;$('inroom').hidden=true;$('st').textContent=''}
function enter(code){leave();code=code.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);if(code.length<5)return void($('st').textContent='5 simvollu kodu yaz');
 if(!SB_URL||!window.supabase)return void($('st').textContent='Online kitabxanası yüklənmədi. İnterneti yoxla, səhifəni yenilə.');
 db??=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false},realtime:{params:{eventsPerSecond:12}}});room=code;$('join').hidden=true;$('inroom').hidden=false;$('rc').textContent='Otaq: '+code;$('st').textContent='Qoşulur…';
 const c=ch=db.channel('otaq:'+code,{config:{presence:{key:me_}}});
 c.on('broadcast',{event:'p'},({payload:p})=>got(p)).on('presence',{event:'sync'},()=>{const all=c.presenceState(),ids=Object.keys(all);
   // otaq doludursa, ən gec gələn çıxır
   const order=ids.sort((a,b)=>all[a][0].t-all[b][0].t);if(order.indexOf(me_)>=MAX){leave();$('st').textContent='Otaq doludur (4 nəfər)';return}
   $('st').textContent='Otaqda: '+order.map(i=>String(all[i][0].n).slice(0,12)).join(', ')+(ids.length<2?'. Dostun hələ qoşulmayıb.':'');for(const id in peers)if(!all[id])drop(id)})
  .subscribe((s,err)=>{if(c!==ch)return;live=s==='SUBSCRIBED';if(live)c.track({n:nick,t:joined=Date.now()});else if(s!=='CLOSED')$('st').textContent='Serverə qoşulmur, yenidən cəhd edilir… ('+(err?.message||s)+')'})}
$('mk').onclick=()=>enter(Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[R()*32|0]).join(''));$('jn').onclick=()=>enter($('code').value);$('lv_').onclick=leave;
$('inv').onclick=()=>{const u=location.href.split(/[?#]/)[0]+'?otaq='+room;navigator.clipboard?.writeText(u).then(()=>$('st').textContent='Link kopyalandı',()=>$('st').textContent=u)};
// Dostun öz maşını və rəngi
function skin(o){const i=CARS.findIndex(c=>c[0]===o.c);if(i<0)return;const key=o.c+o.col;if(o.key===key)return;const f=MODELS[i].file;
 const make=()=>loadGLB(f,sc=>{const D=bake(sc,MODELS[i]),g=new T.Group();g.add(D.body,...D.axles);g.traverse(m=>{if(!m.isMesh)return;const t=m.material;
   if(o.col!=null&&PAINT.test(t.name)&&!/plate|writ/i.test(t.name)){t.color.setHex(o.col);t.map=null}if((o.c==='Taksi'||o.c==='Kamaz')&&t.map){t.metalness=.25;t.roughness=.55;t.metalnessMap=t.roughnessMap=t.aoMap=t.normalMap=null}});
   o.m.remove(o.body);o.body=g;o.m.add(g)},()=>{});
 o.key=key;if(window.M3D&&M3D[f])make();else{const s=document.createElement('script');s.src=f;s.onload=make;document.head.append(s)}}
function got(p){if(!p||p.id===me_||![p.x,p.d,p.v,p.h].every(Number.isFinite))return;let o=peers[p.id];
 if(!o){if(Object.keys(peers).length>=MAX-1)return;o=peers[p.id]={m:new T.Group(),body:car(0x00c2ff,'sedan',''),x0:p.x,z0:null};o.m.add(o.body);
  const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='bold 36px system-ui';x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=6;const t=String(p.n).slice(0,12);x.strokeText(t,128,44);x.fillText(t,128,44);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));sp.scale.set(3.4,.85,1);sp.position.y=2.6;o.m.add(sp);scene.add(o.m)}
 Object.assign(o,p,{t:Date.now()});skin(o)}
const where=o=>o.d+o.v/3.6*Math.min(.6,(Date.now()-o.t)/1000);
// Dostun yanına keç: onun 12 m arxasında, qonşu zolaqda
function jump(o){dist=where(o)-12;me.position.x=o.x>0?o.x-3.6:o.x+3.6;nextPost=dist+1600;nextPat=dist+900;nextTalk=dist+600;if(job)endJob();traffic.forEach((c,i)=>{c.position.z=-60-i*32;c.pz=c.position.z;c.hit=false})}
$('go').addEventListener('click',()=>{const o=Object.values(peers).find(o=>!o.menu);if(o)jump(o)});
// Yarış: 2 və daha çox oyunçu yaxın məsafədə limiti aşırsa, İXM 511 (avtoxuliqanlıq)
let yarisT=0,yarisSon=0,yarisCeza=0;
MADDE['Sürət yarışı']=['İXM 511.1','Sürət yarışı qadağandır'];
// Yarış qeydə alınır, pul yalnız DYP saxlayanda protokolla tutulur
function yarisYaz(list){if(!yarisCeza)return;const w=list.find(w=>w[0]==='Sürət yarışı');if(w)w[1]=Math.max(w[1],yarisCeza);else list.push(['Sürət yarışı',yarisCeza])}
const inspect0=inspect;inspect=(x,z,list)=>{if(!chase&&tas<=0)yarisYaz(list);inspect0(x,z,list)};
function yaris(dt){const var_=live&&!menu&&speed>80&&Object.values(peers).some(o=>!o.menu&&o.v>80&&Math.abs(where(o)-dist)<150);
 yarisT=var_?yarisT+dt:0;if(yarisT<3||cop_()||tas>0||Date.now()-yarisSon<60000)return;
 const p=speed>140?2000:500;yarisSon=Date.now();yarisT=0;yarisCeza=Math.max(yarisCeza,p);if(chase)yarisYaz(why);say('Sürət yarışı qeydə alındı! DYP saxlayanda protokola yazılacaq.')}
function online(dt){yaris(dt);const now=Date.now(),n=Object.keys(peers).length+1;
 // pulsuz plan: saniyədə 100 mesaj, ona görə otaq böyüdükcə seyrək göndərilir
 if(live&&now-sent>Math.max(100,n*n*12.5)){sent=now;ch.send({type:'broadcast',event:'p',payload:{id:me_,n:nick,c:CARS[sel][0],col:G.col[CARS[sel][0]]??null,x:me.position.x,h:me.rotation.y,d:dist||0,v:menu?0:speed,menu}})}
 for(const id in peers){const o=peers[id];if(now-o.t>5000){drop(id);continue}const z=(dist||0)-where(o),k=Math.min(1,10*dt);o.x0+=(o.x-o.x0)*k;o.z0=o.z0==null||Math.abs(z-o.z0)>15?z:o.z0+(z-o.z0)*k;
  o.m.visible=!menu&&!o.menu&&Math.abs(o.z0)<300;o.m.position.set(o.x0,0,o.z0);o.m.rotation.y=o.h}
 if(now-listAt>500){listAt=now;const M=$('mates');M.hidden=menu;const L=Object.entries(peers).filter(([,o])=>!o.menu);
  while(M.children.length>L.length)M.lastChild.remove();L.forEach(([id,o],i)=>{let b=M.children[i];if(!b){b=document.createElement('button');M.append(b)}const m=Math.round(where(o)-(dist||0));b.textContent=`${String(o.n).slice(0,12)}: ${m>0?m+' m qabaqda':-m+' m arxada'} (keç)`;b.onpointerdown=()=>jump(o)})}}
const q_=new URLSearchParams(location.search).get('otaq');
// Arxaya verəndə spidometr
const gauge0=gauge;gauge=()=>{const s=speed;speed=Math.abs(s);gauge0();if(s<0){g.fillStyle='#081024';g.fillRect(90,305,200,32);g.fillStyle='#ffb000';g.fillText('R (arxaya)',190,320)}speed=s};
// Taksi: telefon, sifariş, sərnişin, kirayə
document.body.insertAdjacentHTML('beforeend','<div id="phone" style="display:none;position:fixed;right:8px;top:60px;width:178px;z-index:4;background:#0d0f14;border:5px solid #2b2f3a;border-radius:22px;padding:10px;box-sizing:border-box;font-size:13px;line-height:1.5"></div>');
const folk=[];let npcState=0;
function loadFolk(){if(npcState)return;npcState=1;const go=()=>loadGLB('npc.js',sc=>{sc.updateMatrixWorld(true);const by={};sc.traverse(o=>{if(!o.isMesh)return;let p=o,id;while(p&&!(id=p.name.match(/amza_?(\d{3})/)))p=p.parent;const k=id?id[1]:o.uuid;const m=new T.Mesh(o.geometry.clone().applyMatrix4(o.matrixWorld),o.material);(by[k]=by[k]||new T.Group()).add(m)});
  for(const g of Object.values(by)){const c=new T.Box3().setFromObject(g).getCenter(new T.Vector3());g.children.forEach(m=>m.geometry.translate(-c.x,0,-c.z));folk.push(g)}},()=>{npcState=0});const s=document.createElement('script');s.src='npc.js';s.onload=go;document.head.append(s)}
let job=null,next=0,shift=0,stars=5,html='';
function newJob(){const to=150+R()*150|0,trip=500+R()*2500|0;job={step:'offer',to,trip,fare:Math.round((350+(trip-500)*.3)/10)*10,left:20}}
function endJob(msg){if(job&&job.man)scene.remove(job.man);job=null;next=6;if(msg)say(msg)}
function taxi(dt){const box=$('phone'),on=isTaxi()&&!menu&&hp>0;box.style.display=on?'block':'none';if(!on){if(job)endJob();return}loadFolk();
 if(!halted){shift+=dt;if(shift>=600){shift-=600;money(-200);say('Taksi kirayəsi: -200 AZN')}}
 if(!job){if((next-=dt)<=0)newJob()}
 else if(job.step==='offer'){if((job.left-=dt)<=0)endJob()}
 else{if(zerbe>job.zerbe){stars=Math.max(1,stars-(zerbe-job.zerbe)/20);job.zerbe=zerbe}
  const z=-(job.at-dist);if(job.man){job.man.position.set(job.step==='ride'?6:7.25,job.step==='ride'?.05:0,z);job.man.visible=z>-200}
  if(z>-9&&z<9&&me.position.x>3.8&&speed<20){if(job.step==='pick'){scene.remove(job.man);job.man=null;job.step='ride';job.at=dist+job.trip;job.zerbe=zerbe}
    else{const tip=stars>4.5?50:0;money(job.fare+tip);endJob('Sifariş bitdi: +'+job.fare+(tip?' (+50 bəxşiş)':'')+' AZN')}}
  else if(z>25){if(job.step==='pick')job.at=dist+120;else job.at=dist+150}
  if(job&&job.step==='ride'&&!job.man&&job.at-dist<120&&folk.length){job.man=new T.Mesh(new T.RingGeometry(.9,1.2,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x38d977}));job.man.position.y=.05;scene.add(job.man)}}
 const m=job&&Math.max(0,Math.round((job.at-dist)/10)*10),t=600-shift|0;
 let h=`<b>Taksi</b> ★${stars.toFixed(1)}<br><small>Kirayəyə ${t/60|0}:${String(t%60).padStart(2,'0')}</small><hr>`;
 if(!job)h+='Sifariş gözlənilir…';else if(job.step==='offer')h+=`Yeni sifariş<br>Müştəri: ${job.to} m<br>Yol: ${(job.trip/1000).toFixed(1)} km<br><b>${job.fare} AZN</b><br><button data-a="yes">Qəbul et</button> <button data-a="no">Rədd et</button>`;
 else h+=(job.step==='pick'?`Müştəriyə: ${m} m`:`Mənzilə: ${m} m<br><b>${job.fare} AZN</b>`)+'<br><small>Sağ kənarda yavaşla (20-dən az)</small>';
 if(h!==html)box.innerHTML=html=h}
$('phone').onpointerdown=e=>{const a=e.target.dataset.a;if(a==='no')endJob();if(a==='yes'&&job){if(!folk.length)return say('Sərnişin hələ yüklənir…');job.step='pick';job.at=dist+job.to;job.zerbe=zerbe;job.who=folk[R()*folk.length|0];job.man=job.who.clone();job.man.rotation.y=-Math.PI/2;scene.add(job.man)}};
const frame0=frame;let last_=performance.now();frame=()=>{const n=performance.now(),dt=Math.min((n-last_)/1000,.05);last_=n;radar(dt);taxi(dt);online(dt);frame0()};
sel=CARS.findIndex(c=>c[0]==='VAZ 2110');build();
if(q_){mode_(true);$('code').value=q_;enter(q_)}

// ---- Versiya 2: tas düyməsi sürüş zamanı həmişə görünür, cərimə cədvəli menyuda
document.body.insertAdjacentHTML('beforeend','<button id="tasbtn" style="position:fixed;right:8px;top:8px;z-index:5;display:none;background:#38d977;color:#04140b;border:0;border-radius:8px;padding:10px 12px;font:bold 14px system-ui"></button>');
$('tasbtn').onclick=()=>{$('tasbtn').blur();if(tas>0||halted)return;if(bal<TAS)return say('Tas üçün '+TAS+' AZN lazımdır, balans: '+bal+' AZN');
 money(-TAS);tas=420;if(chase){copReset();nextPost=dist+1600;yarisCeza=0}say('Tas alındı. 7 dəqiqə DYP sizi saxlamayacaq.')};
setInterval(()=>{const b=$('tasbtn');b.style.display=menu||halted||cop_()?'none':'block';
 b.textContent=tas>0?'🤝 '+(tas/60|0)+':'+String(tas%60|0).padStart(2,'0'):'🤝 '+TAS+'₼';b.style.opacity=tas>0||bal>=TAS?1:.6},250);
$('net').insertAdjacentHTML('beforebegin',`<details style="margin-bottom:8px"><summary><b>Versiya 4</b> · İXM cərimələri (limit 80)</summary><div style="max-height:180px;overflow:auto;font-size:12px">${[['Sürət həddini aşma',10,'90–100 km/saat'],['Sürət həddini aşma',50,'101–120 km/saat'],['Sürət həddini aşma',200,'121–140 km/saat'],['Sürət həddini aşma',300,'141+ km/saat'],['Avtoxuliqanlıq',500],['Sürət yarışı',500,'140 km/saatdan yuxarı: 2000 AZN'],['Gecə işıqsız sürmək',30],['Spiçka (sürətli miqat)',30],['Saxta (lipa) nömrə',100],['Konstruksiya dəyişikliyi (peredok)',150],['Fifa siqnalından istifadə',500],['Polisə tabe olmama',200],['Polis maşını ilə toqquşma',100]].map(w=>{const m=maddeTap(w);return `<p style="margin:6px 0"><b>${m[0]}</b> · ${w[0]}${w[2]?' ('+w[2]+')':''}: ${w[1]} AZN<br>Tələb: ${m[1]}</p>`}).join('')}<p>Tas: 800 AZN, 7 dəqiqə</p></div></details>`);

// ---- 2 təkər: T açır / bağlayır. Qalxma mexanizmi əvvəlki kimidir (sol, sol, sağ və ya sağ, sağ, sol)
let iki=false;
function ikiTeker(v){iki=v;taps=[];if(!v)stunt=0;const b=$('t2');b.style.borderColor=v?'#ffd35a':'#6f8bc0'}
$('lt').parentElement.style.width='auto';
$('lt').insertAdjacentHTML('afterend','<button id="t2" aria-label="2 təkər">2🛞</button>');
$('t2').onclick=()=>{$('t2').blur();ikiTeker(!iki)};
addEventListener('keydown',e=>{if(e.code==='KeyT'&&!e.repeat&&!menu&&!(e.target.closest&&e.target.closest('input,select')))ikiTeker(!iki)});
const tap0=tap;tap=k=>{if(iki)tap0(k)};
$('go').addEventListener('click',()=>{ikiTeker(false);yarisCeza=0});

// ---- Kamaz mağazada yoxdur, yolda trafik kimi gedir
{const i=MODELS.findIndex(m=>m.file==='kamaz.js'),M=MODELS[i],h=M.len/2,trucks=[traffic[7],traffic[9]];
trucks.forEach(c=>{c.truck=true});
const s=document.createElement('script');s.src=M.file;s.onload=()=>loadGLB(M.file,sc=>{const D=bake(sc,M);
 for(const c of trucks){[...c.children].forEach(o=>{if(!c.b.includes(o))c.remove(o)});const b=D.body.clone(),axles=D.axles.map(a=>a.clone());c.add(b,...axles);c.wheels=axles;c.ext=h-2.3;
  b.traverse(m=>{const t=m.material;if(m.isMesh&&t.map){t.metalness=.25;t.roughness=.55;t.metalnessMap=t.roughnessMap=t.aoMap=t.normalMap=null}});
  c.b.forEach((g,k)=>g.children.forEach(l=>{l.position.x=k?1.15:-1.15;l.position.z=l.position.z<0?-h:h}));
  for(const x of[-.8,.8]){const t=new T.Mesh(new T.BoxGeometry(.3,.12,.05),c.tail);t.position.set(x,.95,h);c.add(t)}
  const pl=plateTex();pl.set(c.num);addPlates(c,pl,[.9,-h,.9,h])}},()=>{});
document.head.append(s)}

// ---- QAİ-dən 2 dəfə qaçandan sonra dəstək gəlir və yolu bağlayır
let qacis=0,wasWanted=false,bTimer=0;const help=[],block=[];
const polis=()=>{const c=cop.clone();c.children.filter(o=>o.userData.officer).forEach(o=>c.remove(o));c.lamps=c.children.filter(o=>o.isMesh&&Math.abs(o.position.y-1.62)<.01);c.visible=false;scene.add(c);return c};
const cops0=cops;cops=()=>[...cops0(),...help.filter(c=>c.visible)];
const flee0=flee;flee=()=>{const was=halted;flee0();if(was&&!halted&&chase)qacis++};
function sakit(){qacis=0;dagit()}
const finish0=finish;finish=t=>{finish0(t);sakit();yarisCeza=0};const impound0=impound;impound=(a,b)=>{sakit();yarisCeza=0;impound0(a,b)};
function yolAc(){if(!block.some(c=>c.visible))return;block.forEach(c=>c.visible=false);
 traffic.forEach((c,i)=>{if(c.ctrl&&c.hidden_){c.ctrl=c.hidden_=false;c.visible=true;c.position.set(lanes[i%4],0,-150-i*22);c.lane=c.position.x;c.want=null;c.v=55;c.hit=false;c.pz=c.position.z}})}
function dagit(){help.forEach(c=>c.visible=false);yolAc();bTimer=0}
function yolBagla(){const full=qacis>=3,gap=full?-1:R()*4|0;
 lanes.forEach((x,i)=>{const c=block[i]||(block[i]=polis());if(i===gap){c.visible=false;return}c.visible=true;c.position.set(x*1.05,0,-280);c.rotation.set(0,Math.PI/2,0)});
 say(full?'DYP yolu tam bağladı! Saxla!':'DYP qabaqda yolu bağlayıb! Boş zolağı tap!')}
function destek(dt){if(wanted&&!wasWanted)qacis++;wasWanted=wanted;
 if(menu||cop_()||!cop.dressed){dagit();if(menu)qacis=0;return}
 if(halted)return;
 if(!chase){dagit();return}
 if(qacis<2)return;
 const n=Math.min(3,qacis),blink=clock.elapsedTime*6%1<.5,move=speed/3.6*dt;
 for(let i=0;i<n;i++){const c=help[i]||(help[i]=polis()),p=c.position,goal=10+i*7;
  if(!c.visible){c.visible=true;p.set(lanes[(i+1)%4],0,45+i*12);if(!i)say('DYP dəstək çağırdı: '+n+' patrul arxanızca!')}
  const free=x=>!traffic.some(q=>q.visible&&Math.abs(q.position.x-x)<2.1&&Math.abs(q.position.z-p.z)<8)&&!help.some(q=>q!==c&&q.visible&&Math.abs(q.position.x-x)<2&&Math.abs(q.position.z-p.z)<6)&&!(Math.abs(cop.position.x-x)<2&&Math.abs(cop.position.z-p.z)<6);
  const wish=Math.max(-6.6,Math.min(6.6,me.position.x+[-1.8,1.8,0][i])),tx=free(wish)?wish:lanes.filter(free).sort((a,b)=>Math.abs(a-p.x)-Math.abs(b-p.x))[0]??p.x;
  const dx=Math.sign(tx-p.x)*Math.min(Math.abs(tx-p.x),3*dt);p.x+=dx;c.rotation.y=-dx/Math.max(dt,.001)*.04;
  p.z=Math.max(goal,p.z-14*dt);
  c.lamps.forEach((l,k)=>l.visible=k?!blink:blink)}
 const up=block.filter(c=>c.visible);
 if(!up.length){if((bTimer+=dt)>8){bTimer=-10;yolBagla()}return}
 let z;for(const c of up){c.position.z+=move;z=c.position.z;c.lamps.forEach((l,k)=>l.visible=k?!blink:blink)}
 // yol bağlananda digər maşınlar oradan çəkilir
 traffic.forEach(c=>{if(!c.ctrl&&c.visible&&(c.position.z<-45||Math.abs(c.position.z-z)<15)){c.ctrl=c.hidden_=true;c.visible=false;c.position.set(40,0,200)}});
 if(z>25){yolAc();return}
 const hit=up.some(c=>Math.abs(c.position.x-me.position.x)<3&&Math.abs(c.position.z)<3.5),stopped=speed<8&&z>-30&&z<0;
 if(hit||stopped){if(hit){shake=.4;bang(.5)}yolAc();help.forEach(c=>c.visible=false);
  if(!why.some(w=>w[0]==='Polisə tabe olmama'))why.push(['Polisə tabe olmama',200]);
  cop.position.set(me.position.x,0,9);caught();st.cz=9;say('DYP sizi mühasirəyə aldı!')}}
const frame1=frame;let t1=performance.now();frame=()=>{const n=performance.now(),dt=Math.min((n-t1)/1000,.05);t1=n;destek(dt);frame1()};
