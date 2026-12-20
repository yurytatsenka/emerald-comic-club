'use strict';
// A deliberately curated context glossary; English and Russian are stored locally.
(() => {
 const entries = [
 ['be going to','собираться что-либо сделать','going to'],
 ['marry','жениться на / выйти замуж за','marry'],
 ['say yes','согласиться (на предложение)','said yes'],
 ['same problem','та же проблема','same problem'],
 ['turn out to be','оказываться','turns out to be'],
 ['relax','успокойся; расслабься','relax'],
 ['real father','настоящий отец','real father'],
 ['honey','дорогой / дорогая','honey'],
 ['steal','красть','stole'],
 ['cape','плащ','cape'],
 ['return it','вернуть это','return it'],
 ['by tomorrow','до завтра','by tomorrow'],
 ['name the thief','назвать имя вора','name the thief'],
 ['thief','вор','thief'],
 ['that was quick','вот это скорость; как быстро','that was quick'],
 ['thanks for coming in','спасибо, что пришли','thanks for coming in'],
 ['tell me about yourself','расскажите о себе','tell me about yourself'],
 ['greatest weakness','самая большая слабость','greatest weakness'],
 ['one touch','одно прикосновение','one touch'],
 ['lose','терять','lose my'],
 ['superpowers','суперспособности','superpowers'],
 ['I meant','я имел(а) в виду','i meant'],
 ['at work','на работе','at work'],
 ['for example','например','for example'],
 ['perfectionist','перфекционист','perfectionist'],
 ['job interview','собеседование','job interview'],
 ['definitely','определённо, точно','definitely'],
  ['go home','идти / возвращаться домой','go home'],
  ['tonight','сегодня вечером / этой ночью','tonight'],
  ['very funny','очень смешно (часто с сарказмом)','very funny'],
  ['yesterday','вчера','yesterday'],
  ['walk away','уйти, оставить всё как есть','walked away'],
  ['should have','следовало (но действие не произошло)','should have'],
  ['be late','опаздывать','you’re late'],
  ['version','версия; вариант реальности','version'],
  ['daughter','дочь','daughter'],
  ['disappear','исчезать','disappeared'],
  ['three days ago','три дня назад','three days ago'],
  ['call the police','позвонить в полицию','call the police'],
  ['had never been','никогда до того не был','had never been'],
  ['father','отец','father'],
  ['warning','предупреждение','warning'],
  ['send a message','отправлять сообщение','send that message'],
  ['happen to','случаться с кем-либо','happened to'],
  ['mother','мать','mother'],
  ['make a mistake','совершать ошибку','made a terrible mistake'],
  ['terrible','ужасный','terrible'],
  ['die','умирать','died'],
  ['last winter','прошлой зимой','last winter'],
  ['offer','предлагать','offered'],
  ['a way to','способ что-либо сделать','a way to'],
  ['change','изменять','change that'],
  ['bring back','возвращать; вернуть кого-либо','bring her back'],
  ['think','думать, полагать','thought'],
  ['price','цена, которую приходится заплатить','the price'],
  ['alive','живой, в живых','alive'],
  ['world','мир','your world'],
  ['find','находить, отыскать','find her'],
  ['forget','забывать','forget her'],
  ['before','прежде чем','before you'],
  // Daily Comics: The Broken Window
  ['whose','чей','whose'],
  ['break (broke)','разбить (разбил)','broke'],
  ['fix','чинить, ремонтировать','fix it'],
  ['honest','честный','honest'],
  ['All done.','Готово.','all done'],
  ["That's … , please.",'С вас … (о цене)',"that's sixty dollars, please"],
  ["…, aren't you?",'…, не так ли? (разделительный вопрос)',"aren't you"],
  ['I\'ve never seen him before.','Впервые его вижу.','never seen him before'],
  ['need','нуждаться; нужно','needed'],
  // Daily Comics: Don't Forget!
  ["so you don't forget",'чтобы ты не забыл',"so you don't forget"],
  ['never forget anything','никогда ничего не забывать','never forget anything'],
  ['remind somebody of something','напоминать кому-то о чём-то','remind me of'],
  ["can't remember",'не могу вспомнить',"can't remember"],
  ['be afraid to do something','бояться что-то сделать','afraid to'],
  ['What was it for?','Для чего это было? Зачем?','what was the x for'],
  ['too scared to','слишком напуган, чтобы','too scared to'],
  ['come home early','приходить домой пораньше','come home early'],
 ];
 const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
 const id=s=>norm(s);
 const storage='tbilisi-vocab-v1';
 const DAY=86400000, MINUTE=60000, intervals=[1,3,7,14,30,60];
 let saved=new Map(),mode='saved',reviewId=null,revealed=false;
 const normalizeCard=v=>({...v,
   stage:Math.min(intervals.length,Math.max(0,Number.isInteger(v.stage)?v.stage:0)),
   due:Number.isFinite(v.due)&&v.due>=0?v.due:0,
   reviews:Number.isInteger(v.reviews)&&v.reviews>=0?v.reviews:0
 });
 const dueWords=(now=Date.now())=>[...saved.values()].filter(v=>v.due<=now).sort((a,b)=>a.due-b.due||a.reviews-b.reviews);
 function nextSchedule(v,rating,now=Date.now()){
   if(rating==='again')return {...v,stage:0,due:now+10*MINUTE,reviews:v.reviews+1};
   if(rating==='hard'){
     const stage=Math.max(0,v.stage-1);
     return {...v,stage,due:now+(stage===0?6*60*MINUTE:DAY),reviews:v.reviews+1};
   }
   const stage=Math.min(intervals.length,v.stage+1);
   return {...v,stage,due:now+intervals[stage-1]*DAY,reviews:v.reviews+1};
 }
 function delayLabel(ms){
   if(ms<60*MINUTE)return Math.round(ms/MINUTE)+' мин';
   if(ms<DAY)return Math.round(ms/(60*MINUTE))+' ч';
   return Math.round(ms/DAY)+' дн';
 }
 const localDate=ms=>new Intl.DateTimeFormat('ru-RU',{dateStyle:'medium',timeStyle:'short'}).format(new Date(ms));
 try{
   const parsed=JSON.parse(localStorage.getItem(storage)||'[]');
   if(Array.isArray(parsed))for(const v of parsed)if(v&&typeof v.en==='string'&&typeof v.ru==='string')saved.set(id(v.en),normalizeCard(v));
 }catch{}
 function readSaved(){try{const a=JSON.parse(localStorage.getItem(storage)||'[]');if(Array.isArray(a))saved=new Map(a.filter(v=>v&&typeof v.en==='string'&&typeof v.ru==='string').map(v=>[id(v.en),normalizeCard(v)]))}catch{}}
 const dialog=document.getElementById('vocabDialog'), body=document.getElementById('vocabBody');
 const phraseButton=document.getElementById('vocabPhraseTab'),savedButton=document.getElementById('vocabSavedTab');
 const count=document.getElementById('vocabCount');
 const reviewButton=document.getElementById('vocabReviewTab');
 const reviewCount=document.getElementById('reviewCount'),dueCount=document.getElementById('dueCount');
 function refreshCounts(){
   count.textContent=String(saved.size);
   const due=String(dueWords().length);
   reviewCount.textContent=due;dueCount.textContent=due;
 }
 function persist(){
   try{localStorage.setItem(storage,JSON.stringify([...saved.values()]))}catch{}
   refreshCounts();
 }
 function speak(en){
   if(!('speechSynthesis' in window))return;
   speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(en);u.lang='en-US';u.rate=.8;speechSynthesis.speak(u);
 }
 function listForPhrase(){
   if(!selected)return [];
   const line=norm(selected.en);
   const found=entries.filter(e=>line.includes(norm(e[2]))).map(([en,ru])=>({en,ru}));
   // Whole-phrase fallback for short exchanges with no glossary term.
   return (found.length?found:[{en:selected.en,ru:selected.ru}]).map(v=>({...v,example:selected.en,exampleRu:selected.ru}));
 }
 function row(v){
   const host=document.createElement('div');host.className='vocab-row';
   const words=document.createElement('div'),en=document.createElement('strong'),ru=document.createElement('small');
   en.textContent=v.en;ru.textContent=v.ru;words.append(en,ru);
   if(mode==='saved'){
     const time=document.createElement('small');time.className='review-due-date';
     time.textContent=v.due<=Date.now()?'Можно повторить':'Повторение: '+localDate(v.due);
     words.append(time);
   }
   host.append(words);
   const audio=document.createElement('button');audio.type='button';audio.textContent='🔊';audio.setAttribute('aria-label','Озвучить '+v.en);audio.onclick=()=>speak(v.en);host.append(audio);
   const add=document.createElement('button');add.type='button';
   const isSaved=saved.has(id(v.en));
   add.textContent=isSaved?(mode==='saved'?'−':'✓'):'＋';
   add.classList.toggle('is-saved',isSaved);
   add.setAttribute('aria-label',(isSaved?'Удалить из словаря: ':'Сохранить в словарь: ')+v.en);
   add.onclick=()=>{if(saved.has(id(v.en)))saved.delete(id(v.en));else saved.set(id(v.en),normalizeCard(v));persist();render()};
   host.append(add);return host;
 }
 function make(tag,text,cls){
   const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x;
 }
 function renderReview(){
   const available=dueWords();
   if(!available.length){
     reviewId=null;revealed=false;
     const empty=make('div',undefined,'review-empty');
     empty.append(make('strong',saved.size?'На сегодня всё!':'Сначала сохрани выражения'));
     const next=[...saved.values()].sort((a,b)=>a.due-b.due)[0];
     empty.append(make('p',next?'Следующая карточка: '+localDate(next.due):'Выбери реплику в комиксе, нажми Aa и добавь новые слова.'));
     const back=make('button',saved.size?'Открыть словарь':'Вернуться к комиксу');
     back.onclick=()=>{if(saved.size){mode='saved';render()}else dialog.close()};
     empty.append(back);body.append(empty);return;
   }
   const v=available.find(x=>id(x.en)===reviewId)||available[0];
   const newId=id(v.en);if(reviewId!==newId){reviewId=newId;revealed=false}
   const reverse=v.stage%2===1;
   body.append(make('p','К повторению: '+available.length+' · '+(reverse?'Русский → английский':'Английский → русский'),'review-context'));
   const card=make('div',undefined,'review-card');
   card.append(make('span',reverse?'ВСПОМНИ ПО-АНГЛИЙСКИ':'ВСПОМНИ ПЕРЕВОД','review-label'));
   card.append(make('div',reverse?v.ru:v.en,'review-prompt'));
   if(revealed)card.append(make('div',reverse?v.en:v.ru,'review-answer'));
   body.append(card);
   if(!revealed){
     const reveal=make('button','Показать ответ','review-reveal');
     reveal.onclick=()=>{revealed=true;render()};body.append(reveal);return;
   }
   const audio=make('button','🔊 Послушать английский');audio.style.width='100%';audio.onclick=()=>speak(v.en);body.append(audio);
   if(v.example&&v.example!==v.en)body.append(make('p',v.example,'review-context'));
   body.append(make('p','Насколько легко вспомнил?','review-context'));
   const ratings=make('div',undefined,'review-ratings');
   for(const [rating,label] of [['again','Не помню'],['hard','С трудом'],['good','Помню']]){
     const btn=make('button',label);
     const now=Date.now();const future=nextSchedule(v,rating,now);
     btn.append(make('small','через '+delayLabel(future.due-now)));
     btn.onclick=()=>{saved.set(newId,nextSchedule(v,rating));reviewId=null;revealed=false;persist();render()};
     ratings.append(btn);
   }
   body.append(ratings);
 }
 function render(){
   phraseButton.setAttribute('aria-pressed',String(mode==='phrase'));
   savedButton.setAttribute('aria-pressed',String(mode==='saved'));
   reviewButton.setAttribute('aria-pressed',String(mode==='review'));
   refreshCounts();
   phraseButton.disabled=!selected;
   body.replaceChildren();
   if(mode==='review'){renderReview();return}
   if(mode==='phrase'&&selected){const p=document.createElement('p');p.className='vocab-phrase';p.textContent=selected.en;body.append(p)}
   const list=mode==='phrase'?listForPhrase():[...saved.values()].reverse();
   if(!list.length){const p=document.createElement('p');p.className='vocab-empty';p.textContent='Пока нет сохранённых слов. Нажми на реплику в комиксе, выбери Aa и сохрани нужные выражения.';body.append(p)}
   else for(const v of list)body.append(row(v));
 }
 function open(which){
   readSaved();
   mode=which==='review'?'review':which==='phrase'&&selected?'phrase':'saved';reviewId=null;revealed=false;render();
   if(!dialog.open)dialog.showModal();
 }
 document.getElementById('adultWords').onclick=()=>open('phrase');
 document.getElementById('openDictionary').onclick=()=>open('saved');
 document.getElementById('openReview').onclick=()=>open('review');
 document.getElementById('vocabClose').onclick=()=>dialog.close();
 phraseButton.onclick=()=>{mode='phrase';render()};
 savedButton.onclick=()=>{mode='saved';render()};
 reviewButton.onclick=()=>{mode='review';reviewId=null;revealed=false;render()};
 window.addEventListener('focus',()=>{readSaved();refreshCounts();if(dialog.open)render()});
 window.addEventListener('storage',e=>{if(e.key===storage){readSaved();refreshCounts();if(dialog.open)render()}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshCounts()});
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 persist();
})();


