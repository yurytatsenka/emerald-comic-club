'use strict';
const byId=id=>document.getElementById(id);
const frames=[
 {en:"Thanks for coming in. Tell me about yourself.",ru:"Спасибо, что пришли. Расскажите о себе.",alt:"Майло на собеседовании перед рекрутером.",tail:80,left:18,width:79,height:22},
 {en:"What’s your greatest weakness?",ru:"В чём ваша главная слабость?",alt:"Рекрутер задаёт вопрос.",tail:74,left:27,width:70,height:24},
 {en:"This. One touch and I lose my superpowers.",ru:"Вот это. Одно прикосновение — и я теряю суперспособности.",alt:"Майло показывает странный фиолетовый камень.",tail:30,left:5,width:90,height:19,font:3.6},
 {en:"… I meant at work.",ru:"…Я имела в виду на работе.",alt:"Рекрутер смотрит на камень в замешательстве.",tail:70,left:31,width:65,height:21},
 {en:"For example, are you a perfectionist?",ru:"Например, вы перфекционист?",alt:"Рекрутер пытается уточнить вопрос.",tail:80,left:18,width:79,height:21},
 {en:"Job interviews. Definitely job interviews.",ru:"Собеседования. Точно, собеседования.",alt:"Майло отвечает с улыбкой, рекрутер смотрит на него.",tail:15,left:30,width:67,height:23,font:3.7}
];
let current=0,selected=frames[0],restoring=false;
const key='super-ordinary-episode-1-position';
try{current=Math.max(0,Math.min(frames.length-1,Number(localStorage.getItem(key))||0));selected=frames[current]}catch{}
const host=byId('superFrames');
function update(){
  byId('adultCounter').textContent='Кадр '+(current+1)+' / '+frames.length;
  byId('adultPrev').disabled=current===0;
  byId('adultNext').disabled=current===frames.length-1;
  byId('adultProgress').style.width=100*(current+1)/frames.length+'%';
  try{localStorage.setItem(key,String(current))}catch{}
}
function go(i){current=Math.max(0,Math.min(frames.length-1,i));selected=frames[current];update();restoring=true;host.children[current].scrollIntoView({block:'start',behavior:'auto'});requestAnimationFrame(()=>{restoring=false})}
for(const [i,f] of frames.entries()){
  const card=document.createElement('article');card.className='super-frame';card.dataset.index=i;card.style.aspectRatio='3 / 2';card.setAttribute('aria-label','Кадр '+(i+1));
  const img=document.createElement('img');img.className='super-art';img.src='./super-01.webp';img.alt=f.alt;img.style.left=-(i%2)*100+'%';img.style.top=-Math.floor(i/2)*100+'%';card.append(img);
  const b=document.createElement('button');b.type='button';b.className='speech';b.style.setProperty('--tail',f.tail+'%');for(const prop of ['left','width','height'])if(f[prop])b.style.setProperty('--'+prop,f[prop]+'%');if(f.font)b.style.setProperty('--font',f.font+'cqw');b.lang='en';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',f.en);
  const s=document.createElement('span');s.textContent=f.en;b.append(s);
  b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.lang=on?'ru':'en';s.textContent=on?f.ru:f.en;b.setAttribute('aria-label',s.textContent);current=i;selected=f;update()};
  card.append(b);host.append(card);
}
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.documentElement.classList.add('keyboard-nav')});
document.addEventListener('pointerdown',()=>document.documentElement.classList.remove('keyboard-nav'),{passive:true});
byId('adultPrev').onclick=()=>go(current-1);byId('adultNext').onclick=()=>go(current+1);byId('restart').onclick=()=>{for(const [i,b] of [...host.querySelectorAll('.speech')].entries()){b.setAttribute('aria-pressed','false');b.lang='en';b.firstElementChild.textContent=frames[i].en;b.setAttribute('aria-label',frames[i].en)}go(0)};
byId('adultSpeak').onclick=()=>{if(!('speechSynthesis'in window)){alert('Озвучивание недоступно в этом браузере.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(selected.en);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)};
window.addEventListener('scroll',()=>{if(restoring)return;let best=current,max=0;const bottom=innerHeight-byId('adultNav').offsetHeight;for(const el of host.children){const r=el.getBoundingClientRect(),visible=Math.max(0,Math.min(r.bottom,bottom)-Math.max(0,r.top));if(visible>max){max=visible;best=Number(el.dataset.index)}}if(best!==current){current=best;selected=frames[current];update()}},{passive:true});
update();if(current>0)requestAnimationFrame(()=>go(current));
if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

