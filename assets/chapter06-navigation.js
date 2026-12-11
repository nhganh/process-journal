(()=>{
const sidebar=document.querySelector('.cj-sidebar');
const target=document.getElementById('studio-content');
const params=new URLSearchParams(location.search);
const saved=params.get('studioScroll');
function restore(){if(!sidebar||!sidebar.clientHeight)return;if(saved!==null&&Number.isFinite(Number(saved)))sidebar.scrollTop=Math.max(0,Number(saved));const active=sidebar.querySelector('.pj120-subnav a[aria-current="page"]');if(active){const a=active.getBoundingClientRect(),b=sidebar.getBoundingClientRect();if(a.top<b.top)sidebar.scrollTop+=a.top-b.top-8;else if(a.bottom>b.bottom)sidebar.scrollTop+=a.bottom-b.bottom+8;}}
if(sidebar)sidebar.addEventListener('click',e=>{const a=e.target.closest('.pj120-subnav a');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const url=new URL(a.href);if(url.pathname===location.pathname){e.preventDefault();target?.scrollIntoView({behavior:'instant',block:'start'});return;}e.preventDefault();url.searchParams.set('studioScroll',Math.round(sidebar.scrollTop));location.href=url.href;});
function ready(){restore();if(location.hash==='#studio-content'&&target)target.scrollIntoView({behavior:'instant',block:'start'});}
window.addEventListener('pageshow',ready);if(document.fonts)document.fonts.ready.then(restore);
})();