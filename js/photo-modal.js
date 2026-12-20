(() => {
  "use strict";
  const app = window.MajaJara ||= {};
  const { photos } = app;
  function initPhotoModal() {
    const dialog=document.querySelector('#photo-dialog');
    const title=document.querySelector('#photo-title');
    const frame=document.querySelector('#photo-frame');
    const img=document.querySelector('#photo-image');
    const caption=document.querySelector('#photo-caption');
    const source=document.querySelector('#photo-source');
    const prev=document.querySelector('#photo-prev');
    const next=document.querySelector('#photo-next');
    const count=document.querySelector('#photo-count');
    let current=0, opener=null;
    function show(index) {
      if(index<0||index>=photos.length)return;
      current=index;
      const photo=photos[index], url='assets/steps/'+photo.file;
      title.textContent=photo.title;caption.textContent=photo.caption;
      frame.classList.toggle('generated-panel',!!photo.generated);
      frame.style.backgroundImage=photo.generated?`url("${url}")`:'none';
      frame.style.backgroundPosition=photo.position||"center";
      if(photo.generated){frame.setAttribute('role','img');frame.setAttribute('aria-label',photo.alt);img.removeAttribute('src');}
      else{frame.removeAttribute('role');frame.removeAttribute('aria-label');img.src=url;img.alt=photo.alt;}
      source.textContent=photo.url?'Źródło: '+photo.source:'';
      source.style.display=photo.url?'':'none';
      if(photo.url)source.href=photo.url;else source.removeAttribute('href');
      prev.disabled=index===0;next.disabled=index===photos.length-1;
      count.textContent=`${index+1} / ${photos.length}`;
    }
    document.addEventListener('click',e=>{
      const trigger=e.target.closest('[data-photo]');
      if(!trigger)return;
      const index=photos.findIndex(photo=>photo.id===trigger.dataset.photo);
      if(index<0)return;
      opener=trigger;show(index);dialog.showModal();
      document.querySelector('#photo-close').focus();
    });
    document.querySelector('#photo-close').addEventListener('click',()=>dialog.close());
    prev.addEventListener('click',()=>show(current-1));
    next.addEventListener('click',()=>show(current+1));
    dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1);}if(e.key==='ArrowRight'){e.preventDefault();show(current+1);}});
    dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
    dialog.addEventListener('close',()=>opener?.focus());
  }
  Object.assign(app, { initPhotoModal });
})();
