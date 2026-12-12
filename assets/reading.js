(() => {
 const key='pj-journey';
 const page=()=>location.pathname+location.search;
 let source=history.state?.journey;
 try {
   const record=JSON.parse(sessionStorage.getItem(key));
   sessionStorage.removeItem(key);
   if(record?.to===page() && document.referrer && new URL(document.referrer).origin===location.origin && performance.getEntriesByType('navigation')[0]?.type==='navigate'){
     source=record;
     history.replaceState({...history.state,journey:source},'');
   }
 }catch{}
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]');
   if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.hasAttribute('download'))return;
   const url=new URL(a.href,location.href);
   if(!/^https?:$/.test(url.protocol))return;
   if(url.origin!==location.origin||/\.(pdf|png|webp|jpe?g|svg|mp3)$/i.test(url.pathname)){
     a.target='_blank';a.relList.add('noopener');return;
   }
   const to=url.pathname+url.search;
   if(to===page()||a.target==='_blank')return;
   try{
     history.replaceState({...history.state,readingY:scrollY},'');
     sessionStorage.setItem(key,JSON.stringify({to,from:location.href,depth:history.length}));
   }catch{}
 },true);
 if(source){
   const button=document.createElement('button');
   button.className='return-reading';button.type='button';
   const label=()=>button.textContent=document.documentElement.lang==='vi'?'← Đọc tiếp chỗ cũ':'← Back to reading';
   label();new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
   button.onclick=()=>{const distance=history.length-source.depth;history.go(distance>0?-distance:-1)};
   document.body.append(button);
 }
 window.addEventListener('pageshow',e=>{
   if(e.persisted||performance.getEntriesByType('navigation')[0]?.type!=='back_forward')return;
   const top=history.state?.readingY;
   if(Number.isFinite(top))requestAnimationFrame(()=>scrollTo({top,behavior:'instant'}));
 });
})();
