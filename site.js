/* AVOPAK concept — shared nav, footer, language and effects */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page=document.body.dataset.page||'home';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  window.esc=esc;

  /* nav + footer */
  var nav=document.createElement('nav');nav.id='nav';
  nav.innerHTML='<a class="logo" href="index.html" aria-label="AVOPAK"><img src="img/logo-word.webp" alt="AVOPAK" width="700" height="117"></a>'+
    '<div class="nav-links"><a href="index.html" data-t="navHome" data-p="home"></a><a href="productos.html" data-t="navProducts" data-p="productos"></a><a href="nosotros.html" data-t="navAbout" data-p="nosotros"></a><a href="avoloco.html" data-t="navBrands" data-p="avoloco"></a></div>'+
    '<div class="nav-r"><button class="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button><label class="lang"><select id="lang" aria-label="Language"><option value="es">ES · Español</option><option value="en">EN · English</option><option value="zh">中文</option></select></label><a class="btn btn-lime" href="contacto.html" style="padding:11px 20px;font-size:14px" data-t="quote"></a></div>';
  document.body.insertBefore(nav,document.body.firstChild);
  nav.querySelectorAll('[data-p]').forEach(function(a){if(a.dataset.p===page)a.classList.add('cur')});
  var mm=document.createElement('div');mm.className='mmenu';mm.id='mmenu';
  mm.innerHTML='<a href="index.html" data-t="navHome" data-p="home"></a><a href="productos.html" data-t="navProducts" data-p="productos"></a><a href="nosotros.html" data-t="navAbout" data-p="nosotros"></a><a href="avoloco.html" data-t="navBrands" data-p="avoloco"></a><a class="btn btn-lime" href="contacto.html" data-t="quote"></a>';
  nav.appendChild(mm);
  mm.querySelectorAll('[data-p]').forEach(function(a){if(a.dataset.p===page)a.classList.add('cur')});
  var bg=nav.querySelector('.burger');
  function setMenu(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o?'true':'false');}
  bg.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  mm.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
  var foot=document.createElement('footer');
  foot.innerHTML='<span data-t="rights"></span><span><a href="mailto:info@avo-pak.com" style="text-decoration:none">info@avo-pak.com</a></span><span class="mono" style="font-size:10px" data-t="certified"></span>';
  document.body.appendChild(foot);
  if(page!=='contacto'){var f=document.createElement('a');f.className='btn btn-lime float-cta';f.id='fcta';f.href='contacto.html';f.setAttribute('data-t','quote');document.body.appendChild(f);}

  /* language */
  function render(L){
    var D=window.T[L]||window.T.en,u=D.ui;document.documentElement.lang=L;
    document.querySelectorAll('[data-t]').forEach(function(el){var v=u[el.dataset.t];if(v!=null)el.textContent=v;});
    document.querySelectorAll('[data-ph]').forEach(function(el){var v=u[el.dataset.ph];if(v!=null)el.placeholder=v;});
    if(window.PAGE) window.PAGE(u,D,L);
    document.getElementById('lang').value=L;
    if(window.__obs) document.querySelectorAll('.reveal:not(.in)').forEach(function(el){window.__obs.observe(el)});
    tilt();
  }
  window.__render=function(){render(document.documentElement.lang)};
  var LANG=(function(){try{return localStorage.getItem('avopak-lang')||'en'}catch(e){return 'en'}})();
  window.__obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');window.__obs.unobserve(e.target);}})},{threshold:.12});
  document.getElementById('lang').addEventListener('change',function(e){try{localStorage.setItem('avopak-lang',e.target.value)}catch(_){} render(e.target.value);});

  /* tilt on booths (desktop) */
  function tilt(){
    if(reduce||!matchMedia('(hover:hover)').matches) return;
    document.querySelectorAll('.booth:not([data-tilt])').forEach(function(b){b.dataset.tilt=1;b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*14)+'deg)';});b.addEventListener('mouseleave',function(){b.style.transform='';});});
  }
  render(LANG);

  /* nav solid + floating CTA */
  var fc=document.getElementById('fcta');
  function onScroll(){var y=scrollY;nav.classList.toggle('solid',y>40||page!=='home');if(fc)fc.classList.toggle('show',y>innerHeight*.9&&y<document.body.scrollHeight-innerHeight*1.6);}
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* hero slides (home) */
  var imgs=[].slice.call(document.querySelectorAll('#slides img')),dots=[].slice.call(document.querySelectorAll('#dots i')),i=0;
  function prep(k){var im=imgs[k%imgs.length];if(im&&!im.getAttribute('srcset')&&im.dataset.srcset){im.setAttribute('srcset',im.dataset.srcset);im.src=im.dataset.srcset.split(' ')[0];}}
  if(imgs.length){prep(1);
    if(!reduce) setInterval(function(){if(document.hidden)return;var n=(i+1)%imgs.length;var go=function(){imgs[i].classList.remove('on');imgs[n].classList.add('on');dots.forEach(function(d,k){d.classList.toggle('on',k===n)});i=n;prep(n+1);};
      if(imgs[n].complete&&imgs[n].naturalWidth)go();else imgs[n].addEventListener('load',go,{once:true});},4000);}

  /* counters */
  var counted=false;function count(){if(counted)return;counted=true;document.querySelectorAll('[data-count]').forEach(function(el){var to=+el.dataset.count,fr=+(el.dataset.from||0),t0=null;function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1600);el.textContent=Math.round(fr+(to-fr)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st);}requestAnimationFrame(st);});}
  if(document.querySelector('[data-count]')) setTimeout(count,reduce?0:(document.querySelector('.curtain')?800:300));

  /* spotlight */
  var sp=document.getElementById('spot');
  if(sp&&!reduce&&matchMedia('(hover:hover)').matches) addEventListener('mousemove',function(e){sp.style.left=e.clientX+'px';sp.style.top=e.clientY+'px';},{passive:true});
})();
