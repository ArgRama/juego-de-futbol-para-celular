const fs=require('fs'),d=__dirname+'/../pibe/js/';
const src=(['datos','eventos','motor','mundo','historias','carrera','epoca','relatos'].filter(f=>fs.existsSync(d+f+'.js')).map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')).replace(/const CRECE=[0-9.]+/,'const CRECE='+process.argv[4]);
const TASA=process.argv[6]||'s=>.37',ED={};new Function('TASA','ED',src+`
autoJugada=(s,p)=>{const x=(eval(TASA))(media(s),p.lvl);(ED[s.edad]??=[0,0,0,0]);const E=ED[s.edad];E[0]++;const u=Math.random();if(u<x){E[1]++;return Math.random()<.74?'gol':'as'}return u<x+.24?'atajada':'pierde'};const tp0=terminarPartido;terminarPartido=(s,p)=>{tp0(s,p);const E=(ED[s.edad]??=[0,0,0,0]);E.m=(E.m||0)+media(s);E.n=(E.n||0)+1;E.cf=(E.cf||0)+s.cf;E.cat=(E.cat||0)+s.cat;if(p.nota)E.no=(E.no||0)+p.nota,E.nn=(E.nn||0)+1;E.t=(E.t||0)+(p.rol.r==='tit')};

function bot(q,skill){ // q=calidad de decisiones
 const p=pick(['extremo','nueve','enganche']);
 const s=nuevo({nom:'a',puesto:p,origen:pick(Object.keys(ORIGENES)),hincha:'boca',sueno:'river',look:{},pts:{def:2,gam:2,pas:2,vel:2,fis:2,cab:2}});
 const of=pick(ofertasIniciales(s));fichar(s,of.club,0);crearDuo(s,{nom:'Tano B',puesto:'nueve',look:lookAzar()});let citas=0;let eur=0,ce=0;const T0=()=>{const k=pendiente(s);if(k==='rep')elegirRep(s,pick(Object.keys(REPS)));if(pendiente(s)==='con'){const n=negoNueva(s);for(let i=0;i<4;i++)pedir(s,n,pick(['plata','prima','clausula']));firmar(s,n)}revisaAlbum(s);if(enEuropa(s))s.fe=(s.fe||0)+1;for(const k of['en','an','cf','fam','ami','ves','hin','pl'])if(!Number.isFinite(s[k]))throw Error('NaN '+k)};let clubs=1,deb=0,rl={tit:0,sup:0,afu:0,les:0,sus:0};
 for(;;){
  T0();const e=sortearEvento(s);if(e)resolver(s,e,ri(0,e.o.length-1));
  while(s.ratos>0){
   let id;
   if(Math.random()<q){
    if(s.en<42)id='descanso';else if(enEscuela(s)&&s.esc<45)id='escuela';else if(s.fam<35)id='familia';else if(s.an<42||s.ami<22)id='amigos';
    else{const w=PUESTOS[p].w;id=Object.keys(w).sort((a,b)=>w[b]*ganancia(s,b)-w[a]*ganancia(s,a))[0]}
   }else id=pick(ACTS.filter(a=>actDisp(s,a))).id;
   const a=ACTS.find(a=>a.id===id);if(porqueNo(s,a))id='descanso';
   hacer(s,id,id in ATR?pick([.6,1,1,1.4]):1);
  }
  const P=prepararPartido(s);rl[P.rol.r]++;const sv=P.lvl;P.lvl-=skill;simPartido(s,P);P.lvl=sv;terminarPartido(s,P);
  if(s.tot.pjP&&!deb)deb=s.edad;if(s.cita){citas++;const C=prepararCita(s);C.lvl-=skill;simPartido(s,C);C.lvl+=skill;terminarCita(s,C)}s.avisos=[];s.nc=citas;
  if(s.fin){const f=s.fin;if(f.fin)return{s,clubs,deb,rl};
   if(f.europa&&process.argv[5]){eur++;cambiar(s,f.oe[0])}else if(f.libre){clubs++;cambiar(s,f.of[0])}else if(f.of[0]&&f.of[0].club==='river'){clubs++;cambiar(s,f.of[0])}else seguir(s)}
 }}
const[Q,K,C]=process.argv.slice(2).map(Number);for(const[q,k]of[[Q,K]]){const N=60,r=Array.from({length:N},()=>bot(q,k));
 const pc=f=>Math.round(100*r.filter(f).length/N)+'%',av=f=>(r.reduce((t,x)=>t+f(x),0)/N).toFixed(1);
 const D=r.filter(x=>x.deb);
 console.log('q',q,'skill',k,'debut',pc(x=>x.deb),'edad deb',(D.reduce((t,x)=>t+x.deb,0)/D.length).toFixed(1),'P100',pc(x=>x.s.tot.pjP>100),'edadfin',av(x=>x.s.edad),'media',av(x=>media(x.s)),'goles',av(x=>x.s.tot.g),'metas:',['sueno','campeon','idolo','casa','seleccion','secundario','duo','debutduo','goleador','copa','libertadores','capitan','europa','ligaeu','champions','volver'].map(m=>m+pc(x=>x.s.metas[m])).join(' '),'riv deb antes',pc(x=>x.s.riv.deb>0&&(!x.deb||x.s.riv.deb<x.deb)),'riv deb',pc(x=>x.s.riv.deb>0),'figus',av(x=>Object.keys(x.s.alb).length),'fechas eu',av(x=>x.s.fe||0),'plata',Math.round(av(x=>x.s.pl)/1000)+'M','hist',av(x=>Object.keys(x.s.vistos).length),'citas',av(x=>x.s.nc),'sel',av(x=>x.s.sel.pj),'duo g',av(x=>x.s.duo.tot.g),'am',av(x=>x.s.duo.am),'rol',['tit','sup','afu','les','sus'].map(m=>av(x=>x.rl[m])).join('/'))}
for(const e in ED)if(e<24||e%4==0){const E=ED[e];console.log(e,'media',(E.m/E.n).toFixed(0),'cat',(E.cat/E.n).toFixed(1),'éxito',(E[1]/E[0]*100).toFixed(0)+'%','nota',(E.no/E.nn).toFixed(2),'confianza',(E.cf/E.n).toFixed(0),'titular',(E.t/E.n*100).toFixed(0)+'%')}
`)(TASA,ED);
