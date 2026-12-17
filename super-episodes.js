'use strict';
// Episodes are independent: a sheet of artwork, grid geometry, and localizable dialogue.
const SUPER_EPISODES=[
 {id:1,title:'The Job Interview',level:'A2–B1',minutes:2,image:'./super-01.webp',columns:2,rows:3,ratio:'3 / 2',frames:[
 {en:"Thanks for coming in. Tell me about yourself.",ru:"Спасибо, что пришли. Расскажите о себе.",alt:"Майло на собеседовании перед рекрутером.",tail:80,left:18,width:79,height:22},
 {en:"What’s your greatest weakness?",ru:"В чём ваша главная слабость?",alt:"Рекрутер задаёт вопрос.",tail:74,left:27,width:70,height:24},
 {en:"This. One touch and I lose my superpowers.",ru:"Вот это. Одно прикосновение — и я теряю суперспособности.",alt:"Майло показывает странный фиолетовый камень.",tail:30,left:5,width:90,height:19,font:3.6},
 {en:"… I meant at work.",ru:"…Я имела в виду на работе.",alt:"Рекрутер смотрит на камень в замешательстве.",tail:70,left:31,width:65,height:21},
 {en:"For example, are you a perfectionist?",ru:"Например, вы перфекционист?",alt:"Рекрутер пытается уточнить вопрос.",tail:80,left:18,width:79,height:21},
 {en:"Job interviews. Definitely job interviews.",ru:"Собеседования. Точно, собеседования.",alt:"Майло отвечает с улыбкой, рекрутер смотрит на него.",tail:15,left:30,width:67,height:23,font:3.7}
]},
 {id:2,title:'The Missing Cape',level:'A2–B1',minutes:1,image:'./super-02.webp',columns:2,rows:2,ratio:'3 / 2',frames:[
  {en:"Someone stole my orange cape!",ru:"Кто-то украл мой оранжевый плащ!",alt:"Майло обнаружил, что его оранжевый плащ исчез с вешалки.",left:5,width:87,height:22,tail:30,font:3.9},
  {en:"Return it by tomorrow, or I’ll name the thief!",ru:"Верните его до завтра, иначе я назову имя вора!",alt:"Майло записывает на смартфон предупреждение для вора.",left:5,width:90,height:21,top:2,tail:48,font:3.7},
  {en:"That was quick!",ru:"Вот это скорость!",alt:"На следующее утро Майло открывает входную дверь.",left:8,width:70,height:20,tail:40},
  {alt:"На крыльце огромная гора плащей самых разных цветов, но оранжевого плаща Майло среди них нет. Он ошеломлён."}
 ]}
];

