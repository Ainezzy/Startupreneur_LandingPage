document.documentElement.classList.add('js');
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,EASE='cubic-bezier(0.22,1,0.36,1)';
  var hdr=document.getElementById('hdr');

  /* hero phones (round 28): they start low and tilted back, then rise and settle as the hero scrolls up; scroll linked, rAF throttled */
  var hs=document.querySelector('.hstage');
  if(hs&&!reduce){
    var hsTick=false;
    function hsUpd(){hsTick=false;var r=hs.getBoundingClientRect(),vh=innerHeight;var p=(vh*.8-r.top)/(vh*.6);p=p<0?0:p>1?1:p;p=1-(1-p)*(1-p);hs.style.setProperty('--p',p.toFixed(3))}
    addEventListener('scroll',function(){if(!hsTick){hsTick=true;requestAnimationFrame(hsUpd)}},{passive:true});
    addEventListener('resize',hsUpd);hsUpd();
  }

  /* app cards (round 31): click a card to open it; the others collapse to a half preview */
  document.querySelectorAll('.feat .frows').forEach(function(g){
    g.addEventListener('click',function(e){
      var b=e.target.closest('.ftab');if(!b)return;var c=b.closest('.frow');if(c.classList.contains('open'))return;
      g.querySelectorAll('.frow').forEach(function(f){var on=f===c;f.classList.toggle('open',on);var t=f.querySelector('.ftab');if(t)t.setAttribute('aria-expanded',on?'true':'false')});
    });
  });

  /* smooth scroll (Lenis): eased, weighted wheel scrolling; native on touch and for reduced motion */
  var lenis=null;
  if(window.Lenis&&!reduce){
    lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
  }
  function goTo(y){if(lenis)lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:reduce?'auto':'smooth'})}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!id)return;
    var t=document.getElementById(id);if(!t)return;e.preventDefault();goTo(t.getBoundingClientRect().top+scrollY-88);
  });

  /* timeline steps: the title sticks on the left while the stops scroll past on the right;
     each stop fades in once as it reaches the reading line and stays at full opacity */
  var tls=[].slice.call(document.querySelectorAll('.tsteps')).map(function(ol){
    return {ol:ol,sec:ol.closest('section'),wrap:ol.closest('.wrap'),items:[].slice.call(ol.children),pin:false};
  });
  function setupPins(){
    tls.forEach(function(t){
      t.sec.style.height='';t.sec.classList.add('pin');
      var fits=t.wrap.querySelector('.tl').offsetHeight<=innerHeight-72-48;
      t.pin=false;
      if(!t.pin){t.sec.classList.remove('pin');return}
      t.sec.style.height=Math.round(innerHeight*(1+t.items.length*.45))+'px';
    });
  }
  setupPins();

  /* tagline: each word lights up as it crosses the screen */
  var tags=[].slice.call(document.querySelectorAll('.tagline'));
  tags.forEach(function(p){
    p.setAttribute('aria-label',p.textContent.replace(/\s+/g,' ').trim());
    [].slice.call(p.childNodes).forEach(function(n){
      if(n.nodeType!==3||!n.textContent.trim())return;
      var f=document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}var s=document.createElement('span');s.className='w';s.setAttribute('aria-hidden','true');s.textContent=w;f.appendChild(s)});
      p.replaceChild(f,n);
    });
  });
  if(!reduce)tags.forEach(function(p){var sec=p.closest('.tag');if(!sec||sec.classList.contains('tpin'))return;sec.classList.add('tpin');var sp=document.createElement('div');sp.className='tpsp';sp.setAttribute('aria-hidden','true');sec.appendChild(sp)});
  var ticking=false,lastY=scrollY;
  function tick(){
    if(hdr){
      var y=scrollY,dy=y-lastY;hdr.classList.toggle('scrolled',y>8);
      if(document.documentElement.classList.contains('intro-on')||y<120||hdr.contains(document.activeElement))hdr.classList.remove('hide');
      else if(dy>6)hdr.classList.add('hide');else if(dy<-6)hdr.classList.remove('hide');
      if(Math.abs(dy)>6||y<120)lastY=y;
    }
    var vh=innerHeight;
    tags.forEach(function(p){var ws=p.querySelectorAll('.w');if(reduce){ws.forEach(function(w){w.classList.add('on')});return}
      var sec=p.closest('.tag'),k;
      if(sec&&sec.classList.contains('tpin')){
        var wr=sec.firstElementChild,h=wr.offsetHeight,top=Math.round((vh-h)/2);wr.style.top=top+'px';
        var sr=sec.getBoundingClientRect(),run=sr.height-h;k=run>0?Math.max(0,Math.min(1,(top-sr.top)/(run*.85))):1;
      }else{var r=p.getBoundingClientRect();k=Math.max(0,Math.min(1,(vh*.8-r.top)/(r.height+vh*.3)))}
      var n=Math.round(k*ws.length);
      ws.forEach(function(w,i){w.classList.toggle('on',i<n)})});
    tls.forEach(function(t){
      var n=t.items.length,last=-1;
      if(reduce)last=n-1;
      else if(t.pin){
        var r=t.sec.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-vh)));
        for(var i=0;i<n;i++)if(p>=.06+i*(.8/n))last=i;
      }else{
        var line=vh*(innerWidth<768?.9:.8);
        t.items.forEach(function(li,i){if(li.getBoundingClientRect().top<line)last=i});
      }
      t.items.forEach(function(li,i){if(i<=last)li.classList.add('on')});
    });
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(tick)}},{passive:true});
  tick();
  var pr;addEventListener('resize',function(){clearTimeout(pr);pr=setTimeout(function(){setupPins();tick();if(lenis)lenis.resize()},150)});


  /* gateway intro: rocket alone, flies to its slot in the navbar. Web: the pill opens out of it and the wordmark slides out.
     Mobile: the rocket simply flies to the navbar position. Once per visit, skipped on any input. */
  (function(){
    var root=document.documentElement,box=document.getElementById('intro');
    if(!root.classList.contains('intro-on')||!box)return;
    var small=innerWidth<640;if(small)root.classList.add('intro-small');
    var mk=box.querySelector('.mk'),bar=document.querySelector('.bar'),EV=['wheel','touchstart','keydown','pointerdown'],T=[],moving=false;
    function later(f,ms){T.push(setTimeout(f,ms))}
    function off(){EV.forEach(function(ev){removeEventListener(ev,skip)})}
    function restartPaths(){document.querySelectorAll('.gate .path').forEach(function(p){p.style.animation='none';void p.offsetWidth;p.style.animation=''})}
    function cleanup(){off();if(box.parentNode)box.remove();bar.classList.remove('pre');bar.style.removeProperty('--clip');bar.style.transition='';root.classList.remove('intro-on','intro-reveal','intro-bar','intro-small')}
    function skip(){if(moving)return;T.forEach(clearTimeout);off();root.classList.add('intro-reveal','intro-bar');restartPaths();box.style.transition='opacity 300ms';box.style.opacity='0';setTimeout(cleanup,900)}
    EV.forEach(function(ev){addEventListener(ev,skip,{passive:true})});
    later(function(){
      moving=true;off();
      var f=bar.querySelector('.w-a').getBoundingClientRect(),r=mk.getBoundingClientRect();
      var k=r.height/f.height,dx=(r.left+r.width/2)-(f.left+f.width/2),dy=(r.top+r.height/2)-(f.top+f.height/2);
      mk.style.animation='none';mk.style.left=f.left+'px';mk.style.top=f.top+'px';mk.style.height=f.height+'px';mk.style.transformOrigin='50% 50%';
      mk.style.transform='none';
      var fly=mk.animate([
        {transform:'translate('+dx+'px,'+dy+'px) scale('+k+')'},
        {transform:'translate('+dx*.45+'px,'+dy*.5+'px) scale('+k*.55+') rotate(-12deg)',offset:.5},
        {transform:'none'}],{duration:small?800:900,easing:'cubic-bezier(0.65,0,0.35,1)'});
      box.classList.add('go');
      later(function(){root.classList.add('intro-reveal');restartPaths()},350);
      var landed=false;
      function land(){
        if(landed)return;landed=true;
        if(small){
          /* mobile: the rocket is already the navbar logo; the bar fades in around it */
          bar.style.transition='opacity 400ms var(--ease-out)';root.classList.add('intro-bar');box.remove();later(cleanup,600);return;
        }
        var b=bar.getBoundingClientRect(),cx=f.left+f.width/2,rr=24;
        bar.style.setProperty('--clip','inset(0 '+(b.right-(cx+rr))+'px 0 '+(cx-rr-b.left)+'px round 999px)');
        bar.classList.add('pre');root.classList.add('intro-bar');void bar.offsetWidth;
        box.remove();
        requestAnimationFrame(function(){requestAnimationFrame(function(){bar.classList.remove('pre')})});
        later(cleanup,1000);
      }
      fly.onfinish=land;later(land,small?850:950);
    },1200);
  })();

  /* reveals and count ups, once */
  function countUp(el){
    var m=el.textContent.trim().match(/^([\d,]+(?:\.\d+)?)(.*)$/);if(!m)return;
    var end=parseFloat(m[1].replace(/,/g,'')),dec=(m[1].split('.')[1]||'').length,suf=m[2],comma=m[1].indexOf(',')>-1;
    function fmt(v){var s=v.toFixed(dec);if(comma)s=Number(s).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});return s+suf}
    if(reduce)return;var t0=null;el.textContent=fmt(0);
    function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,4);el.textContent=fmt(end*e);if(k<1)requestAnimationFrame(step);else el.textContent=fmt(end)}
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('in');io.unobserve(el);
      setTimeout(function(){el.querySelectorAll('.rvi').forEach(function(n){n.classList.remove('rvi');n.style.removeProperty('--i')})},1500)}})},{rootMargin:'0px 0px -10% 0px'});
    /* each section reveals its own pieces in reading order (heading, text, then cards), at most 6 steps of 80ms */
    var PIECES='.eb,.eyebrow,h1,h2,h3,.lead,.vsub,.ctas,.nums>div,.asof,.backed,.frow,.path,.quote,.lgwall,.lglink,.qa,.rung,.bt,.why3>li,p,.formcard,figure,.dx';
    document.querySelectorAll('main .sec > .wrap, main .sec.car > .track, main .launch > .wrap, main .wrap.hero.only').forEach(function(el){
      var list=[].slice.call(el.querySelectorAll(PIECES)).filter(function(n){
        if(n.closest('.tsteps')||n.closest('form'))return false;
        for(var p=n.parentElement;p&&p!==el;p=p.parentElement){if(p.matches(PIECES))return false}return true});
      if(!list.length)return;
      list.forEach(function(n,i){n.classList.add('rvi');n.style.setProperty('--i',Math.min(i,6))});
      el.classList.add('rv');el._rvn=list.length;io.observe(el);
    });
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);co.unobserve(e.target)}})},{threshold:.6});
    document.querySelectorAll('.nums b').forEach(function(el){co.observe(el)});
  }

  /* FAQ */
  document.querySelectorAll('.qa button').forEach(function(b){b.addEventListener('click',function(){var q=b.closest('.qa'),o=!q.classList.contains('open');q.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});

  /* carousels: arrows, mouse drag, snap */
  document.querySelectorAll('.car').forEach(function(sec){
    var tr=sec.querySelector('.track'),prev=sec.querySelector('.prev'),next=sec.querySelector('.next');if(!tr)return;
    function step(){var s=tr.querySelector('.quote');return s?s.offsetWidth+24:300}
    function up(){if(!prev)return;var max=tr.scrollWidth-tr.clientWidth-2;prev.disabled=tr.scrollLeft<=2;next.disabled=tr.scrollLeft>=max}
    if(prev){prev.onclick=function(){tr.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'})};next.onclick=function(){tr.scrollBy({left:step(),behavior:reduce?'auto':'smooth'})}}
    tr.addEventListener('scroll',function(){requestAnimationFrame(up)},{passive:true});addEventListener('resize',up);up();
    var d=null,moved=false;
    tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;d={x:e.clientX,l:tr.scrollLeft};moved=false});
    addEventListener('pointermove',function(e){if(!d)return;var dx=e.clientX-d.x;if(!moved&&Math.abs(dx)>4){moved=true;tr.classList.add('dragging')}if(moved)tr.scrollLeft=d.l-dx});
    addEventListener('pointerup',function(){if(!d)return;if(moved){tr.classList.remove('dragging');tr.scrollTo({left:Math.max(0,Math.round(tr.scrollLeft/step()))*step(),behavior:reduce?'auto':'smooth'})}d=null});
    tr.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
  });

  /* partner logos: View all opens the wall in place, rows alternate like windows (n, n+1, n) and fill the content width */
  var wall=document.getElementById('lgwall'),btn=document.querySelector('[aria-controls="lgwall"]');
  if(wall&&btn){
    var box=wall.querySelector('.lgextra'),base=[].slice.call(wall.querySelectorAll('.lgrow > *')),extra=[].slice.call(box.children),all=base.concat(extra),open=false,busy=false;
    function rowsFor(n){
      var it=all[0],cs=getComputedStyle(wall.querySelector('.lgrow')),g=parseFloat(cs.columnGap)||24,s=it.getBoundingClientRect().width,pc=getComputedStyle(wall.parentNode),W=wall.parentNode.clientWidth-parseFloat(pc.paddingLeft)-parseFloat(pc.paddingRight);
      var max=Math.max(2,Math.floor((W+g)/(s+g)));if(n<=max)return[n];
      var best=null;
      for(var a=max-1;a>=Math.max(1,max-4);a--){
        var rows=[],left=n,i=0;while(left>0){var c=Math.min(left,i%2?a+1:a);rows.push(c);left-=c;i++}
        var exp=(rows.length-1)%2?a+1:a,fill=rows[rows.length-1]/exp;
        if(fill>=.5)return rows;if(!best||fill>best.fill+.001)best={rows:rows,fill:fill};
      }
      return best.rows;
    }
    function build(items,counts){
      wall.querySelectorAll('.lgrow').forEach(function(r){r.remove()});
      var k=0;counts.forEach(function(c){var r=document.createElement('div');r.className='lgrow';for(var i=0;i<c;i++)r.appendChild(items[k++]);wall.insertBefore(r,box)});
    }
    function layout(){
      if(open){build(all,rowsFor(all.length))}
      else{build(base,[5,4,5]);extra.forEach(function(e){box.appendChild(e)})}
    }
    function flip(){
      var first=new Map();all.forEach(function(e){if(e.offsetParent)first.set(e,e.getBoundingClientRect())});
      var tk=document.querySelector('.lgtick'),sec0=wall.closest('section'),h0=sec0.offsetHeight;
      if(open&&tk){var tr=tk.getBoundingClientRect();tk.querySelectorAll('img').forEach(function(t){var r=t.getBoundingClientRect(),n=t.getAttribute('data-n');if(r.right<tr.left+24||r.left>tr.right-24)return;for(var i=0;i<all.length;i++){var e=all[i];if(e.alt===n&&!first.has(e)){first.set(e,r);break}}})}
      wall.classList.toggle('open',open);layout();
      var h1=sec0.offsetHeight;
      btn.setAttribute('aria-expanded',open);btn.querySelector('span').textContent=open?'Show less':'View all';
      if(open){var r=wall.getBoundingClientRect(),sec=wall.closest('section').getBoundingClientRect();
        if(r.bottom>innerHeight-24||sec.top<72)goTo(scrollY+sec.top-72)}
      if(reduce){busy=false;return}
      sec0.style.overflow='hidden';
      var ha=sec0.animate([{height:h0+'px'},{height:h1+'px'}],{duration:500,easing:EASE});
      ha.onfinish=function(){sec0.style.overflow='';busy=false};
      if(!open&&tk)tk.animate([{opacity:0},{opacity:1}],{duration:400,delay:100,easing:EASE,fill:'backwards'});
      var n=0;
      all.forEach(function(e){
        if(!e.offsetParent)return;var a=first.get(e),b=e.getBoundingClientRect();
        if(a)e.animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+(a.width/b.width)+')'},{transform:'none'}],{duration:500,easing:EASE});
        else e.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],{duration:400,delay:150+(n++)*12,easing:EASE,fill:'backwards'});
      });
    }
    btn.addEventListener('click',function(){
      if(busy)return;busy=true;open=!open;
      if(!open&&!reduce){
        var outs=extra.map(function(e){return e.animate([{opacity:1},{opacity:0}],{duration:200,easing:EASE,fill:'forwards'})});
        setTimeout(function(){flip();outs.forEach(function(a){a.cancel()})},200);
      }else flip();
    });
    var rt;addEventListener('resize',function(){if(!open)return;clearTimeout(rt);rt=setTimeout(layout,120)});
    /* grid logos: the school's name sits above the logo, never under the cursor (comment 95470979) */
    var tip=document.createElement('div');tip.className='lgtip';tip.setAttribute('aria-hidden','true');document.body.appendChild(tip);
    wall.querySelectorAll('img[title]').forEach(function(i){i.removeAttribute('title')});
    function showTip(i){var r=i.getBoundingClientRect();tip.textContent=i.alt;tip.style.left=(r.left+r.width/2)+'px';tip.style.top=(r.top-8)+'px';tip.classList.add('on')}
    wall.addEventListener('mouseover',function(e){var i=e.target.closest('img');if(i&&i.alt)showTip(i)});
    wall.addEventListener('mouseout',function(e){if(e.target.closest('img'))tip.classList.remove('on')});
    addEventListener('scroll',function(){tip.classList.remove('on')},{passive:true});
  }

  /* consultation form */
  var form=document.getElementById('lead');
  if(form){
    var chips=[].slice.call(form.querySelectorAll('#gchips button'));
    chips.forEach(function(c){c.addEventListener('click',function(){c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true');c.closest('.fld').classList.remove('bad')})});
    form.querySelectorAll('input,select,textarea').forEach(function(el){['input','change'].forEach(function(ev){el.addEventListener(ev,function(){var f=el.closest('.fld');if(f)f.classList.remove('bad');if(el.id==='f-ok'){var ce=form.querySelector('.cerr');if(ce)ce.classList.remove('show')}})})});
    function vis(el){return el&&el.offsetParent!==null}
    form.addEventListener('submit',function(e){
      e.preventDefault();var first=null;
      function bad(el,c){if(!vis(el))return;if(c){el.closest('.fld').classList.add('bad');if(!first)first=el}}
      bad(form['f-name'],!form['f-name'].value.trim());bad(form['f-role'],!form['f-role'].value);
      bad(form['f-school'],!form['f-school'].value.trim());bad(form['f-email'],!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form['f-email'].value.trim()));if(form['f-phone'])bad(form['f-phone'],!/^\+?[\d\s()-]{7,20}$/.test(form['f-phone'].value.trim()));if(chips.length&&vis(chips[0]))bad(chips[0],!chips.some(function(c){return c.getAttribute('aria-pressed')==='true'}));
      bad(form['f-size'],!form['f-size'].value);if(form['f-msg'])bad(form['f-msg'],!form['f-msg'].value.trim());
      var ok=document.getElementById('f-ok');if(vis(ok)&&!ok.checked){form.querySelector('.cerr').classList.add('show');if(!first)first=ok}
      if(first){first.focus();return}
      var b=document.getElementById('send'),er=document.getElementById('send-error');if(er)er.classList.remove('show');b.disabled=true;b.classList.add('is-loading');b.setAttribute('aria-busy','true');b.querySelector('span').textContent='Submitting';
      setTimeout(function(){b.classList.remove('is-loading');b.removeAttribute('aria-busy');if(!navigator.onLine||/[?&]fail\b/.test(location.search)){b.disabled=false;b.querySelector('span').textContent='I\'m interested to learn more';if(er)er.classList.add('show');return}b.classList.add('is-sent');b.querySelector('span').textContent='Submitted';var st=document.getElementById('send-status');if(st)st.textContent='Submitted. Our sales team will reach out to set a presentation meeting.'},900);
    });
  }
})();
