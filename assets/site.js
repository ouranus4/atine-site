/* ATINE site: language switch, header, reveals, counters, forms, interactive blocks */
(function(){
var ROOT=window.ATINE_ROOT||'',LANG=window.ATINE_LANG||'uk';
var P=[{"slug": "fitochai", "full": "ATINE фіточай", "unit": "1 порція = 1 базова доза", "role": "Базова платформа схеми прийому. З фіточаю починається поступове дозове навантаження: одна порція — одна базова доза, тричі на добу."}, {"slug": "tabletky", "full": "ATINE таблетки", "unit": "1 таблетка = 0,5 умовної дози", "role": "Перший крок нарощування: до базової дози фіточаю додають таблетки по 0,5 умовної дози."}, {"slug": "kapsuly", "full": "ATINE капсули", "unit": "1 капсула = 1 умовна доза", "role": "Наступний крок нарощування після таблеток: капсула додає 1 умовну дозу до прийому."}, {"slug": "hustyi-ekstrakt", "full": "ATINE густий екстракт", "unit": "1 чайна ложка = 5 умовних доз", "role": "Концентрована форма етанольної гілки для лікарських схем, коли потрібне точне налаштування добового навантаження."}, {"slug": "sukhyi-ekstrakt", "full": "ATINE сухий екстракт", "unit": "1 саше = 3 умовні дози", "role": "Форма для пікових фаз схеми: одне саше замінює кілька окремих прийомів таблеток чи капсул."}];
var D=window.ATINE_I18N;
function tr(s){return D&&D.T[s]||s;}
window.tr=tr;
function $(s,c){return (c||document).querySelector(s);}
function $$(s,c){return [].slice.call((c||document).querySelectorAll(s));}
function bySlug(s){for(var i=0;i<P.length;i++)if(P[i].slug===s)return P[i];}
function img(k){return ROOT+'assets/img/'+k;}

/* language */
$$('.lang button').forEach(function(b){
  b.setAttribute('aria-pressed',b.dataset.lang===LANG);
  b.addEventListener('click',function(){
    if(b.dataset.lang===LANG)return;
    try{localStorage.setItem('atine-lang',b.dataset.lang);sessionStorage.setItem('atine-y',String(scrollY));}catch(e){}
    location.reload();
  });
});
try{var y=sessionStorage.getItem('atine-y');if(y!==null){sessionStorage.removeItem('atine-y');addEventListener('load',function(){scrollTo(0,+y);});}}catch(e){}

/* header */
var hd=$('.hd'),bg=$('.burger');
bg.addEventListener('click',function(){var o=hd.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',tr(o?'Закрити':'Меню'));});
$$('.nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open');bg.setAttribute('aria-expanded','false');});});
addEventListener('scroll',function(){hd.classList.toggle('sc',scrollY>10);},{passive:true});

/* generic forms (prototype: nothing is sent) */
$$('form[data-proto]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=true,first;
  $$('[required]',f).forEach(function(x){var bad=x.type==='checkbox'?!x.checked:!x.value.trim();var w=x.closest('.fld');if(w)w.classList.toggle('bad',bad);if(bad){ok=false;first=first||x;}});
  if(!ok){first.focus();return;}var m=f.querySelector('.ok');if(m)m.hidden=false;});});
/* preselect request type from ?type= */
var qt=(location.search.match(/[?&]type=(\w+)/)||[])[1];if(qt){var r=document.getElementById('t-'+qt);if(r)r.checked=true;}

/* network map */
$$('.net').forEach(function(net){var nodes=$$('.nd',net),panel=$('.net-panel',net),lines=$$('line[data-i]',net),tm;
  function show(i){nodes.forEach(function(n,j){n.setAttribute('aria-pressed',j===i);});lines.forEach(function(l){l.classList.toggle('on',+l.dataset.i===i);});
    var d=nodes[i].dataset;panel.classList.add('sw');clearTimeout(tm);tm=setTimeout(function(){
      $('h3',panel).textContent=nodes[i].querySelector('span').textContent;$('p',panel).textContent=d.t;
      $('.tg',panel).innerHTML='<span class="tag '+d.c+'">'+d.s+'</span>';panel.classList.remove('sw');},180);}
  nodes.forEach(function(n,i){n.addEventListener('click',function(){show(i);});});show(0);});

/* mechanism switcher (+ 3 levels) */
$$('.msw').forEach(function(m){var tabs=$$('.msw-tabs button',m),pn=$('.msw-panel',m),lvl='p',cur=0,tm;
  var lvb=$$('.lv button',m),bars=$$('.track li',m);
  function paint(){var d=tabs[cur].dataset;$('.lbl.k',pn).textContent=tr('Механізм')+' '+String(cur+1).padStart(2,'0')+' / '+String(tabs.length).padStart(2,'0');
    $('h3',pn).textContent=tabs[cur].querySelector('.t').textContent;$('.txt',pn).textContent=lvl==='d'?d.d:d.p;
    var s=$('.src2',pn);if(s)s.innerHTML=d.s||'';
    bars.forEach(function(b,j){b.classList.toggle('on',j<=cur);b.classList.toggle('cur',j===cur);});}
  function show(i,f){cur=(i+tabs.length)%tabs.length;tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===cur);t.tabIndex=j===cur?0:-1;});if(f)tabs[cur].focus();
    pn.classList.add('sw');clearTimeout(tm);tm=setTimeout(function(){paint();pn.classList.remove('sw');},180);}
  tabs.forEach(function(t,j){t.addEventListener('click',function(){show(j);});t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();show(cur+1,true);}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();show(cur-1,true);}});});
  $$('.track button',m).forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.i);});});
  var pv=$('.mprev',m),nx=$('.mnext',m);if(pv)pv.addEventListener('click',function(){show(cur-1);});if(nx)nx.addEventListener('click',function(){show(cur+1);});
  var sx=null;pn.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
  pn.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));},{passive:true});
  lvb.forEach(function(b){b.addEventListener('click',function(){lvl=b.dataset.l;lvb.forEach(function(x){x.setAttribute('aria-pressed',x===b);});pn.classList.add('sw');setTimeout(function(){paint();pn.classList.remove('sw');},180);});});
  paint();});

/* library + downloads filter */
$$('[data-filter]').forEach(function(f){var tgt=document.getElementById(f.dataset.filter);
  f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',f).forEach(function(x){x.setAttribute('aria-pressed',x===b);});
    $$('[data-type]',tgt).forEach(function(it){it.hidden=b.dataset.f!=='all'&&it.dataset.type.split(' ').indexOf(b.dataset.f)<0;});});});

/* schedule */
var sch=$('#sch');
if(sch){var S=JSON.parse($('#schData').textContent),mode='basic',ph=$('#schPh');
  function drawS(){var s=S[mode];$('#schT').textContent=tr(s.t);$('#schP').textContent=tr(s.p);
    ph.innerHTML=s.ph.map(function(x,i){return '<div class="phase" style="--w:'+x.w+'"><div class="bar2"><b>'+tr(x.d)+'</b><i style="--dl:'+(i*.12)+'s"></i></div><span class="nm2">'+tr(x.n)+'</span><span class="ds">'+tr(x.s)+'</span></div>';}).join('');
    requestAnimationFrame(function(){requestAnimationFrame(function(){$$('.bar2 i',ph).forEach(function(b,i){b.style.height=(s.ph[i].h)+'%';});});});}
  $$('#schMode button').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.m;$$('#schMode button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});drawS();});});
  drawS();
  /* dose calculator */
  var sc=$('#sCalc');
  if(sc){var fb=$$('.sc-f button',sc),tea=$('#scTea'),tl=$('#scTl'),n=1,
    W={uk:{one:'доза',few:'дози',many:'доз',frac:'дози'},ru:{one:'доза',few:'дозы',many:'доз',frac:'дозы'},en:{one:'dose',few:'doses',many:'doses',frac:'doses'}}[LANG]||{};
    var word=function(t){if(t%1)return LANG==='en'&&t<1?W.one:W.frac;var a=t%10,b=t%100;if(LANG==='en')return t===1?W.one:W.many;return a===1&&b!==11?W.one:a>=2&&a<=4&&(b<12||b>14)?W.few:W.many;};
    var drawC=function(){var b=fb.filter(function(x){return x.getAttribute('aria-pressed')==='true';})[0],isTea=b.dataset.k==='tea';tl.hidden=isTea;
      var t=n*(+b.dataset.u)+(!isTea&&tea.checked?1:0),over=t>3.5;$('#scN').textContent=n;
      $('#scD').textContent=(LANG==='en'?String(t):String(t).replace('.',','))+' '+word(t);$('#scR').classList.toggle('over',over);
      $('#scM').textContent=over?tr('Це більше, ніж 3,5 дози за один раз. Без рішення лікаря так приймати не можна.'):tr('Вкладається в практичну схему: її верхня межа — 3,5 дози за один раз.');};
    fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b);});n=1;drawC();});});
    $$('.sc-n button',sc).forEach(function(b){b.addEventListener('click',function(){n=Math.max(1,Math.min(10,n+(+b.dataset.st)));drawC();});});
    tea.addEventListener('change',drawC);drawC();}
  /* product form highlight */
  $$('.fs').forEach(function(b){b.addEventListener('click',function(){$$('.fs').forEach(function(x){x.setAttribute('aria-pressed',x===b);});var p=bySlug(b.dataset.s);
    $('#fsInfo').innerHTML='<b>'+tr(p.full)+'</b> · '+tr(p.unit)+'. '+tr(p.role)+' <a href="'+ROOT+'produkty/'+p.slug+'/" style="text-decoration:underline">'+tr('Детальніше')+'</a>';});});
}


/* autoplay: phones only allow it for muted inline video; retry on first gesture */
/* Safari (incl. iPhone Low Power Mode) refuses video autoplay but plays an mp4 inside <img> */
function imgFallback(v){if(v._img||!/Apple/.test(navigator.vendor||''))return;var s=v.querySelector('source[type="video/mp4"]');if(!s)return;
  var im=document.createElement('img');im.alt='';im.setAttribute('aria-hidden','true');im.className='vfb';im.src=s.src;v._img=im;v.parentNode.insertBefore(im,v);v.style.display='none';}
function autoplay(v){if(!v)return;v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.controls=false;
  var go=function(){if(v._img)return;var p=v.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='NotAllowedError')imgFallback(v);});};go();
  v.addEventListener('loadeddata',go);v.addEventListener('canplay',go);
  ['touchstart','scroll','pointerdown','keydown'].forEach(function(e){addEventListener(e,function h(){go();removeEventListener(e,h);},{passive:true,once:true});});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)go();});
  if('IntersectionObserver'in window)new IntersectionObserver(function(es){if(es[0].isIntersecting)go();else v.pause();}).observe(v);}
/* hero video: vertical cut on phones */
var hv=$('#heroV');
if(hv)autoplay(hv);
$$('video[autoplay]').forEach(function(v){if(v===hv)return;if(/Apple/.test(navigator.vendor||'')){v._img=null;imgFallback(v);if(v._img){v.removeAttribute('autoplay');v.preload='none';return;}}autoplay(v);});

/* quiz: which form suits you */
$$('.qz').forEach(function(q){var ans=[],steps=$$('.qz-step',q),bar=$('.qz-bar i',q);
  function step(i){steps.forEach(function(s,j){s.hidden=j!==i;});$$('.qz-res',q).forEach(function(r){r.hidden=true;});bar.style.width=(i/steps.length*100)+'%';}
  function result(){var a=ans,r='tea';if(a[0]==='doc'||a[1]==='exact')r='thick';else if(a[2]==='old')r='caps';else if(a[1]==='pill'||a[0]==='now'||a[0]==='after')r='tea_tab';
    steps.forEach(function(s){s.hidden=true;});$$('.qz-res',q).forEach(function(x){x.hidden=x.dataset.r!==r;});bar.style.width='100%';}
  steps.forEach(function(s,i){$$('button',s).forEach(function(b){b.addEventListener('click',function(){ans[i]=b.dataset.v;if(i<steps.length-1)step(i+1);else result();});});});
  $$('.qz-again',q).forEach(function(b){b.addEventListener('click',function(){ans=[];step(0);});});step(0);});

/* documents: show the first six, then expand */
$$('[data-more]').forEach(function(b){var box=document.getElementById(b.dataset.more);if(!box)return;box.classList.add('short');
  b.addEventListener('click',function(){box.classList.remove('short');b.remove();});
  $$('[data-filter="'+b.dataset.more+'"] button').forEach(function(f){f.addEventListener('click',function(){box.classList.remove('short');b.remove();});});});

/* channel video: YouTube player only after a click (keeps the page light) */
$$('.mf-v').forEach(function(b){b.addEventListener('click',function(){if(b.dataset.yt){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.title=b.getAttribute('aria-label')||'YouTube';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.className='mf-if';f.style.border='0';b.replaceWith(f);return;}
  var v=document.createElement('video');
  v.src=b.dataset.src;v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.className='mf-if';v.poster=b.querySelector('img').src;
  b.replaceWith(v);var p=v.play();if(p&&p.catch)p.catch(function(){});});});

/* who are you: digital home paths */
var wt=$$('.who-tabs button');
wt.forEach(function(b){b.addEventListener('click',function(){var i=b.dataset.w;wt.forEach(function(x){x.setAttribute('aria-pressed',x===b);});
  $$('.who-p').forEach(function(p){if(p.dataset.p===i){p.hidden=false;p.classList.add('sw');requestAnimationFrame(function(){requestAnimationFrame(function(){p.classList.remove('sw');});});}else p.hidden=true;});});});

var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fitCanvas(c){var r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=Math.max(1,r.width*d);c.height=Math.max(1,r.height*d);var x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return {w:r.width,h:r.height,x:x};}
function onScreen(el,cb){if(!('IntersectionObserver'in window)){cb(true);return;}new IntersectionObserver(function(es){cb(es[0].isIntersecting);}).observe(el);}

/* hero: gold particles that gather around the cursor */
var hc=$('#heroFx');
if(hc&&!RM){var H2=hc.parentNode,S,pts=[],mx=-999,my=-999,vis=true;
  function initH(){S=fitCanvas(hc);var n=Math.round(Math.min(90,S.w*S.h/16000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*S.w,y:Math.random()*S.h,vx:(Math.random()-.5)*.25,vy:-Math.random()*.25-.05,r:Math.random()*1.6+.4,a:Math.random()*.6+.25});}
  H2.addEventListener('pointermove',function(e){var r=hc.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  H2.addEventListener('pointerleave',function(){mx=my=-999;});
  addEventListener('resize',initH);initH();onScreen(H2,function(v){vis=v;});
  (function loop(){requestAnimationFrame(loop);if(!vis||document.hidden)return;var x=S.x;x.clearRect(0,0,S.w,S.h);
    for(var i=0;i<pts.length;i++){var p=pts[i],dx=mx-p.x,dy=my-p.y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<160){p.vx+=dx/d*.012;p.vy+=dy/d*.012;}p.vx*=.985;p.vy=p.vy*.985-.002;p.x+=p.vx;p.y+=p.vy;
      if(p.y<-10){p.y=S.h+10;p.x=Math.random()*S.w;}if(p.x<-10)p.x=S.w+10;if(p.x>S.w+10)p.x=-10;
      x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle='rgba(232,212,176,'+p.a+')';x.fill();
      if(d<160){x.beginPath();x.moveTo(p.x,p.y);x.lineTo(mx,my);x.strokeStyle='rgba(216,168,84,'+(.18*(1-d/160))+')';x.lineWidth=.6;x.stroke();}}})();}

/* digital home: rotating DNA of gold and blue beads */
var dn=$('#dna');
if(dn){var dc=$('canvas',dn),D2,ang=0,spd=.008,tilt=.35,tgt=.008,tt=.35,dv=true;
  function initD(){D2=fitCanvas(dc);}initD();addEventListener('resize',initD);onScreen(dn,function(v){dv=v;});
  dn.addEventListener('pointermove',function(e){var r=dn.getBoundingClientRect();tgt=((e.clientX-r.left)/r.width-.5)*.06;tt=.15+((e.clientY-r.top)/r.height)*.5;});
  dn.addEventListener('pointerleave',function(){tgt=.008;tt=.35;});
  function bead(x,cx,cy,r,c1,c2){var g=x.createRadialGradient(cx-r*.35,cy-r*.35,r*.1,cx,cy,r);g.addColorStop(0,c1);g.addColorStop(1,c2);x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=g;x.fill();}
  function drawD(){var x=D2.x,w=D2.w,h=D2.h;x.clearRect(0,0,w,h);var N=26,top=h*.1,bot=h*.86,R=Math.min(w*.3,160),cx=w*.5,items=[];
    for(var i=0;i<N;i++){var t=i/(N-1),y=top+(bot-top)*t,a=ang+t*Math.PI*3.2;
      for(var s=0;s<2;s++){var aa=a+s*Math.PI,z=Math.sin(aa);items.push({x:cx+Math.cos(aa)*R,y:y+z*R*tilt*.35,z:z,s:s,i:i});}}
    for(var j=0;j<N;j++){var p=items[j*2],q=items[j*2+1];x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.strokeStyle='rgba(216,168,84,.22)';x.lineWidth=1;x.stroke();}
    items.sort(function(u,v){return u.z-v.z;});
    items.forEach(function(p){var k=(p.z+1)/2,r=5+k*9,al=.35+k*.65;
      if(p.s===0)bead(x,p.x,p.y,r,'rgba(255,240,205,'+al+')','rgba(168,135,74,'+al+')');else bead(x,p.x,p.y,r,'rgba(196,220,250,'+al+')','rgba(30,70,140,'+al+')');});}
  if(RM)drawD();else(function loop(){requestAnimationFrame(loop);if(!dv||document.hidden)return;spd+=(tgt-spd)*.05;tilt+=(tt-tilt)*.05;ang+=spd+.004;drawD();})();
}
/* reveals + counters */
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function startIntro(){if(!reduce&&$('.hero,.hero2')){document.body.classList.add('intro');setTimeout(function(){document.body.classList.remove('intro');},2600);}}
var pre=$('#pre');
if(pre){var t0=Date.now(),gone=false;
  var hide=function(){if(gone)return;gone=true;pre.classList.add('done');document.documentElement.classList.remove('pre-on');startIntro();setTimeout(function(){pre.remove();},900);};
  var MIN=reduce?200:1300,go=function(){setTimeout(hide,Math.max(0,MIN-performance.now()));};
  pre.addEventListener('click',hide);
  if(document.readyState==='complete')go();else addEventListener('load',go);
  setTimeout(hide,+pre.getAttribute('data-max')||4000);
}else startIntro();
if(reduce||!('IntersectionObserver'in window))return;
var below=function(el){return el.getBoundingClientRect().top>innerHeight*.92;};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target._c)e.target._c();}});},{rootMargin:'0px 0px -8% 0px',threshold:.06});
var sel=['.who','.dna','.pdb','.mono','.sh','.statement','.need3 .card','.cmp','.facts>div','.why .card','.pc','.proof>div','.st','.steps .card','.profile','.acc details','.hf','.herb-card','.classes .card','.story p','.founder>*','.mission>*','.team .card','.row-link','.drs','.rev','.ebook','.vid','.contact','.disc','.ft .box','.card','.pub','.pcard','.trust>div','.net','.msw','.cta-band','.sch-card','.blk','.mech>div','.tl2>div','.lead','.cols2>*','.eco .br','.sumt tr'];
sel.forEach(function(s){var seen=new Map();$$(s).forEach(function(el){if(el.classList.contains('rv')||!below(el))return;var p=el.parentElement,i=seen.get(p)||0;seen.set(p,i+1);el.classList.add('rv');el.style.setProperty('--d',Math.min(i*.06,.5)+'s');io.observe(el);});});
$$('[data-count]').forEach(function(el){var m=el.textContent.trim().match(/^(\d+)(?:,(\d+))?(.*)$/);if(!m||!below(el))return;var dec=m[2]||'',t=parseFloat(m[1]+'.'+(dec||0)),rest=m[3],fin=el.textContent;
  el._c=function(){var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1400),v=t*(1-Math.pow(1-k,4));el.textContent=(dec?v.toFixed(dec.length).replace('.',','):Math.round(v))+rest;if(k<1)requestAnimationFrame(f);else el.textContent=fin;})(t0);};io.observe(el);});
})();
/* certificates lightbox (v21) */
(function(){
var links=[].slice.call(document.querySelectorAll('a[data-lb]'));if(!links.length)return;
var lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
lb.innerHTML='<button type="button" class="lb-x" aria-label="Закрити">×</button><button type="button" class="lb-nav lb-p" aria-label="Попередній">‹</button><button type="button" class="lb-nav lb-n" aria-label="Наступний">›</button><figure style="margin:0;text-align:center"><img alt=""><figcaption class="lb-cap"></figcaption></figure>';
document.body.appendChild(lb);
var im=lb.querySelector('img'),cap=lb.querySelector('.lb-cap'),cur=0,last=null;
var grp=links;
function show(i){cur=(i+grp.length)%grp.length;var a=grp[cur];im.src=a.getAttribute('href');var t=a.querySelector('img');im.alt=t?t.alt:'';var b=a.querySelector('b'),s=a.querySelector('small');cap.textContent=b?b.textContent+(s?' · '+s.textContent:''):(a.getAttribute('data-g')?a.textContent:'');if(!t)im.alt=cap.textContent;}
function open(a){last=document.activeElement;var g=a.getAttribute('data-g');grp=links.filter(function(l){return l.getAttribute('data-g')===g;});show(grp.indexOf(a));lb.hidden=false;document.documentElement.classList.add('lb-open');requestAnimationFrame(function(){lb.classList.add('on');});lb.querySelector('.lb-x').focus();}
function close(){lb.classList.remove('on');document.documentElement.classList.remove('lb-open');setTimeout(function(){lb.hidden=true;im.removeAttribute('src');},200);if(last)last.focus();}
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a);});});
[].forEach.call(document.querySelectorAll('a[data-lb-open]'),function(b){var f=document.querySelector('a[data-lb][data-g="'+b.getAttribute('data-lb-open')+'"]');if(f)b.addEventListener('click',function(e){e.preventDefault();open(f);});});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-x'))close();});
lb.querySelector('.lb-p').addEventListener('click',function(){show(cur-1);});
lb.querySelector('.lb-n').addEventListener('click',function(){show(cur+1);});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
})();
/* botanical line drawing on scroll (v22) */
(function(){
var els=[].slice.call(document.querySelectorAll('.bot,.sdeco'));if(!els.length)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
document.documentElement.classList.add('bdraw');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('drawn');io.unobserve(e.target);}});},{threshold:.15});
els.forEach(function(el){io.observe(el);});
})();
/* v30: animated leaves on the hero and sparkles on the DNA card */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var LEAF='<svg viewBox="0 0 60 100" aria-hidden="true"><path d="M30 98C12 74 4 52 8 32 12 14 22 4 30 2c8 2 18 12 22 30 4 20-4 42-22 66z" fill="rgba(236,250,247,.28)" stroke="rgba(230,190,116,.85)" stroke-width="1.4"/><path d="M30 96V6M30 30 17 20M30 30l13-10M30 48 14 36M30 48l16-12M30 66 16 56M30 66l14-10M30 82 21 75M30 82l9-7" fill="none" stroke="#E6BE74" stroke-width="1.1" stroke-linecap="round"/></svg>';
  var hero=document.querySelector('.hero2');
  if(hero){
    var box=document.createElement('div');box.className='leafs';box.setAttribute('aria-hidden','true');
    var n=innerWidth<760?6:11,h='';
    for(var i=0;i<n;i++){
      var s=(22+Math.random()*44)|0,d=(14+Math.random()*12).toFixed(1),dl=(-Math.random()*d).toFixed(1);
      h+='<i style="--y:'+(4+Math.random()*78).toFixed(1)+'%;--s:'+s+'px;--d:'+d+'s;--dl:'+dl+'s;--o:'+(0.55+Math.random()*.4).toFixed(2)+';--dy:'+((Math.random()*260)-60|0)+'px;--r:'+((Math.random()*540)-270|0)+'deg">'+LEAF+'</i>';
    }
    box.innerHTML=h;hero.appendChild(box);
  }
  var dna=document.querySelector('.dna');
  if(dna){
    var sh=document.createElement('span');sh.className='shine';dna.appendChild(sh);
    for(var k=0;k<14;k++){
      var p=document.createElement('span');p.className='spk';
      p.style.cssText='left:'+(12+Math.random()*76).toFixed(1)+'%;top:'+(6+Math.random()*62).toFixed(1)+'%;--s:'+(4+Math.random()*7|0)+'px;--d:'+(3+Math.random()*4).toFixed(1)+'s;--dl:'+(-Math.random()*6).toFixed(1)+'s';
      dna.appendChild(p);
    }
  }
})();
/* v34: reveal the DNA video only when frames are really playing */
(function(){
  var v=document.querySelector('.dna .dna-v');if(!v)return;
  var on=function(){v.classList.add('on')};
  if(!v.paused&&v.readyState>2)on();
  v.addEventListener('playing',on);
  v.addEventListener('canplay',function(){var p=v.play();if(p&&p.catch)p.catch(function(){})});
})();

/* v47: static logo loader - no progress script */

/* v58: «ATINE — не фіточай» rows appear one by one on scroll */
(function(){
  var c=document.querySelector('.cmp');if(!c||!('IntersectionObserver' in window))return;
  c.classList.add('cmp-anim');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){c.classList.add('cmp-in');io.disconnect();}});},{threshold:.2});
  io.observe(c);
})();

/* v79: shimmering gold particles drifting on the first screen */
(function(){
  var h=document.querySelector('.hero2');if(!h||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var c=document.createElement('canvas');c.className='gp';c.setAttribute('aria-hidden','true');h.appendChild(c);
  var x=c.getContext('2d'),W,H,dpr=Math.min(2,window.devicePixelRatio||1),P=[];
  function size(){var ow=W,oh=H;W=h.clientWidth;H=h.clientHeight;if(ow!==W||oh!==H)P.forEach(function(p){p.x=Math.random()*W;p.y=Math.random()*H});c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  size();addEventListener('resize',size);
  var N=Math.round(Math.min(70,Math.max(30,W/18)));
  for(var i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.9,vx:.15+Math.random()*.35,vy:-.08-Math.random()*.25,t:Math.random()*6.28,s:.01+Math.random()*.03});
  var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(h);
  (function loop(){requestAnimationFrame(loop);if(!vis||document.hidden)return;x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;p.t+=p.s;if(p.x>W+5)p.x=-5;if(p.y<-5)p.y=H+5;
      var a=.35+.55*Math.abs(Math.sin(p.t));var g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
      g.addColorStop(0,'rgba(255,236,180,'+a+')');g.addColorStop(.4,'rgba(232,196,122,'+(a*.5)+')');g.addColorStop(1,'rgba(232,196,122,0)');
      x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*4,0,6.283);x.fill();}
  })();
})();

/* v80: fewer, softer gold particles on teal (.sec.navy) sections */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  document.querySelectorAll('.sec.navy').forEach(function(h){
    var c=document.createElement('canvas');c.className='gp';c.setAttribute('aria-hidden','true');h.insertBefore(c,h.firstChild);
    var x=c.getContext('2d'),W,H,dpr=Math.min(2,window.devicePixelRatio||1),P=[];
    function size(){var ow=W,oh=H;W=h.clientWidth;H=h.clientHeight;if(ow!==W||oh!==H)P.forEach(function(p){p.x=Math.random()*W;p.y=Math.random()*H});c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
    size();addEventListener('resize',size);
    var N=Math.round(Math.min(28,Math.max(12,W/45)));
    for(var i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()*1.4,vx:.06+Math.random()*.18,vy:-.04-Math.random()*.14,t:Math.random()*6.28,s:.008+Math.random()*.02});
    var vis=false;new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(h);
    (function loop(){requestAnimationFrame(loop);if(!vis||document.hidden)return;x.clearRect(0,0,W,H);
      for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;p.t+=p.s;if(p.x>W+5)p.x=-5;if(p.y<-5)p.y=H+5;
        var a=.18+.35*Math.abs(Math.sin(p.t));var g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
        g.addColorStop(0,'rgba(255,236,180,'+a+')');g.addColorStop(.4,'rgba(232,196,122,'+(a*.45)+')');g.addColorStop(1,'rgba(232,196,122,0)');
        x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*4,0,6.283);x.fill();}
    })();
  });
})();

/* v93: living hero video — wide on desktop, tall on phones */
(function(){
  var v=document.querySelector('.hero2 .hero-vid');if(!v||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var tall=matchMedia('(max-width:860px)').matches,n=tall?'hero_tall':'hero_wide';
  var c=v.canPlayType('video/webm; codecs="vp9"')?'webm':'mp4';
  v.src='assets/video/'+n+'.'+c+'?v=104';
  v.addEventListener('playing',function(){v.classList.add('on');var h=document.querySelector('.hero2');if(h)h.classList.add('vid-on')});
  function fit(){var im=document.querySelector('.hero2 img.poster');if(!im)return;var cs=getComputedStyle(im);if(cs.position!=='absolute'){v.style.inset='auto';var hb=document.querySelector('.hero2').getBoundingClientRect();v.style.top=(im.getBoundingClientRect().top-hb.top)+'px';v.style.left='0';v.style.right='0';v.style.height=im.offsetHeight+'px';v.style.webkitMaskImage=cs.webkitMaskImage;v.style.maskImage=cs.maskImage;v.style.objectPosition=cs.objectPosition}else{v.style.cssText=''}}
  fit();addEventListener('resize',fit);addEventListener('load',fit);
  var p=v.play();if(p&&p.catch)p.catch(function(){});
})();

/* v97: volume on teal plates — glare, gold-veined leaf, sparkles (Alex 27.11) */
(function(){
  var LEAF='<svg viewBox="0 0 60 100" aria-hidden="true"><path d="M30 98C12 74 4 52 8 32 12 14 22 4 30 2c8 2 18 12 22 30 4 20-4 42-22 66z" fill="rgba(236,250,247,.18)" stroke="rgba(230,190,116,.9)" stroke-width="1.2"/><path d="M30 96V6M30 30 17 20M30 30l13-10M30 48 14 36M30 48l16-12M30 66 16 56M30 66l14-10M30 82 21 75M30 82l9-7" fill="none" stroke="#E6BE74" stroke-width="1" stroke-linecap="round"/></svg>';
  function teal(el){var cs=getComputedStyle(el),c=cs.backgroundColor,m=c.match(/\d+/g),bi=cs.backgroundImage;
    if(m&&+m[3]!==0&&m.length>=3){var r=+m[0],g=+m[1],b=+m[2];if(r<40&&g>55&&g<185&&b>60&&b<190&&g-r>40)return true;}
    return /rgb\(\s*(3|10|20|28),\s*(70|103|110|122|145|169)/.test(bi)&&!/url\(/.test(bi);}
  var cand=[].slice.call(document.querySelectorAll('main .card, main .pc, main .cta, main .box, main .tile, main .mis-card'));
  cand.forEach(function(el){
    if(/Лікарі|Врачи|Doctors|Physicians/.test((el.querySelector('h3')||{}).textContent||''))return;
    if(el.classList.contains('vol')||el.closest('.hero2,.dna,.vid,.mf-v'))return;
    var r=el.getBoundingClientRect();if(r.width<160||r.height<120||r.width>innerWidth*0.98)return;
    if(!teal(el))return;
    if(/url\(/.test(getComputedStyle(el).backgroundImage)||el.querySelector(':scope > img, :scope > picture, :scope > video, :scope > .ph'))return;
    el.classList.add('vol');var fx=document.createElement('span');fx.className='vol-fx';fx.setAttribute('aria-hidden','true');
    var h=LEAF;for(var k=0;k<7;k++){h+='<span class="spk" style="left:'+(8+Math.random()*84).toFixed(1)+'%;top:'+(8+Math.random()*80).toFixed(1)+'%;--s:'+(3+Math.random()*5|0)+'px;--d:'+(3+Math.random()*4).toFixed(1)+'s;--dl:'+(-Math.random()*6).toFixed(1)+'s"></span>';}
    fx.innerHTML=h;el.insertBefore(fx,el.firstChild);
  });
})();

/* v102: living video covers, loaded only when visible; the photo stays if the video cannot play */
(function(){
  var im=document.querySelectorAll('img[data-cov]');if(!im.length||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData))return;
  var base=(document.querySelector('script[src*="assets/site.js"]')||{src:'assets/site.js'}).src.replace(/site\.js.*$/,'video/');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var i=e.target,v=i._v;
    if(e.isIntersecting){if(!v){v=i._v=document.createElement('video');v.className='covv';v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;
      [['webm','video/webm'],['mp4','video/mp4']].forEach(function(t){var s=document.createElement('source');s.src=base+i.dataset.cov+'.'+t[0];s.type=t[1];v.appendChild(s);});
      v.addEventListener('playing',function(){v.classList.add('on');});i.parentNode.insertBefore(v,i.nextSibling);}
      var p=v.play();if(p&&p.catch)p.catch(function(){});}
    else if(v)v.pause();});},{threshold:.25});
  im.forEach(function(i){io.observe(i);});
})();

/* v103: emerald leaves and gold molecules in the corners of blocks */
(function(){
  var cards='.qz,.mis-box,.mono,.contact,.profile,.sch-card,.cta-band,.inv-t,.cmp,.sa-key,.bio-l,.ebook',skip='.hero2,.pban,.prod,#catalog,#shop';
  function put(h,k,c){if(h.querySelector(':scope>.gd'))return;if(getComputedStyle(h).position==='static')h.style.position='relative';h.style.isolation='isolate';
    var b=document.createElement('span');b.className='gd '+c;b.setAttribute('aria-hidden','true');b.innerHTML='<i class="gd-'+k+'"></i>';h.appendChild(b);}
  var n=0;
  document.querySelectorAll('main section').forEach(function(s){
    if(s.matches(skip)||!s.querySelector('.wrap'))return;
    var list=[].slice.call(s.querySelectorAll(cards)).filter(function(e){return !e.parentElement.closest(cards)});
    list.forEach(function(e){n++;put(e,n%2?'mol':'leaf','gd-c gd-'+(n%4))});
    if(!list.length||s.querySelector('.sh')){n++;put(s,n%2?'mol':'leaf','gd-s gd-'+(n%4))}
  });
})();
/* v105: tile "149" opens the full list */
(function(){var d=document.getElementById('pubs');if(!d)return;function o(){if(location.hash==='#pubs')d.open=true;}
[].forEach.call(document.querySelectorAll('a[href="#pubs"]'),function(a){a.addEventListener('click',function(){d.open=true;});});addEventListener('hashchange',o);o();})();
/* v111: tile "18" opens the list at the certificates and patents */
(function(){var d=document.getElementById('pubs'),h=document.getElementById('pat');if(!d||!h)return;
function o(){d.open=true;var s=d.querySelector('.pub-sc');requestAnimationFrame(function(){s.scrollTop=h.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-6;d.scrollIntoView({block:'start',behavior:'smooth'});});}
[].forEach.call(document.querySelectorAll('a[href="#pat"]'),function(a){a.addEventListener('click',function(e){e.preventDefault();o();});});
if(location.hash==='#pat')o();
})();
