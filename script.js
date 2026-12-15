function openModal(title, image, meta=''){
 const modal=document.getElementById('modal'); if(!modal)return;
 modal.querySelector('[data-modal-title]').textContent=title;
 const img=modal.querySelector('[data-modal-image]');
 if(image){img.src=image;img.hidden=false}else{img.removeAttribute('src');img.hidden=true}
 modal.querySelector('[data-modal-meta]').textContent=meta;
 modal.querySelector('textarea').value='';
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');
 modal.querySelector('.close').focus();
}
function closeModal(){const m=document.getElementById('modal');if(m){m.classList.remove('open');m.setAttribute('aria-hidden','true')}}
document.addEventListener('click',e=>{if(e.target.matches('[data-open-modal]')){const b=e.target.closest('[data-open-modal]');openModal(b.dataset.title||'Untitled',b.dataset.image||'',b.dataset.meta||'')}if(e.target.matches('.close')||e.target.id==='modal')closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* ---- Notes page: accordion + filters ---- */
(function(){
 const list=document.getElementById('notes-list'); if(!list)return;
 const notes=[...list.querySelectorAll('.note')];
 const allChip=document.querySelector('[data-filter-all]');
 const chips=[...document.querySelectorAll('[data-filter-tag]')];
 const from=document.getElementById('date-from'), to=document.getElementById('date-to');
 const sort=document.getElementById('sort-order'), reset=document.getElementById('filter-reset');
 const count=document.getElementById('filter-count'), empty=document.getElementById('notes-empty');
 const active=new Set();
 function apply(){
  const f=from.value, t=to.value, dir=sort.value==='asc'?1:-1; let shown=0;
  notes.slice().sort((a,b)=>dir*(a.dataset.n-b.dataset.n)).forEach(n=>list.insertBefore(n,empty));
  notes.forEach(n=>{
   const d=n.dataset.date;
   const ok=(!active.size||active.has(n.dataset.tag))&&(!f||d>=f)&&(!t||d<=t);
   n.hidden=!ok; if(ok)shown++;
  });
  empty.hidden=shown>0;
  count.textContent='Showing '+shown+' of '+notes.length+' notes';
  allChip.classList.toggle('active',!active.size);
  chips.forEach(c=>{const on=active.has(c.dataset.filterTag);c.classList.toggle('active',on);c.setAttribute('aria-pressed',on)});
 }
 chips.forEach(c=>c.addEventListener('click',()=>{const k=c.dataset.filterTag;active.has(k)?active.delete(k):active.add(k);apply()}));
 allChip.addEventListener('click',()=>{active.clear();apply()});
 [from,to,sort].forEach(el=>el.addEventListener('input',apply));
 reset.addEventListener('click',()=>{active.clear();from.value='';to.value='';sort.value='desc';apply()});
 list.addEventListener('click',e=>{
  const h=e.target.closest('.note-head'); if(!h)return;
  const open=h.getAttribute('aria-expanded')==='true';
  h.setAttribute('aria-expanded',String(!open));
  document.getElementById(h.getAttribute('aria-controls')).hidden=open;
  h.parentElement.classList.toggle('open',!open);
  h.querySelector('.note-chev').textContent=open?'+':'–';
 });
 apply();
})();

/* ---- Scale collage notes to fit their container ---- */
(function(){
 document.querySelectorAll('.collage-wrap').forEach(function(wrap){
  const c=wrap.firstElementChild;
  function fit(){
   const w=wrap.clientWidth; if(!w)return;
   const k=Math.min(1,w/c.offsetWidth);
   c.style.transform='scale('+k+')';
   wrap.style.height=Math.ceil(c.offsetHeight*k)+'px';
  }
  if(window.ResizeObserver)new ResizeObserver(fit).observe(wrap);
  window.addEventListener('resize',fit);
  fit();
 });
})();
