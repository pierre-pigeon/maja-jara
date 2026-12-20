const DURATION=5*60*1000;
export function formatTime(ms) {
  const seconds=Math.ceil(Math.max(0,ms)/1000);
  return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
export function initTimer() {
  const clock=document.querySelector('#clock'), start=document.querySelector('#start'), reset=document.querySelector('#reset'), status=document.querySelector('#status'), dial=document.querySelector('#dial');
  let remaining=DURATION, deadline=0, interval=null;
  function draw() {
    clock.textContent=formatTime(remaining);
    dial.style.setProperty('--progress-percent',`${100*(1-remaining/DURATION)}%`);
  }
  function stop(){clearInterval(interval);interval=null;}
  function tick() {
    remaining=Math.max(0,deadline-Date.now());draw();
    if (remaining===0) {
      stop();start.textContent='Rozpocznij ponownie';
      status.textContent='Czas minął. Sprawdź, czy cały węgielek jest szarobiały.';
    }
  }
  start.addEventListener('click',()=>{
    if(interval!==null) {
      tick();stop();
      if(remaining>0){start.textContent='Wznów';status.textContent='Minutnik wstrzymany.';}
      return;
    }
    if(!remaining)remaining=DURATION;
    deadline=Date.now()+remaining;interval=setInterval(tick,200);
    start.textContent='Pauza';status.textContent='Trwa odliczanie.';draw();
  });
  reset.addEventListener('click',()=>{stop();remaining=DURATION;draw();start.textContent='Rozpocznij';status.textContent='Minutnik wyzerowany.';});
  document.addEventListener('visibilitychange',()=>{if(interval!==null)tick();});
  draw();
}
