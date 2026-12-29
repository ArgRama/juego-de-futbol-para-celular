// historias: que todo enganche (continuaciones, promesas, efectos) y qué se ve en carreras enteras. node relatos.js [carreras]
const fs=require('fs'),d=__dirname+'/../pibe/js/';new Function('N',['datos','eventos','motor','mundo','historias','carrera','epoca','relatos'].map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')+`
const mal=[],ID=new Set(),K=new Set([...Object.keys(NOMFX),'si','no','rep','capi','devuelve','pareja','alta','reh','ag','qui','adu','riv','sep','les','reto','cer','idi']);
for(const e of EVENTOS){if(ID.has(e.id))mal.push('repetida '+e.id);ID.add(e.id)}
const ag={};for(const e of EVENTOS)for(const o of e.o)for(const f of[o.f,o.mf,o.rf])for(const k in f||{}){if(!K.has(k))mal.push(e.id+': efecto '+k);if(k==='ag'){(ag[f.ag[0]]??=[]).push(e.id);if(!ID.has(f.ag[0]))mal.push(e.id+' sigue en '+f.ag[0]+', que no existe')}if(k==='reto'&&!RETOS[f.reto])mal.push(e.id+': promesa '+f.reto)}
for(const e of EVENTOS){for(const o of e.o){if(!o.r)mal.push(e.id+' sin texto');if((o.p!==undefined)!==!!o.m)mal.push(e.id+': p sin m')}if(e.solo&&!ag[e.id]&&!/^(mo_|pr_|clas|cinta|repfalla|antes|cruzados)/.test(e.id))mal.push('nunca sale '+e.id)}
for(const i of EU_OK)if(!ID.has(i))mal.push('EU_OK '+i);
console.log('historias',EVENTOS.length,'| problemas',mal.length?mal:'ninguno');
const vio={},ret={},T=[],raro=new Set();let rep=0,tot=0;const av0=avisa;const cu0=cumplir;cumplir=(s,p)=>{const id=s.reto?.id,n=s.avisos.length;cu0(s,p);if(id&&!s.reto&&s.avisos[n]){const h=s.avisos[n].h;(ret[id]??=[0,0])[h==='No se pudo'?1:0]++;if(/[{}]|undefined|NaN/.test(s.avisos[n].t))raro.add(id)}};
for(let i=0;i<N;i++){const s=nuevo({nom:'a',puesto:pick(['extremo','nueve','enganche']),origen:pick(Object.keys(ORIGENES)),hincha:'racing',sueno:'boca',look:{},pts:{def:2,gam:2,pas:2,vel:2,fis:2,cab:2}});fichar(s,pick(ofertasIniciales(s)).club,0);crearDuo(s,{nom:'Tano B',puesto:'nueve',look:lookAzar()});const eu=i%3===0;let n=0;
 for(;;){const k=pendiente(s);if(k==='rep')elegirRep(s,pick(Object.keys(REPS)));if(pendiente(s)==='con')firmar(s,negoNueva(s));
  const antes={...s.vistos},e=sortearEvento(s);if(e){n++;tot++;if(antes[e.id]!==undefined)rep++;for(const x of[e.q,e.t,...e.o.map(o=>o.t)])if(/[{}]|undefined|NaN|tu ex club/.test(nombra(s,x)))raro.add(e.id+': '+nombra(s,x).slice(0,60));const r=resolver(s,e,ri(0,e.o.length-1));if(/[{}]|undefined|NaN/.test(r.txt+r.fx.join()))raro.add(e.id+' r');(vio[e.id]??=new Set()).add(i)}
  while(s.ratos>0){let id=s.en<42?'descanso':s.an<40?(enEuropa(s)?'llamar':'amigos'):s.pareja&&s.par<55?'pareja':pick(Object.keys(ATR));if(porqueNo(s,ACTS.find(a=>a.id===id)))id='descanso';hacer(s,id,1.1)}
  const P=prepararPartido(s);simPartido(s,P);terminarPartido(s,P);if(s.cita){const C=prepararCita(s);simPartido(s,C);terminarCita(s,C)}s.avisos=[];
  if(s.fin){const f=s.fin;if(f.fin)break;if(f.europa&&eu)cambiar(s,(f.oe??=ofertasEuropa(s))[0]);else if(f.libre)cambiar(s,f.of[0]);else seguir(s)}}T.push(n)}
console.log('por carrera',(T.reduce((a,b)=>a+b)/N).toFixed(0),'| repetidas',Math.round(rep/tot*100)+'%','| distintas vistas',Object.keys(vio).length,'de',EVENTOS.length);
console.log('nunca vistas:',EVENTOS.filter(e=>!vio[e.id]).map(e=>e.id).join(' ')||'ninguna');console.log('raras:',EVENTOS.filter(e=>vio[e.id]?.size<N*.02).map(e=>e.id+' '+vio[e.id].size).join(', '));
console.log('momentos:',Object.keys(vio).filter(k=>k.startsWith('mo_')).map(k=>k+' '+Math.round(vio[k].size/N*100)+'%').join(', '));
console.log('promesas cumplidas:',Object.entries(ret).map(([k,[a,b]])=>k+' '+a+'/'+(a+b)).join(', '));console.log('textos raros',[...raro]);`)(+process.argv[2]||120);
