(function(){
  var de=document.documentElement, reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd=document.querySelector('.hdr'), jb=document.querySelector('.jsel');
  function hh(){ return (hd?hd.getBoundingClientRect().height:0)+(jb?jb.getBoundingClientRect().height:0); }
  function setVar(){ if(hd) de.style.setProperty('--hh',hd.getBoundingClientRect().height+'px'); }
  setVar(); window.addEventListener('resize',setVar);
  /* products page: highlight the product line in view (left contents on desktop, dropdown on phones) */
  var toc=[].slice.call(document.querySelectorAll('.toc a[href^="#"]')), sel=document.getElementById('psel');
  var cards=[].slice.call(document.querySelectorAll('.pcard'));
  if(toc.length||cards.length){ var secs=toc.map(function(c){return document.getElementById(c.getAttribute('href').slice(1));}), cur=-2, curj=-2;
    var pick=function(list,y){ var k=0; list.forEach(function(s,i){ if(s&&s.getBoundingClientRect().top<=y) k=i; }); return k; };
    var onScroll=function(){ var y=hh()+60, k=pick(secs,y), j=pick(cards,y);
      if(k!==cur){ cur=k; toc.forEach(function(c,i){ c.classList.toggle('on',i===k); }); }
      if(j!==curj){ curj=j; if(sel&&cards[j]) sel.value=cards[j].id; } };
    window.addEventListener('scroll',onScroll,{passive:true}); window.addEventListener('resize',onScroll); onScroll();
    if(sel) sel.addEventListener('change',function(){ var el=document.getElementById(sel.value); if(el){ scrollToY(absTop(el)-hh()-16); try{history.replaceState(null,'','#'+sel.value);}catch(_){} } }); }
  /* header products dropdown: close after a choice until the pointer leaves */
  [].forEach.call(document.querySelectorAll('.dd'),function(d){ d.addEventListener('click',function(e){ if(e.target.closest('.ddp')){ d.classList.add('shut'); if(document.activeElement) document.activeElement.blur(); } }); d.addEventListener('mouseleave',function(){ d.classList.remove('shut'); }); });
  /* mobile menu: product and service lists open on tap */
  [].forEach.call(document.querySelectorAll('#rt-menu .mtog'),function(b){ b.addEventListener('click',function(){ b.setAttribute('aria-expanded', b.getAttribute('aria-expanded')==='true'?'false':'true'); }); });
  /* mobile side menu, 0.8s */
  var menu=document.getElementById('rt-menu');
  function setMenu(o){ if(!menu) return; menu.classList.toggle('rt-open',!!o); document.querySelectorAll('[data-action="open-menu"]').forEach(function(b){b.setAttribute('aria-expanded',o?'true':'false');}); document.body.style.overflow=o?'hidden':''; }
  document.addEventListener('click',function(e){ var t=e.target.closest('[data-action]'); if(!t) return; var a=t.getAttribute('data-action'); if(a==='open-menu') setMenu(true); if(a==='close-menu') setMenu(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') setMenu(false); });
  /* in-page scrolling: 1.2s, slow-fast-slow; stops below the sticky header */
  var raf=0;
  function ease(t){ return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; }
  function scrollToY(y){ var s=window.pageYOffset, max=de.scrollHeight-window.innerHeight, end=Math.max(0,Math.min(y,max)), d=end-s, t0=null; cancelAnimationFrame(raf);
    if(reduce||Math.abs(d)<2){ window.scrollTo(0,end); return; }
    function step(ts){ if(t0===null) t0=ts; var k=Math.min(1,(ts-t0)/1200); window.scrollTo(0,s+d*ease(k)); if(k<1) raf=requestAnimationFrame(step); } raf=requestAnimationFrame(step); }
  ['wheel','touchstart','keydown'].forEach(function(ev){ window.addEventListener(ev,function(){ cancelAnimationFrame(raf); },{passive:true}); });
  function absTop(n){ var t=0; while(n){ t+=n.offsetTop; n=n.offsetParent; } return t; }
  /* where a jump lands: sections marked data-center sit in the middle of the screen below the header; taller ones start just under it */
  function spot(el){ var top=absTop(el)-hh(); if(!el.hasAttribute('data-center')) return top-16;
    var room=window.innerHeight-hh(), h=el.offsetHeight, w=el.firstElementChild;
    if(h<=room) return top-Math.round((room-h)/2);
    if(w){ var cs=getComputedStyle(w), pt=parseFloat(cs.paddingTop)||0, ch=w.offsetHeight-pt-(parseFloat(cs.paddingBottom)||0);
      return absTop(w)+pt-hh()-(ch<=room-32?Math.round((room-ch)/2):24); }
    return top; }
  var hc=location.hash&&/^#[\w-]+$/.test(location.hash)&&document.getElementById(location.hash.slice(1));
  if(hc&&hc.hasAttribute('data-center')){ var land=function(){ window.scrollTo(0,Math.max(0,spot(hc))); };
    land(); requestAnimationFrame(land); window.addEventListener('load',land); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(land); }
  window.addEventListener('hashchange',function(){ var t=location.hash&&/^#[\w-]+$/.test(location.hash)&&document.getElementById(location.hash.slice(1)); if(t&&t.hasAttribute('data-center')) window.scrollTo(0,Math.max(0,spot(t))); });
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest('a[href*="#"]'); if(!a) return;
    var u=new URL(a.getAttribute('href'),location.href);
    if(u.pathname!==location.pathname||!u.hash) return;
    var el=document.getElementById(decodeURIComponent(u.hash.slice(1))); if(!el) return;
    e.preventDefault(); setMenu(false); scrollToY(spot(el));
    try{ history.pushState(null,'',u.hash); }catch(_){}
  });
  /* language switch keeps the reader's place */
  var main=document.querySelector('main');
  function blocks(){ return main?[].filter.call(main.children,function(n){return n.offsetHeight>0;}):[]; }
  document.querySelectorAll('a[data-lang]').forEach(function(a){
    a.addEventListener('click',function(e){
      if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey) return;
      var ref=window.pageYOffset+hh(), bs=blocks(), i=0;
      for(var k=0;k<bs.length;k++){ if(absTop(bs[k])<=ref+1) i=k; }
      var b=bs[i], f=b?Math.max(0,Math.min(999,Math.round((ref-absTop(b))/Math.max(1,b.offsetHeight)*1000))):0;
      e.preventDefault();
      var url=a.getAttribute('href').split('#')[0]+(window.pageYOffset>40?'#pos-'+i+'-'+f:'');
      if(reduce){ location.href=url; return; }
      de.classList.add('rt-leaving'); setTimeout(function(){ location.href=url; },600);
    });
  });
  window.addEventListener('pageshow',function(){ de.classList.remove('rt-leaving'); });
  var m=/^#pos-(\d+)-(\d+)$/.exec(location.hash);
  if(m){ var go=function(){ var bs=blocks(), b=bs[Math.min(+m[1],bs.length-1)]; if(b) window.scrollTo(0,Math.max(0,absTop(b)+b.offsetHeight*(+m[2]/1000)-hh())); };
    go(); requestAnimationFrame(go); window.addEventListener('load',go);
    try{ history.replaceState(null,'',location.pathname+location.search); }catch(_){} }
})();

/* quote form: carry the part number typed on the home page */
(function(){
  var t=document.querySelector('textarea[name="part"]'); if(!t||t.value) return;
  try{ var v=new URLSearchParams(location.search).get('part'); if(v) t.value=v.slice(0,200); }catch(_){}
})();

/* products page on phones: cards collapsed to photo + name, tap to expand */
(function(){
  if(!document.querySelector('aside.toc')||!window.matchMedia('(max-width:640px)').matches) return;
  var zh=(document.documentElement.lang||'').indexOf('zh')===0, open=zh?'查看详情':'Show details', shut=zh?'收起':'Hide details';
  [].forEach.call(document.querySelectorAll('article.pcard'),function(c){
    var h=c.querySelector('.ptxt h3'); if(!h) return;
    var b=document.createElement('button'); b.type='button'; b.className='pctog'; b.setAttribute('aria-expanded','false'); b.textContent=open;
    (h.closest('.ph')||h).insertAdjacentElement('afterend',b); c.classList.add('pc-col');
    b.addEventListener('click',function(){ var o=c.classList.toggle('pc-col'); b.setAttribute('aria-expanded',o?'false':'true'); b.textContent=o?open:shut; });
  });
  var t=location.hash&&document.getElementById(location.hash.slice(1));
  if(t&&t.classList.contains('pcard')){ t.classList.remove('pc-col'); var bb=t.querySelector('.pctog'); if(bb){bb.setAttribute('aria-expanded','true');bb.textContent=shut;} }
})();

/* Visitor statistics (Cloudflare Web Analytics, cookie-free).
   CF_TOKEN is the public site token from the Cloudflare Web Analytics dashboard; set it to '' to turn statistics off. */
(function(){
  var CF_TOKEN='bae181cae2cf48339015ad6cc535554c';
  if(!CF_TOKEN) return;
  var s=document.createElement('script'); s.type='module';
  s.src='https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon',JSON.stringify({token:CF_TOKEN}));
  document.head.appendChild(s);
})();
