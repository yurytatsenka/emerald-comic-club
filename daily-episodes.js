'use strict';
// Original art and original, simple-English dialogue.
// Episode 1 is based on a circulating joke; episodes 2 and 3 on public-domain jokes
// from Jokes For All Occasions (1921), retold for today.
const DAILY_EPISODES=[
 {id:1,title:'Family Secrets',level:'A2–B1',minutes:1,image:'./daily-01.webp',columns:2,rows:3,ratio:'3 / 2',frames:[
  {en:"Dad! I'm going to marry Emma!",ru:"Папа! Я женюсь на Эмме!",alt:"Радостный Алекс показывает отцу помолвочное кольцо.",left:4,width:79,height:23,tail:22,font:4.5},
  {en:"You can't, son. She's my daughter too.",ru:"Не можешь, сынок. Она тоже моя дочь.",alt:"Отец неловко отвечает ошеломлённому сыну.",left:17,width:80,height:24,tail:74,font:4.1},
  {en:"Dad! Sophie said yes!",ru:"Папа! Софи согласилась!",caption:{en:"A year later…",ru:"Год спустя…"},alt:"Год спустя Алекс радостно рассказывает о другой помолвке.",left:4,width:85,height:15,top:8.5,tail:20,font:4.4},
  {en:"Oh, son… Same problem.",ru:"Ох, сынок… Та же проблема.",alt:"Отец виновато разводит руками.",left:17,width:80,height:23,tail:74,font:4.5},
  {en:"Mom, every girl I like turns out to be my sister!",ru:"Мам, каждая девушка, которая мне нравится, оказывается моей сестрой!",alt:"Расстроенный Алекс рассказывает маме о своей проблеме.",left:3,width:94,height:23,tail:20,font:3.85},
  {en:"Relax, honey. He's not your real father.",ru:"Успокойся, дорогой. Он не твой настоящий отец.",alt:"Мама с хитрой улыбкой раскрывает семейную тайну. Алекс поражён.",left:5,width:92,height:24,tail:77,font:4.1}
 ]},
 {id:2,title:'The Broken Window',level:'A2–B1',minutes:1,image:'./daily-02.webp',columns:2,rows:3,ratio:'3 / 2',frames:[
  {en:"My window! Whose ball is this?!",ru:"Моё окно! Чей это мяч?!",alt:"Футбольный мяч разбивает кухонное окно, женщина с чашкой в ужасе.",left:4,width:79,height:22,tail:22,font:4.5},
  {en:"Sorry, I broke your window. My dad will come and fix it.",ru:"Извините, я разбил ваше окно. Мой папа придёт и починит его.",alt:"Мальчик с виноватым видом стоит на пороге.",left:5,width:91,height:25,tail:74,font:4},
  {en:"What an honest boy!",ru:"Какой честный мальчик!",alt:"Мастер вставляет стекло, а мальчик убегает с мячом. Женщина умилённо смотрит ему вслед.",left:4,width:72,height:20,tail:22,font:4.6},
  {en:"All done. That's sixty dollars, please.",ru:"Готово. С вас шестьдесят долларов.",caption:{en:"Half an hour later…",ru:"Полчаса спустя…"},alt:"Мастер протягивает женщине счёт.",left:12,width:85,height:15,top:8.5,tail:74,font:4.4},
  {en:"Sixty dollars? But your son broke it! You're his father, aren't you?",ru:"Шестьдесят долларов? Но ведь его разбил ваш сын! Вы же его отец?",alt:"Возмущённая женщина показывает на улицу.",left:3,width:94,height:25,tail:22,font:3.85},
  {en:"I've never seen him before. He said his mom needed a new window. You're his mother, aren't you?",ru:"Впервые его вижу. Он сказал, что его маме нужно новое окно. А вы разве не его мама?",alt:"Мастер растерянно пожимает плечами, женщина потеряла дар речи. Вдалеке ухмыляется мальчик с мячом.",left:3,width:94,height:27,tail:74,font:3.6}
 ]},
 {id:3,title:"Don't Forget!",level:'A2–B1',minutes:1,image:'./daily-03.webp',columns:2,rows:3,ratio:'3 / 2',frames:[
  {en:"This X is so you don't forget.",ru:"Этот крестик — чтобы ты не забыл.",alt:"Утром в прихожей жена рисует ручкой крестик на руке мужа.",left:17,width:80,height:22,tail:74,font:4.5},
  {en:"Don't worry! I never forget anything!",ru:"Не волнуйся! Я никогда ничего не забываю!",alt:"Муж бодро выходит из дома и машет рукой.",left:4,width:86,height:23,tail:22,font:4.2},
  {en:"Hey, why is there an X on your hand?",ru:"Слушай, а что за крестик у тебя на руке?",caption:{en:"That evening…",ru:"Вечером…"},alt:"Вечером в баре друг показывает на крестик на руке мужа.",left:12,width:85,height:15,top:8.5,tail:74,font:4.3},
  {en:"It's to remind me of something… but I can't remember what! I'm afraid to go home.",ru:"Он должен мне что-то напомнить… но я не помню что! Боюсь идти домой.",alt:"Муж в панике смотрит на крестик.",left:3,width:94,height:26,tail:22,font:3.7},
  {en:"So? What was the X for?",ru:"Ну что? Зачем был крестик?",caption:{en:"Two days later…",ru:"Два дня спустя…"},alt:"Через два дня друзья снова встречаются на улице.",left:16,width:80,height:15,top:8.5,tail:74,font:4.5},
  {en:"I was too scared to go home for two days. Then my wife told me: it meant \"Come home early!\"",ru:"Я два дня боялся идти домой. А потом жена сказала: крестик значил «Приходи пораньше!»",alt:"Помятый муж с почти стёртым крестиком на руке мрачно рассказывает развязку.",left:3,width:94,height:27,tail:22,font:3.6}
 ]}
];
