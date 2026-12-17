'use strict';
const byId=id=>document.getElementById(id);
const daily=document.body.dataset.series==='daily-comics';
const seriesSlug=daily?'daily-comics':'super-ordinary';
const seriesTitle=daily?'Daily Comics':'Super Ordinary';
const episodeList=daily?DAILY_EPISODES:SUPER_EPISODES;
const episode=episodeList.find(e=>String(e.id)===new URLSearchParams(location.search).get('episode'))||episodeList[0];
const frames=episode.frames;
let current=0,selected=frames[0].en?frames[0]:null,restoring=false;
const key=seriesSlug+'-episode-'+episode.id+'-position';
const ratingKey=seriesSlug+'-episode-'+episode.id+'-rating';
const host=byId('superFrames');
const hrefFor=id=>'./'+seriesSlug+'.html?episode='+id;
const title=byId('episodeTitle');title.textContent=episode.title;
byId('episodeMeta').textContent=episode.level+' · '+episode.minutes+' мин · '+frames.length+' кадров';
document.title=episode.title+' · '+seriesTitle;
for(const ep of episodeList){const a=document.createElement('a');a.href=hrefFor(ep.id);if(ep.id===episode.id)a.setAttribute('aria-current','page');const s=document.createElement('span');s.textContent='Эпизод '+ep.id+' · '+ep.minutes+' мин';a.append(s,document.createTextNode(ep.title));byId('episodePicker').append(a)}
if(episodeList.length>1){const other=episodeList.find(e=>e.id===episode.id+1)||episodeList[0];byId('otherEpisode').href=hrefFor(other.id);byId('otherEpisode').textContent='Читать: '+other.title;}
else{byId('episodePicker').hidden=true;byId('otherEpisode').hidden=true;}
try{current=Math.max(0,Math.min(frames.length-1,Number(localStorage.getItem(key))||0));selected=frames[current].en?frames[current]:null}catch{}
function update(){
  byId('adultCounter').textContent='Кадр '+(current+1)+' / '+frames.length;
  byId('adultPrev').disabled=current===0;
  byId('adultNext').disabled=current===frames.length-1;
  byId('adultSpeak').disabled=!selected;
  byId('adultWords').disabled=!selected;
  byId('adultProgress').style.width=100*(current+1)/frames.length+'%';
  try{localStorage.setItem(key,String(current))}catch{}
}
function go(i){current=Math.max(0,Math.min(frames.length-1,i));selected=frames[current].en?frames[current]:null;update();restoring=true;host.children[current].scrollIntoView({block:'start',behavior:'auto'});requestAnimationFrame(()=>{restoring=false})}
function fitSpeech(b){
 const s=b.firstElementChild;if(!s||!b.clientWidth||!b.clientHeight)return;
 s.style.fontSize='';let size=parseFloat(getComputedStyle(b).fontSize);
 const availH=b.clientHeight-parseFloat(getComputedStyle(b).paddingTop)-parseFloat(getComputedStyle(b).paddingBottom);
 while(size>10&&(s.scrollHeight>availH+.5||s.scrollWidth>b.clientWidth)){size-=.4;s.style.fontSize=size+'px'}
}
function setLanguage(b,f,on){b.setAttribute('aria-pressed',String(on));b.lang=on?'ru':'en';b.firstElementChild.textContent=on?f.ru:f.en;b.setAttribute('aria-label',b.firstElementChild.textContent);fitSpeech(b)}
for(const [i,f] of frames.entries()){
  const card=document.createElement('article');card.className='super-frame';card.dataset.index=i;card.style.aspectRatio=episode.ratio;card.setAttribute('aria-label','Кадр '+(i+1));
  const img=document.createElement('img');img.className='super-art';img.src=episode.image;img.alt=f.alt;img.style.width=episode.columns*100+'%';img.style.height=episode.rows*100+'%';img.style.left=-(i%episode.columns)*100+'%';img.style.top=-Math.floor(i/episode.columns)*100+'%';card.append(img);
  if(f.caption){
    const t=document.createElement('button');t.type='button';t.className='frame-caption';t.textContent=f.caption.en;t.lang='en';t.setAttribute('aria-pressed','false');
    t.onclick=()=>{const on=t.getAttribute('aria-pressed')!=='true';t.setAttribute('aria-pressed',String(on));t.textContent=on?f.caption.ru:f.caption.en;t.lang=on?'ru':'en';};
    card.append(t);
  }
  if(f.en){
    const b=document.createElement('button');b.type='button';b.className='speech';b.style.setProperty('--tail',f.tail+'%');
    for(const prop of ['left','width','height','top'])if(f[prop]!=null)b.style.setProperty('--'+prop,f[prop]+'%');
    if(f.font)b.style.setProperty('--font',f.font+'cqw');
    b.lang='en';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',f.en);
    const s=document.createElement('span');s.textContent=f.en;b.append(s);
    b.onclick=()=>{setLanguage(b,f,b.getAttribute('aria-pressed')!=='true');current=i;selected=f;update()};
    card.append(b);
  }
  host.append(card);
}
function refit(){for(const b of host.querySelectorAll('.speech'))fitSpeech(b)}
requestAnimationFrame(refit);
window.addEventListener('resize',refit,{passive:true});
if('ResizeObserver'in window)new ResizeObserver(refit).observe(host);
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.documentElement.classList.add('keyboard-nav')});
document.addEventListener('pointerdown',()=>document.documentElement.classList.remove('keyboard-nav'),{passive:true});
byId('adultPrev').onclick=()=>go(current-1);byId('adultNext').onclick=()=>go(current+1);
byId('restart').onclick=()=>{for(const [i,card] of [...host.children].entries()){const b=card.querySelector('.speech');if(b)setLanguage(b,frames[i],false);const t=card.querySelector('.frame-caption');if(t){t.lang='en';t.textContent=frames[i].caption.en;t.setAttribute('aria-pressed','false')}}go(0)};
byId('adultSpeak').onclick=()=>{if(!selected)return;if(!('speechSynthesis'in window)){alert('Озвучивание недоступно в этом браузере.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(selected.en);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)};
window.addEventListener('scroll',()=>{if(restoring)return;let best=current,max=0;const bottom=innerHeight-byId('adultNav').offsetHeight;for(const el of host.children){const r=el.getBoundingClientRect(),visible=Math.max(0,Math.min(r.bottom,bottom)-Math.max(0,r.top));if(visible>max){max=visible;best=Number(el.dataset.index)}}if(best!==current){current=best;selected=frames[current].en?frames[current]:null;update()}},{passive:true});
let rating=null;
try{rating=localStorage.getItem(ratingKey)}catch{}
function showRating(){byId('funny').setAttribute('aria-pressed',String(rating==='funny'));byId('notFunny').setAttribute('aria-pressed',String(rating==='notFunny'));byId('ratingStatus').textContent=rating?'Оценка сохранена на этом устройстве.':''}
for(const value of ['funny','notFunny'])byId(value).onclick=()=>{rating=value;try{localStorage.setItem(ratingKey,value)}catch{}showRating()};
showRating();update();if(current>0)requestAnimationFrame(()=>go(current));
if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

