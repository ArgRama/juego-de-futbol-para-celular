// instalación, uso sin internet y vuelta de segundo plano
(()=>{
  const puesta=navigator.standalone===true||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
  const iphone=/iPhone|iPod|iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
  if('serviceWorker'in navigator){
    const habia=!!navigator.serviceWorker.controller;let nueva=false;
    // versión nueva lista: recarga solo en la portada, nunca en medio de la partida
    const aplica=()=>{if(nueva&&document.querySelector('.port')&&!document.querySelector('#instala')){nueva=false;location.reload()}};
    navigator.serviceWorker.addEventListener('controllerchange',()=>{if(habia){nueva=true;aplica()}});
    addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden){aplica();r.update().catch(()=>{})}})).catch(()=>{}));
  }
  if(puesta)navigator.storage?.persist?.().catch(()=>{});
  if(puesta&&iphone&&!/iPad/.test(navigator.userAgent)&&navigator.platform!=='MacIntel'){const h=document.documentElement;h.classList.add('puesta');h.style.setProperty('--largo',Math.max(screen.width,screen.height)+'px');dispatchEvent(new Event('resize'))}
  // iPhone corta el sonido al salir de la app: vuelve con el primer toque
  addEventListener('pointerdown',()=>{const c=typeof Son!=='undefined'&&Son.ctx;if(c&&c.state!=='running')c.resume().catch(()=>{})},{capture:true,passive:true});
  document.addEventListener('gesturestart',e=>e.preventDefault());
  // en Safari la partida se guarda aparte de la app instalada: conviene instalar antes de empezar
  if(iphone&&!puesta){const d=document.createElement('div');d.id='instala';d.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="insth"><h2 id="insth">Instalalo en tu iPhone</h2><ol><li>En Safari, tocá Compartir <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>. Si no lo ves, está en el menú de tres puntos.</li><li>Elegí “Agregar a inicio”.</li><li>Abrí Pibe de barrio desde el ícono.</li></ol><p class="chico">Hacelo antes de empezar: la partida de la app se guarda aparte de la de Safari.</p><button class="b cl" type="button">Jugar acá igual</button></div>';d.querySelector('button').onclick=()=>d.remove();document.getElementById('mundo').append(d)}
})();
