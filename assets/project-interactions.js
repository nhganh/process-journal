// Mini folder Open state before navigation. Preserve ordinary links and modified clicks.
document.querySelectorAll('a.chapter-tile').forEach(tile=>tile.addEventListener('click',event=>{
 if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 if(document.documentElement.dataset.view==='reading'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 event.preventDefault();if(tile.classList.contains('is-opening'))return;
 tile.classList.add('is-opening');setTimeout(()=>{location.href=tile.href},260);
}));
