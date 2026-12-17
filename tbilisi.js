'use strict';
const byId = id => document.getElementById(id);
const frameHost = byId('adultFrames');
const key = 'tbilisi-paradox-reading-v1';
let selected = null, current = 0, hints = false, restoring = false;
try { current = Math.max(0, Math.min(TBILISI_FRAMES.length-1, Number(localStorage.getItem(key))||0)); } catch {}
function update(){
  byId('adultCounter').textContent = 'Кадр '+(current+1)+' / '+TBILISI_FRAMES.length;
  byId('adultStatus').textContent = TBILISI_FRAMES.length === 1 ? 'Первый кадр' : 'Глава 1 · '+TBILISI_FRAMES.length+' кадров';
  byId('adultPrev').disabled=current===0;
  byId('adultNext').disabled=current===TBILISI_FRAMES.length-1;
  byId('adultProgress').style.width=((current+1)/TBILISI_FRAMES.length*100)+'%';
  try{localStorage.setItem(key,String(current))}catch{}
}
function go(index){
  current=Math.max(0,Math.min(TBILISI_FRAMES.length-1,index));update();
  restoring=true;
  frameHost.children[current]?.scrollIntoView({block:'start',behavior:'auto'});
  requestAnimationFrame(()=>{restoring=false});
}
for (const [i,f] of TBILISI_FRAMES.entries()){
  const [x,y,w,h]=f.crop, card=document.createElement('article');
  card.className='adult-frame';card.style.aspectRatio=w+' / '+h;card.setAttribute('aria-label','Кадр '+(i+1));card.dataset.index=i;
  const img=document.createElement('img');img.src=f.image;img.alt=f.alt;img.className='adult-art';
  img.style.cssText='width:'+(f.sourceWidth/w*100)+'%;left:'+(-x/w*100)+'%;top:'+(-y/h*100)+'%';
  card.append(img);
  for(const b of f.captions){
    const [bx,by,bw,bh]=b.rect, btn=document.createElement('button');
    btn.className='caption-toggle';btn.type='button';btn.lang='en';btn.setAttribute('aria-label',b.en);btn.setAttribute('aria-pressed','false');
    btn.style.cssText='left:'+((bx-x)/w*100)+'%;top:'+((by-y)/h*100)+'%;width:'+(bw/w*100)+'%;height:'+(bh/h*100)+'%;--caption-paper:'+(b.paper||'#f5e9ce')+';color:'+(b.ink||'#221c18')+';transform:rotate('+(b.rotate||0)+'deg);border-radius:'+((b.curve||0)/w*100)+'cqw;--caption-font:'+((b.font||16)/w*100)+'cqw';
    const span=document.createElement('span');span.textContent=b.ru;btn.append(span);
    btn.addEventListener('click',()=>{
      const on=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',String(on));btn.lang=on?'ru':'en';btn.setAttribute('aria-label',on?b.ru:b.en);
      selected=b;current=i;update();byId('adultSpeak').disabled=false;byId('adultWords').disabled=false;
    });card.append(btn);
  }
  frameHost.append(card);
}
byId('adultHints').onclick=()=>{hints=!hints;frameHost.classList.toggle('show-hints',hints);byId('adultHints').setAttribute('aria-pressed',String(hints));byId('adultHints').classList.toggle('active',hints)};
byId('adultPrev').onclick=()=>go(current-1);
byId('adultNext').onclick=()=>go(current+1);
byId('adultSpeak').onclick=()=>{if(!selected)return;if(!('speechSynthesis' in window)){alert('Озвучивание недоступно в этом браузере.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(selected.en);u.lang='en-US';u.rate=.86;speechSynthesis.speak(u)};
window.addEventListener('scroll',()=>{if(restoring)return;let index=current,maxVisible=0;const bottom=innerHeight-byId('adultNav').offsetHeight;for(const el of frameHost.children){const r=el.getBoundingClientRect();const visible=Math.max(0,Math.min(r.bottom,bottom)-Math.max(r.top,0));if(visible>maxVisible){maxVisible=visible;index=Number(el.dataset.index)}}if(index!==current){current=index;update()}},{passive:true});
update();
if(current>0)requestAnimationFrame(()=>go(current));
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
