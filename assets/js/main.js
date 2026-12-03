(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var AC=['Easy stroll','Steady walk','Brisk hike','Running or climbing'],WD=['Calm','Light breeze','Windy','Very windy'];
function wt(){var t=+$('wt-t').value,a=+$('wt-a').value,w=+$('wt-w').value;$('wt-tv').textContent=t+' °C';$('wt-av').textContent=AC[a-1];$('wt-wv').textContent=WD[w];
 var heat=t+a*5-w*3,n,h,x,col,L=['A wicking base layer next to the skin'];
 if(heat>=24){n='100';h='Light fleece, or none at all';x='You will warm up fast. Carry a 100 weight fleece for stops and breaks.';col='#8FB3A6';}
 else if(heat>=14){n='100';h='100 weight: light and breathable';x='Enough warmth for the cool start, and it will not overheat you on the move.';col='#8FB3A6';L.push('100 weight fleece as your mid layer');}
 else if(heat>=4){n='200';h='200 weight: the all-rounder';x='Warm, versatile and comfortable at most paces.';col='#E07B39';L.push('200 weight fleece');}
 else{n='300';h='300 weight: maximum warmth';x='Thick, lofty and cosy. Unzip when you climb so you do not overheat.';col='#B85A1E';L.push('300 weight fleece, or 200 plus an insulated jacket');}
 if(w>=1)L.push('A wind shell on top: fleece lets the breeze through');if(t<=0)L.push('Hat and gloves; you lose a lot of heat from head and hands');
 $('wt-n').textContent=n;$('wt-h').textContent=h;$('wt-x').textContent=x;$('wt-s').style.background=col;$('wt-l').innerHTML=L.map(function(s){return '<li>'+s+'</li>';}).join('');}
if($('wt-t')){['wt-t','wt-a','wt-w'].forEach(function(i){$(i).addEventListener('input',wt);});wt();}
var T='cool',W='0',R='0';function ly(){var base=true,fleece=T!=='mild',ins=T==='freezing'||(T==='cold'&&W==='2'),shell=W!=='0'||R!=='0',hat=T==='cold'||T==='freezing';
 [['ly-b',base],['ly-f',fleece],['ly-i',ins],['ly-s',shell],['ly-h',hat]].forEach(function(p){$(p[0]).style.opacity=p[1]?(p[0]==='ly-s'?.85:1):0;});
 var it=[['#8FB3A6','Base layer',base,'Wicks sweat away'],['#E07B39',T==='freezing'||T==='cold'?'200 to 300 weight fleece':'100 to 200 weight fleece',fleece,'Your warm middle'],['#5B6B8C','Insulated jacket',ins,'Extra warmth for stops'],['#24423A',R!=='0'?'Waterproof shell':'Wind shell',shell,R==='2'?'Fully waterproof, hood up':'Blocks the breeze'],['#E07B39','Hat and gloves',hat,'Small, light, very effective']];
 $('ly-l').innerHTML=it.map(function(x){return '<li class="'+(x[2]?'':'off')+'"><i style="background:'+x[0]+'"></i><span><b>'+x[1]+'</b><br>'+x[3]+'</span></li>';}).join('');}
function seg(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});ly();});});}
if($('ly-l')){seg('ly-t',function(v){T=v;});seg('ly-w',function(v){W=v;});seg('ly-r',function(v){R=v;});ly();}
})();
