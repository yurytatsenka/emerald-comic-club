'use strict';
const $ = id => document.getElementById(id);
const page = $('page'), viewport = $('viewport'), frameList = $('frames');
const measure = document.createElement('canvas').getContext('2d');
const FONT = '"Trebuchet MS",Arial,sans-serif';
const mobile = matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 1024px)');
const storageKey = 'emerald-comic-reading-v3';
function loadReading(){
  try{
    const v=JSON.parse(localStorage.getItem(storageKey));
    return {
      chapter: Number.isInteger(v?.chapter)&&v.chapter>=0&&v.chapter<chapters.length?v.chapter:0,
      positions:chapters.map((_,i)=>Math.max(0,Math.min(frames[i].length-1,Number.isInteger(v?.positions?.[i])?v.positions[i]:0)))
    };
  }catch{return {chapter:0,positions:chapters.map(()=>0)}}
}
const reading=loadReading();
let chapter=reading.chapter, mode=mobile.matches?'frames':'page', explicitMode=false;
let zoom=0,hints=false,lastBubble=null,currentFrame=reading.positions[chapter],restoring=false,scrollPending=false;
const translated=chapters.map(()=>new Set());
function saveReading(){
  reading.chapter=chapter;
  if(mode==='frames')reading.positions[chapter]=currentFrame;
  try{localStorage.setItem(storageKey,JSON.stringify(reading))}catch{}
}
function wrapText(text,maxWidth,size){
  measure.font='italic 600 '+size+'px '+FONT;
  const lines=[];let line='';
  for(const word of text.split(/\s+/)){
    const next=line?line+' '+word:word;
    if(line&&measure.measureText(next).width>maxWidth){lines.push(line);line=word}else line=next;
  }
  if(line)lines.push(line);
  return lines;
}
function fitText(text,w,h){
  for(let size=23;size>=8;size-=.25){
    const lines=wrapText(text,w-8,size);
    if(lines.length*size*1.12<=h-5&&lines.every(s=>measure.measureText(s).width<=w-8))return{size,lines};
  }
  return{size:8,lines:wrapText(text,w-8,8)};
}
function paint(el,i){
  const b=chapters[chapter].bubbles[i],on=translated[chapter].has(i);
  el.classList.toggle('translated',on);
  el.setAttribute('aria-pressed',String(on));
  el.setAttribute('aria-label',on?b[2]:b[1]);
  el.lang=on?'ru':'en';
  el.replaceChildren();
  if(!on)return;
  const [x,y,w,h]=b[0],[tx,ty,tw,th,paper,curve]=textAreas[chapter][i];
  const box=document.createElement('span');box.className='inline-translation';box.lang='ru';
  const fit=fitText(b[2],tw,th);
  box.style.cssText='left:'+((tx-x)/w*100)+'%;top:'+((ty-y)/h*100)+'%;width:'+(tw/w*100)+'%;height:'+(th/h*100)+'%;--paper:'+paper+';--curve:'+curve+';--fs:'+fit.size;
  for(const line of fit.lines){const row=document.createElement('span');row.textContent=line;box.append(row)}
  el.append(box);
}
function setAudioEnabled(on){$('speak').disabled=!on;$('frameSpeak').disabled=!on}
function toggle(el,i){
  const active=translated[chapter];
  if(active.has(i))active.delete(i);else active.add(i);
  lastBubble=i;setAudioEnabled(true);paint(el,i);
}
function hot(parent,i,crop){
  const [x,y,w,h]=chapters[chapter].bubbles[i][0], [cx,cy,cw,ch]=crop;
  const el=document.createElement('button');
  el.type='button';el.className='hot';el.dataset.bubble=i;
  el.style.cssText='left:'+((x-cx)/cw*100)+'%;top:'+((y-cy)/ch*100)+'%;width:'+(w/cw*100)+'%;height:'+(h/ch*100)+'%';
  el.onclick=()=>toggle(el,i);parent.append(el);paint(el,i);
}
function setZoom(){
  if(mode!=='page')return;
  const w=viewport.clientWidth;
  const newWidth=Math.max(w,[w,Math.max(w*1.65,850),Math.max(w*2.4,1536)][zoom]);
  page.style.width=newWidth+'px';page.style.setProperty('--unit',(newWidth/1536)+'px');
  $('zoom').textContent=['＋ Увеличить','＋ Ещё крупнее','− Уменьшить'][zoom];
}
function updateFrameUnits(){
  if(mode!=='frames')return;
  for(const el of frameList.children)el.style.setProperty('--unit',(el.clientWidth/Number(el.dataset.sourceWidth))+'px');
}
function frameCard(c,def,index){
  const [x,y,w,h,ids]=def;
  const el=document.createElement('article');
  el.className='frame';el.dataset.frame=index;el.dataset.sourceWidth=w;
  el.setAttribute('aria-label','Кадр '+(index+1));
  el.style.aspectRatio=w+' / '+h;
  const img=document.createElement('img');
  img.src=c.image;
  img.alt='Иллюстрация кадра '+(index+1);
  img.draggable=false;
  img.loading='eager';
  img.decoding='async';
  img.style.cssText='width:'+(1536/w*100)+'%;left:'+(-x/w*100)+'%;top:'+(-y/h*100)+'%';
  el.append(img);
  ids.forEach(i=>hot(el,i,[x,y,w,h]));
  return el;
}
function updateNav(){
  const count=frames[chapter].length;
  $('frameCounter').textContent='Кадр '+(currentFrame+1)+' / '+count;
  $('frameProgress').style.width=((currentFrame+1)/count*100)+'%';
  $('prevFrame').disabled=chapter===0&&currentFrame===0;
  $('nextFrame').disabled=chapter===chapters.length-1&&currentFrame===count-1;
  $('prevFrame').setAttribute('aria-label',currentFrame===0?'Предыдущая глава':'Предыдущий кадр');
  $('nextFrame').setAttribute('aria-label',currentFrame===count-1?'Следующая глава':'Следующий кадр');
}
function scrollToFrame(n,behavior='auto',showHeader=false){
  if(mode!=='frames')return;
  const cards=frameList.children;
  currentFrame=Math.max(0,Math.min(cards.length-1,n));
  restoring=true;updateNav();saveReading();
  if(showHeader&&currentFrame===0)window.scrollTo({top:0,behavior});
  else cards[currentFrame]?.scrollIntoView({block:'start',behavior});
  clearTimeout(scrollToFrame.timer);
  scrollToFrame.timer=setTimeout(()=>{restoring=false;onReadingScroll()},behavior==='smooth'?500:80);
}
function onReadingScroll(){
  if(mode!=='frames'||restoring||scrollPending)return;
  scrollPending=true;requestAnimationFrame(()=>{
    scrollPending=false;if(restoring||mode!=='frames')return;
    const y=Math.min(120,window.innerHeight*.22);
    let found=0;
    for(const el of frameList.children){if(el.getBoundingClientRect().top<=y)found=Number(el.dataset.frame);else break}
    // A short last frame can be visible although it cannot scroll all the way to the top.
    if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-8)found=frameList.children.length-1;
    if(found!==currentFrame){currentFrame=found;updateNav();saveReading()}
  });
}
function render({restore=true}={}){
  const c=chapters[chapter],isFrames=mode==='frames';
  document.body.classList.toggle('frames-mode',isFrames);
  viewport.hidden=isFrames;frameList.hidden=!isFrames;$('frameNav').hidden=!isFrames;
  $('pageHelp').hidden=isFrames;$('frameHelp').hidden=!isFrames;
  $('title').textContent='Chapter '+(chapter+1)+' · '+c.title;
  $('c0').classList.toggle('active',chapter===0);$('c1').classList.toggle('active',chapter===1);
  $('c0').setAttribute('aria-pressed',String(chapter===0));$('c1').setAttribute('aria-pressed',String(chapter===1));
  $('modeFrames').classList.toggle('active',isFrames);$('modePage').classList.toggle('active',!isFrames);
  $('modeFrames').setAttribute('aria-pressed',String(isFrames));$('modePage').setAttribute('aria-pressed',String(!isFrames));
  $('prevChapter').disabled=chapter===0;$('nextChapter').disabled=chapter===chapters.length-1;
  $('status').textContent='Глава '+(chapter+1)+' из '+chapters.length+' · '+c.bubbles.length+' надписей';
  page.querySelectorAll('.hot').forEach(el=>el.remove());frameList.replaceChildren();
  page.classList.toggle('hints',hints);frameList.classList.toggle('hints',hints);
  if(isFrames){
    restoring=true;
    frames[chapter].forEach((f,i)=>frameList.append(frameCard(c,f,i)));
    updateFrameUnits();
    currentFrame=restore?reading.positions[chapter]:0;updateNav();saveReading();
    requestAnimationFrame(()=>{updateFrameUnits();scrollToFrame(currentFrame,'auto',true)});
  }else{
    restoring=false;
    $('art').src=c.image;
    c.bubbles.forEach((_,i)=>hot(page,i,[0,0,1536,1024]));
    setZoom();viewport.scrollLeft=0;viewport.scrollTop=0;window.scrollTo(0,0);
    saveReading();
  }
}
function change(n){
  if(n===chapter||n<0||n>=chapters.length)return;
  saveReading();
  if('speechSynthesis'in window)speechSynthesis.cancel();
  chapter=n;lastBubble=null;setAudioEnabled(false);render();
}
function setMode(next,manual=true){
  if(manual)explicitMode=true;
  if(next===mode)return;
  saveReading();mode=next;render();
}
function speak(){
  if(lastBubble===null)return;
  if(!('speechSynthesis'in window)){alert('Озвучивание недоступно в этом браузере.');return}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(chapters[chapter].bubbles[lastBubble][1]);
  u.lang='en-US';u.rate=.78;speechSynthesis.speak(u);
}
$('c0').onclick=()=>change(0);$('c1').onclick=()=>change(1);
$('prevChapter').onclick=()=>change(chapter-1);$('nextChapter').onclick=()=>change(chapter+1);
$('modeFrames').onclick=()=>setMode('frames');$('modePage').onclick=()=>setMode('page');
$('zoom').onclick=()=>{zoom=(zoom+1)%3;setZoom()};
$('hints').onclick=()=>{
  hints=!hints;page.classList.toggle('hints',hints);frameList.classList.toggle('hints',hints);
  $('hints').setAttribute('aria-pressed',String(hints));$('hints').classList.toggle('active',hints);
};
$('speak').onclick=speak;$('frameSpeak').onclick=speak;
$('prevFrame').onclick=()=>{if(currentFrame>0)scrollToFrame(currentFrame-1,'smooth');else if(chapter>0){reading.positions[chapter-1]=frames[chapter-1].length-1;change(chapter-1)}};
$('nextFrame').onclick=()=>{if(currentFrame<frames[chapter].length-1)scrollToFrame(currentFrame+1,'smooth');else if(chapter<chapters.length-1){reading.positions[chapter+1]=0;change(chapter+1)}};
window.addEventListener('scroll',onReadingScroll,{passive:true});
window.addEventListener('pagehide',saveReading);
window.addEventListener('resize',()=>{setZoom();updateFrameUnits()});
if('ResizeObserver'in window)new ResizeObserver(updateFrameUnits).observe(frameList);
if(mobile.addEventListener)mobile.addEventListener('change',()=>{if(!explicitMode)setMode(mobile.matches?'frames':'page',false)});
render();
if('serviceWorker'in navigator&&location.protocol!=='file:'){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline setup:',e)));
}
