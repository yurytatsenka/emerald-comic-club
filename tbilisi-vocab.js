'use strict';
// A deliberately curated context glossary; English and Russian are stored locally.
(() => {
 const entries = [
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
 ];
 const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
 const id=s=>norm(s);
 const storage='tbilisi-vocab-v1';
 let saved=new Map(),mode='saved';
 try{
   const parsed=JSON.parse(localStorage.getItem(storage)||'[]');
   if(Array.isArray(parsed))for(const v of parsed)if(v&&typeof v.en==='string'&&typeof v.ru==='string')saved.set(id(v.en),v);
 }catch{}
 const dialog=document.getElementById('vocabDialog'), body=document.getElementById('vocabBody');
 const phraseButton=document.getElementById('vocabPhraseTab'),savedButton=document.getElementById('vocabSavedTab');
 const count=document.getElementById('vocabCount');
 function persist(){
   try{localStorage.setItem(storage,JSON.stringify([...saved.values()]))}catch{}
   count.textContent=String(saved.size);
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
   return found.length?found:[{en:selected.en,ru:selected.ru}];
 }
 function row(v){
   const host=document.createElement('div');host.className='vocab-row';
   const words=document.createElement('div'),en=document.createElement('strong'),ru=document.createElement('small');
   en.textContent=v.en;ru.textContent=v.ru;words.append(en,ru);host.append(words);
   const audio=document.createElement('button');audio.type='button';audio.textContent='🔊';audio.setAttribute('aria-label','Озвучить '+v.en);audio.onclick=()=>speak(v.en);host.append(audio);
   const add=document.createElement('button');add.type='button';
   const isSaved=saved.has(id(v.en));
   add.textContent=isSaved?(mode==='saved'?'−':'✓'):'＋';
   add.classList.toggle('is-saved',isSaved);
   add.setAttribute('aria-label',(isSaved?'Удалить из словаря: ':'Сохранить в словарь: ')+v.en);
   add.onclick=()=>{if(saved.has(id(v.en)))saved.delete(id(v.en));else saved.set(id(v.en),v);persist();render()};
   host.append(add);return host;
 }
 function render(){
   phraseButton.setAttribute('aria-pressed',String(mode==='phrase'));
   savedButton.setAttribute('aria-pressed',String(mode==='saved'));
   phraseButton.disabled=!selected;
   body.replaceChildren();
   if(mode==='phrase'&&selected){const p=document.createElement('p');p.className='vocab-phrase';p.textContent=selected.en;body.append(p)}
   const list=mode==='phrase'?listForPhrase():[...saved.values()].reverse();
   if(!list.length){const p=document.createElement('p');p.className='vocab-empty';p.textContent='Пока нет сохранённых слов. Нажми на реплику в комиксе, выбери Aa и сохрани нужные выражения.';body.append(p)}
   else for(const v of list)body.append(row(v));
 }
 function open(which){
   mode=which==='phrase'&&selected?'phrase':'saved';render();
   if(!dialog.open)dialog.showModal();
 }
 document.getElementById('adultWords').onclick=()=>open('phrase');
 document.getElementById('openDictionary').onclick=()=>open('saved');
 document.getElementById('vocabClose').onclick=()=>dialog.close();
 phraseButton.onclick=()=>{mode='phrase';render()};
 savedButton.onclick=()=>{mode='saved';render()};
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 persist();
})();
