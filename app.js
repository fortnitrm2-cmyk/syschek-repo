var CHECKS=[[1,
"FPS",
"sen",
"Частота кадров экрана"],
[2,
"Android / Сборка",
"sys",
"Версия Android, модель и сборка прошивки"],
[3,
"Процессор",
"hw",
"Модель и характеристики процессора"],
[4,
"Root",
"sys",
"Есть ли на телефоне root-доступ"],
[5,
"Память (RAM)",
"hw",
"Объём и использование оперативной памяти"],
[6,
"Накопитель",
"hw",
"Место на диске и свободное пространство"],
[7,
"Батарея",
"sen",
"Заряд, состояние и питание батареи"],
[8,
"GPU",
"hw",
"Видеочип и его параметры"],
[9,
"Сеть (IP/Ping)",
"net",
"IP-адрес и задержка до сервера"],
[10,
"Ядро / uptime",
"sys",
"Версия ядра и время работы с последней перезагрузки"],
[11,
"Нагрузка / CPU %",
"hw",
"Текущая нагрузка на процессор"],
[12,
"Температура",
"sen",
"Температура компонентов"],
[13,
"Процессы",
"sys",
"Запущенные программы и процессы"],
[14,
"Пакеты Termux",
"sys",
"Установленные пакеты Termux"],
[15,
"Экран",
"sen",
"Разрешение, плотность и параметры дисплея"],
[16,
"Датчики",
"sen",
"Датчики устройства: акселерометр, гироскоп и другие"],
[17,
"Пакеты Android",
"sys",
"Установленные приложения Android"],
[18,
"Инфо Termux",
"sys",
"Версия и сведения о самом Termux"],
[19,
"DNS/Интерфейсы",
"net",
"DNS-серверы и сетевые интерфейсы"],
[20,
"Трафик",
"net",
"Объём переданных и полученных данных"],
[21,
"Порты",
"net",
"Открытые сетевые порты"],
[22,
"Локаль/Время",
"sys",
"Язык, часовой пояс и время"],
[23,
"Пользователи",
"sys",
"Пользователи системы"],
[24,
"Swap/ZRAM",
"hw",
"Файл подкачки и сжатая память ZRAM"],
[25,
"Безопасность/SELinux",
"sys",
"Режим SELinux и параметры безопасности"],
[26,
"Файловые системы",
"hw",
"Смонтированные файловые системы"],
[27,
"Инструменты",
"sys",
"Наличие полезных утилит в системе"],
[28,
"Версии языков",
"sys",
"Установленные языки программирования и их версии"],
[29,
"Публичный IP/Гео",
"net",
"Внешний IP-адрес и примерное местоположение"],
[30,
"Телефония/SIM",
"sen",
"Оператор связи и данные SIM-карты"],
[31,
"Камеры/USB",
"sen",
"Камеры и подключённые USB-устройства"],
[32,
"Фичи/NFC",
"sen",
"Функции устройства, включая NFC"],
[33,
"Аудио/Кодеки",
"sen",
"Звуковые устройства и поддерживаемые кодеки"],
[34,
"Ошибки logcat",
"sys",
"Ошибки из системного журнала logcat"],
[35,
"Маршруты/TCP",
"net",
"Сетевые маршруты и TCP-соединения"],
[36,
"Проверка DUMP",
"sys",
"Диагностический дамп системы"],
[37,
"Кол-во APK",
"sys",
"Количество установленных APK-приложений"],
[38,
"Мульти-пинг",
"net",
"Проверка задержки сразу до нескольких серверов"],
[39,
"HTTP заголовки",
"net",
"HTTP-заголовки ответа сервера"],
[40,
"Обновления Termux",
"sys",
"Доступные обновления Termux"],
[41,
"Полезные команды",
"sys",
"Подсказки и полезные команды"]];
var CAT={
hw:'Железо',sys:'Система',net:'Сеть',sen:'Датчики',scr:'Экран'
};
var CKEY={
'Экран':'sen','Система':'sys','Железо':'hw','Сеть':'net','Датчики':'sen'
};
var SECS=["Базовые пакеты",
"Медиа и КОДЕКИ",
"FFmpeg рецепты",
"PDF и OCR",
"Python pip",
"Разработка",
"Сеть",
"Скачивание видео",
"Архивы",
"termux-api",
"Разрешения / ADB",
"Отладка Android",
"APK и реверс",
"Root команды",
"Обслуживание Termux",
"Текст / grep / sed",
"Файлы и диски",
"Прокси / VPN / Облако",
"Серверы и tmux",
"Базы данных",
"Git",
"X11 и GUI",
"Шифрование",
"proot и разное"];
document.getElementById('checks').innerHTML=CHECKS.map(function(c){
return '<button class="ci" data-c="'+CKEY[c[2]]+'" type="button"><span class="cn">'+String(c[0]).padStart(2,'0')+'</span><span class="cb"><b>'+c[1]+'</b><em>'+c[3]+'</em></span><span class="cg">'+c[2]+'</span></button>'
}).join('');
document.getElementById('accs').innerHTML=SECS.map(function(n,i){
return '<div class="acc"><button class="acc-h" type="button" aria-expanded="false"><span class="sn">'+String(i+1).padStart(2,'0')+'</span><span class="sname">'+n+'</span><span class="pm" aria-hidden="true">+</span></button><div class="acc-b" hidden><p>Команды раздела «'+n+'» появятся, когда пришлёте его скриншот.</p></div></div>'
}).join('');
document.querySelectorAll('.copy').forEach(function(b){
b.addEventListener('click',function(){
var t=document.getElementById(b.dataset.t).innerText;
var old=b.textContent;
var ok=function(){
b.textContent='Скопировано';
b.classList.add('ok');
setTimeout(function(){
b.textContent=old;
b.classList.remove('ok')
},1500)
};
if(navigator.clipboard){
navigator.clipboard.writeText(t).then(ok,ok)
}else{
ok()
}

});


});

(function(){
var c=document.getElementById('fx'),x=c.getContext('2d');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var P=[],w,h,d;
function rgb(){
return getComputedStyle(document.documentElement).getPropertyValue('--green-2').trim()||'#4ade80'
}function hexToRgb(hex){
var m=hex.replace('#','');
if(m.length===3)m=m.split('').map(function(c){
return c+c
}).join('');
var n=parseInt(m,16);
return (n>>16)+','+((n>>8)&255)+','+(n&255)
}function size(){
d=Math.min(devicePixelRatio||1,2);
w=innerWidth;
h=innerHeight;
c.width=w*d;
c.height=h*d;
x.setTransform(d,0,0,d,0,0)
}function seed(){
P=[];
var n=Math.max(24,Math.min(90,Math.round(w*h/16000)));
for(var i=0;
i<n;
i++)P.push({
x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.4+.4
})
}function frame(){
var col=hexToRgb(rgb());
x.clearRect(0,0,w,h);
for(var i=0;
i<P.length;
i++){
var p=P[i];
p.x+=p.vx;
p.y+=p.vy;
if(p.x<0||p.x>w)p.vx*=-1;
if(p.y<0||p.y>h)p.vy*=-1;
x.beginPath();
x.arc(p.x,p.y,p.r,0,6.283);
x.fillStyle='rgba('+col+',.55)';
x.fill();
for(var j=i+1;
j<P.length;
j++){
var q=P[j],dx=p.x-q.x,dy=p.y-q.y,dist=Math.sqrt(dx*dx+dy*dy);
if(dist<110){
x.beginPath();
x.moveTo(p.x,p.y);
x.lineTo(q.x,q.y);
x.strokeStyle='rgba('+col+','+(.14*(1-dist/110))+')';
x.lineWidth=1;
x.stroke()
}

}

}if(!still)requestAnimationFrame(frame);


}size();
seed();
frame();
addEventListener('resize',function(){
size();
seed();
if(still)frame()
});


})();
document.querySelectorAll('.fbtn').forEach(function(b){
b.addEventListener('click',function(){
document.querySelectorAll('.fbtn').forEach(function(x){
x.classList.remove('on')
});
b.classList.add('on');
var f=b.dataset.f;
document.querySelectorAll('.ci').forEach(function(c){
c.classList.toggle('hide', f!=='all' && c.dataset.c!==f);


});


});


});
document.querySelectorAll('.ci').forEach(function(c){
c.addEventListener('click',function(){
c.classList.toggle('open')
});


});

(function(){
var nb=document.getElementById('navBtn'), nav=document.getElementById('nav');
function setNav(open){
nav.hidden=!open;
nb.classList.toggle('open',open);
nb.setAttribute('aria-expanded',String(open))
}nb.addEventListener('click',function(){
setNav(nav.hidden)
});
nav.addEventListener('click',function(e){
if(e.target===nav||e.target.tagName==='A')setNav(false)
});
document.addEventListener('keydown',function(e){
if(e.key==='Escape')setNav(false)
});
function setAcc(el,open){
el.classList.toggle('open',open);
el.querySelector('.acc-h').setAttribute('aria-expanded',String(open));
el.querySelector('.acc-b').hidden=!open;


}document.querySelectorAll('.acc').forEach(function(el){
el.querySelector('.acc-h').addEventListener('click',function(){
setAcc(el,!el.classList.contains('open'))
});


});
document.getElementById('openAll').addEventListener('click',function(){
document.querySelectorAll('.acc').forEach(function(el){
setAcc(el,true)
})
});
document.getElementById('closeAll').addEventListener('click',function(){
document.querySelectorAll('.acc').forEach(function(el){
setAcc(el,false)
})
});


})();

