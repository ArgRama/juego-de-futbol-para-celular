const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const R=__dirname+'/web';execSync(`rm -rf ${R} && mkdir -p ${R} && cp -r ${__dirname}/../app-iphone/pibe-de-barrio ${R}/pibe`);
const T={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',woff2:'font/woff2',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,r)=>{let u=decodeURI(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';try{const b=fs.readFileSync(R+u);r.writeHead(200,{'content-type':T[u.split('.').pop()]||'text/plain'});r.end(b)}catch(e){r.writeHead(404);r.end()}}).listen(8123);
(async()=>{const b=await chromium.launch();const U='http://localhost:8123/pibe/';const er=[],fuera=[];
const abre=async(d,sa)=>{const c=await b.newContext({...devices[d],serviceWorkers:'allow'});if(sa)await c.addInitScript(()=>Object.defineProperty(navigator,'standalone',{value:true}));const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>er.push(d+' '+e.message));p.on('requestfailed',q=>er.push('fallo '+q.url()));p.on('request',q=>{if(!q.url().startsWith(U)&&!q.url().startsWith('data:'))fuera.push(q.url())});await p.goto(U);await p.waitForTimeout(700);return[c,p]};
{const[c,p]=await abre('iPhone 13');await p.screenshot({path:__dirname+'/v2/ia.png'});await p.click('#instala button');console.log('cartel cierra',!(await p.$('#instala')));await c.close()}
{const[c,p]=await abre('iPhone SE landscape');await p.screenshot({path:__dirname+'/v2/ib.png'});console.log('SE desborde',await p.evaluate(()=>{const i=document.querySelector('#instala');return i.scrollHeight-i.clientHeight}));await c.close()}
const[c,p]=await abre('iPhone 13 landscape',1);console.log('sin cartel instalada',!(await p.$('#instala')));
await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(300);await c.setOffline(true);srv.close();srv.closeAllConnections();await p.reload();await p.waitForTimeout(500);
console.log('sin internet',await p.textContent('h1'),await p.evaluate(()=>[document.fonts.check('700 20px "Saira Condensed"'),document.fonts.check('500 16px Barlow'),[...document.fonts].map(f=>f.weight+f.status).join()]));
await p.evaluate(v=>{localStorage.pibe_v1=v},fs.readFileSync(__dirname+'/vieja.json','utf8'));await p.reload();await p.click('[data-a=seguir]');await p.waitForTimeout(300);for(let i=0;i<8;i++){const z=await p.$('#listo,#okv,[data-e]');if(!z)break;await z.click();await p.waitForTimeout(120)}await p.waitForTimeout(600);await p.screenshot({path:__dirname+'/v2/ic.png'});
// actualización
const h2=http.createServer(srv.listeners('request')[0]).listen(8123);await c.setOffline(false);fs.appendFileSync(R+'/pibe/js/datos.js','\nwindow.NUEVA=1;');fs.writeFileSync(R+'/pibe/sw.js',fs.readFileSync(R+'/pibe/sw.js','utf8').replace(/pibe-\w{10}/,'pibe-nueva12345'));
await p.reload();for(let i=0;i<12;i++){await p.waitForTimeout(500);const r=await p.evaluate(async()=>[window.NUEVA,(await caches.keys()).join(),!!localStorage.pibe_v1]).catch(()=>['recargando']);console.log(i,r.join(' '));if(r[0]===1)break}
const m=await (await c.newCDPSession(p)).send('Page.getAppManifest');console.log('manifest errores',m.errors.length);
{const[c2,q]=await abre('iPhone 13',1);await q.screenshot({path:__dirname+'/v2/id.png'});await c2.close()}
console.log('errores',er,'pedidos afuera',fuera);await b.close();h2.close();h2.closeAllConnections()})().catch(e=>{console.log('FALLO',e.message.slice(0,500),);process.exit(1)});
