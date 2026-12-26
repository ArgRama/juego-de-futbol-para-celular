// bot por turnos: decide razonable pero no perfecto. modo 'malo' elige casi al azar
const {chromium}=require('playwright');const [,,ps,at,lvl,modo='medio']=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:844,height:390}});const er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,250)));
await p.goto('file://'+__dirname+'/../pibe/index.html');
const r=await p.evaluate(async([ps,at,lvl,modo])=>{Son.on=false;document.querySelector('#app').innerHTML='<section class="part"><canvas id="cv"></canvas></section>';const DUO={apodo:'Tano',num:7,q:40,m:at+2,look:{piel:PIEL[2],pelo:PELO[1],peinado:'corto'}},EQ=modo==='habs'?['cano','ritmo','rosca']:[];const E=new Escena(document.querySelector('#cv'));E.viva=false;const su=E.suelta.bind(E);E.suelta=(...z)=>{window.RB=(window.RB||0)+1;su(...z)};E.vestir(CLUB.boca,CLUB.river,{look:{piel:PIEL[1],pelo:PELO[0],botin:'#fff'},num:9,apodo:'a',nom:'a'},true,{duo:DUO,eq:EQ});
 const o0=0;window.ST=[0,0,0];const a={def:at,gam:at,pas:at,vel:at,fis:at,cab:at},out={},T0=performance.now();let dur=0,N=0,turnos=0;const R=Math.random,H=Math.hypot;
 const CTX=modo==='cerrado'?{cerrado:1}:modo==='abierto'?{abierto:1}:modo==='cansado'?{en:15}:{};const hace=()=>{const J=E.J,b=E.b;if(!J||J.fin)return;if(J.duelo&&!J.pausa){const Q=J.duelo;if(modo==='am'){Q.er??=(R()+R()+R()-1.5)*.066+.006;if(Q.tap===undefined&&Q.t>=Q.T*.8+Q.er){E.amaga();ST[Q.ok]++}}return}if(J.barra){const e=(R()-.5)*(modo==='malo'?.7:.34);if(Math.abs(J.barra.x-.5-e)<.05)E.tocaBarra();return}if(!J.pausa)return;turnos++;
  const d=H(b.x,b.y),far=-(Math.sign(E.arq.y)||1),tiro=()=>E.accion({tipo:'tiro',y:(modo==='malo'?(R()-.5)*7:far*2.5)+(R()-.5)*.8,z:.4+R()*1.5,cur:0});
  if(J.cor){const l=E.libres();return E.accion({tipo:'pase',m:l[0],alto:true})}if(E.quieta||J.volea&&d<17)return tiro();
  const pr=modo==='malo'?R():d<9?.95:d<14?.55:d<19?.12:.02;if(R()<pr*(modo==='malo'?.3:1))return tiro();
  const m=E.libres().filter(q=>!E.adelantado(q))[0];if(m&&R()<(modo==='malo'?.35:E.presion(J.due)<2?.45:.2))return E.accion({tipo:'pase',m});
  let best,bv=-99;for(let i=0;i<(modo==='malo'?1:12);i++){const an=R()*6.28,x=b.x+Math.cos(an)*5,y=b.y+Math.sin(an)*5;if(x>-1||Math.abs(y)>30)continue;const w=Math.min(...E.ents.filter(e=>e.k==='su'&&!(e.caido>0)).map(e=>Math.min(H(e.x-x,e.y-y),H(e.x-(b.x+x)/2,e.y-(b.y+y)/2)+.5)));const v=Math.min(4,w)*1.1-H(x+4,y)*.42;if(v>bv){bv=v;best=[x,y]}}
  E.accion({tipo:'corre',pts:[best||[b.x-2,b.y]]})};
 while(N<500&&performance.now()-T0<20000){const x=R();let r='falta',o={tipo:x<.05?'penal':x<.13?'libre':x<.25?'centro':x<.35?'mano':x<.43?'corner':'abierta',...CTX};
  for(let v=0;r==='falta'&&v<4;v++){r=null;E.jugar({puesto:ps,lvl,a,en:80,ves:50,...o}).then(z=>r=z);let t=0;while(E.J&&t<60){E.paso(1/60);t+=1/60;hace()}await 0;await 0;dur+=t;if(!r)r='COLGADA';if(r==='falta')o={tipo:E.b.x>-16.5?'penal':'libre',x:Math.min(-18,E.b.x),y:cl(E.b.y,-13,13)||1};const k=o.tipo;out['_'+k]=(out['_'+k]||0)+1;if(r==='gol'||r==='as')out['ok_'+k]=(out['ok_'+k]||0)+1}
  out[r]=(out[r]||0)+1;N++}
 return{ST,reb:window.RB||0,N,exito:((out.gol||0)+(out.as||0))/N,seg:(dur/N).toFixed(1),tur:(turnos/N).toFixed(1),out}},[ps,+at,+lvl,modo]);
console.log(ps,at,lvl,modo,JSON.stringify(r),er);await b.close()})().catch(e=>console.log('FALLO',e.message.slice(0,400)))
