(function(){
'use strict';
/* ================= 基础 ================= */
var APP={name:'日省',full:'日省账本',slogan:'今日事，今日省。',ver:'2.1.1'};
var LS_KEY='rixiang_ledger_v1';
var DEMO=/[?&]demo=1(?:&|$)/.test(location.search);
var THEMES=[
 {id:'warm',name:'暖阳',mode:'light',hint:'奶油纸张',meta:'#F7F2E8',preview:'radial-gradient(circle at 26% 22%,#FFFBEF,transparent 55%),linear-gradient(135deg,#FFF3D6,#F4C57A)'},
 {id:'forest',name:'森野',mode:'light',hint:'清新草木',meta:'#F1F6EC',preview:'radial-gradient(circle at 26% 22%,#FBFFF2,transparent 55%),linear-gradient(135deg,#EAF5DD,#A6C98C)'},
 {id:'sakura',name:'樱粉',mode:'light',hint:'温柔樱色',meta:'#FBF1F4',preview:'radial-gradient(circle at 26% 22%,#FFF8FB,transparent 55%),linear-gradient(135deg,#FFF0F5,#F0B4C9)'},
 {id:'ocean',name:'海盐',mode:'light',hint:'清透海蓝',meta:'#EEF5F9',preview:'radial-gradient(circle at 26% 22%,#F8FDFF,transparent 55%),linear-gradient(135deg,#EAF7FF,#95C5E6)'},
 {id:'mono',name:'纸白',mode:'light',hint:'极简留白',meta:'#F4F4F1',preview:'radial-gradient(circle at 26% 22%,#FFFFFF,transparent 55%),linear-gradient(135deg,#FAFAF7,#C6CDCB)'},
 {id:'dusk',name:'暮色',mode:'dark',hint:'深紫夜灯',meta:'#1B1620',preview:'radial-gradient(circle at 26% 22%,rgba(255,255,255,.12),transparent 55%),linear-gradient(135deg,#3A2747,#C98A3E)'},
 {id:'ink',name:'墨夜',mode:'dark',hint:'暖灰夜读',meta:'#14120F',preview:'radial-gradient(circle at 26% 22%,rgba(255,255,255,.1),transparent 55%),linear-gradient(135deg,#2A2118,#F0B45C)'},
 {id:'midnight',name:'子夜',mode:'dark',hint:'静谧深蓝',meta:'#0C1220',preview:'radial-gradient(circle at 26% 22%,rgba(255,255,255,.12),transparent 55%),linear-gradient(135deg,#101D33,#5B9BEE)'}
];
var WALLS=[
 {id:'none',name:'无壁纸',tone:'light',css:'none'},
 {id:'dawn',name:'晨雾',tone:'light',css:'radial-gradient(900px 600px at 12% 8%, rgba(255,255,255,.92), transparent 58%), radial-gradient(760px 520px at 88% 16%, rgba(255,214,164,.55), transparent 62%), linear-gradient(160deg,#FBF3E4 0%,#F0E4D2 42%,#DCE9F4 100%)'},
 {id:'meadow',name:'青草',tone:'light',css:'radial-gradient(700px 500px at 18% 12%, rgba(255,255,255,.78), transparent 60%), radial-gradient(600px 420px at 86% 30%, rgba(190,226,168,.78), transparent 65%), linear-gradient(160deg,#EEF7E7,#D9EBCB 55%,#EFF4DC)'},
 {id:'sakura',name:'樱落',tone:'light',css:'radial-gradient(700px 480px at 20% 10%, rgba(255,255,255,.88), transparent 62%), radial-gradient(520px 420px at 82% 24%, rgba(248,197,214,.78), transparent 64%), linear-gradient(160deg,#FDF1F5,#F7DFE8 55%,#F0E7F6)'},
 {id:'ocean',name:'海风',tone:'light',css:'radial-gradient(800px 520px at 82% 6%, rgba(255,255,255,.88), transparent 60%), radial-gradient(620px 460px at 12% 20%, rgba(168,206,231,.72), transparent 62%), linear-gradient(165deg,#ECF7FC,#D7EAF4 55%,#E9F1F8)'},
 {id:'sunset',name:'落日',tone:'light',css:'radial-gradient(700px 460px at 18% 12%, rgba(255,239,209,.92), transparent 58%), radial-gradient(700px 520px at 86% 18%, rgba(233,185,213,.72), transparent 62%), linear-gradient(160deg,#FFF1DA,#FFD9C2 48%,#E6C9E3 78%,#D3DCF2)'},
 {id:'night',name:'星夜',tone:'dark',css:'radial-gradient(1.6px 1.6px at 18% 22%, rgba(255,255,255,.95), transparent),radial-gradient(1.4px 1.4px at 32% 62%, rgba(255,255,255,.75), transparent),radial-gradient(1.6px 1.6px at 48% 18%, rgba(255,255,255,.9), transparent),radial-gradient(1.2px 1.2px at 62% 48%, rgba(255,255,255,.8), transparent),radial-gradient(1.5px 1.5px at 76% 26%, rgba(255,255,255,.85), transparent),radial-gradient(1.3px 1.3px at 86% 68%, rgba(255,255,255,.7), transparent),radial-gradient(1.2px 1.2px at 12% 76%, rgba(255,255,255,.7), transparent),radial-gradient(1.4px 1.4px at 54% 84%, rgba(255,255,255,.6), transparent),linear-gradient(170deg,#0A1024,#141C38 55%,#241B3C)'},
 {id:'aurora',name:'极光',tone:'dark',css:'radial-gradient(560px 300px at 18% 16%, rgba(86,222,196,.42), transparent 62%), radial-gradient(640px 360px at 82% 22%, rgba(157,130,255,.4), transparent 64%), radial-gradient(700px 420px at 50% 90%, rgba(56,189,248,.25), transparent 60%), linear-gradient(170deg,#0A1226,#0D1B2E 55%,#131A33)'},
 {id:'paper',name:'纸纹',tone:'light',css:'repeating-linear-gradient(0deg, rgba(120,100,70,.05) 0 1px, transparent 1px 26px),repeating-linear-gradient(90deg, rgba(120,100,70,.04) 0 1px, transparent 1px 26px),linear-gradient(160deg,#FBF6EA,#F3ECDD)'},
 {id:'mist',name:'山雾',tone:'light',css:'radial-gradient(800px 500px at 20% 10%, rgba(255,255,255,.9), transparent 60%), radial-gradient(700px 480px at 85% 30%, rgba(196,204,214,.62), transparent 65%), linear-gradient(160deg,#F4F6F7,#E6EBEE 55%,#DDE6E4)'}
];
function themeById(id){return THEMES.filter(function(t){return t.id===id;})[0]||THEMES[0];}
function wallById(id){return WALLS.filter(function(w){return w.id===id;})[0]||WALLS[0];}
var XI_NAME='小曦';
function $(s,el){return (el||document).querySelector(s);}
function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));}
function pad(n){return String(n).padStart(2,'0');}
function fmt(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function TODAY(){return fmt(new Date());}
function parseD(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
function addDays(s,n){var d=parseD(s);d.setDate(d.getDate()+n);return fmt(d);}
function mondayOf(s){var d=parseD(s);var k=(d.getDay()+6)%7;d.setDate(d.getDate()-k);return fmt(d);}
function monthOf(s){return s.slice(0,7);}
function daysInMonth(ym){var p=ym.split('-');return new Date(+p[0],+p[1],0).getDate();}
var WD=['周一','周二','周三','周四','周五','周六','周日'];
function wdOf(s){return WD[(parseD(s).getDay()+6)%7];}
function wdNum(s){return (parseD(s).getDay()+6)%7+1;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function money(n){n=Math.round(n*100)/100;return '¥'+n.toFixed(2).replace(/\.00$/,'');}
function moneyFull(n){return '¥'+(Math.round(n*100)/100).toFixed(2);}
function clamp(n,a,b){return Math.max(a,Math.min(b,n));}
function sum(arr,f){return arr.reduce(function(s,x){return s+(f?f(x):x);},0);}
function greeting(){var h=new Date().getHours();if(h<6)return'夜深了';if(h<9)return'早上好';if(h<12)return'上午好';if(h<14)return'中午好';if(h<18)return'下午好';return'晚上好';}

/* ================= 数据 ================= */
var EXP=[
 {id:'food',name:'餐饮',icon:'🍜',color:'#E8703A'},
 {id:'transport',name:'交通',icon:'🚌',color:'#3E9B6E'},
 {id:'study',name:'学习',icon:'📚',color:'#4A7DD4'},
 {id:'fun',name:'娱乐',icon:'🎮',color:'#9A6DD7'},
 {id:'life',name:'生活',icon:'🧺',color:'#D9A441'},
 {id:'health',name:'医疗',icon:'💊',color:'#D0503F'},
 {id:'dress',name:'服饰',icon:'👕',color:'#E0567F'},
 {id:'social',name:'社交',icon:'🎁',color:'#C97B2F'},
 {id:'other_exp',name:'其他',icon:'📦',color:'#8A8378'}
];
var INC=[
 {id:'allowance',name:'生活费',icon:'💰',color:'#3E9B6E'},
 {id:'parttime',name:'兼职',icon:'💼',color:'#4A7DD4'},
 {id:'prize',name:'奖金',icon:'🏅',color:'#D9A441'},
 {id:'redpack',name:'红包',icon:'🧧',color:'#E0567F'},
 {id:'other_inc',name:'其他',icon:'📦',color:'#8A8378'}
];
var TCATS=[{id:'study',name:'学习'},{id:'life',name:'生活'},{id:'health',name:'健康'},{id:'social',name:'社交'},{id:'other',name:'其他'}];
var MOODS=[{v:'😄',t:'很好'},{v:'🙂',t:'还行'},{v:'😐',t:'一般'},{v:'😪',t:'有点累'},{v:'😣',t:'糟糕'}];
var PRIOS=[{id:'high',name:'高优先'},{id:'mid',name:'普通'},{id:'low',name:'低优先'}];
var REPEATS=[{id:'none',name:'不重复'},{id:'daily',name:'每天'},{id:'weekday',name:'每个工作日'},{id:'weekly',name:'每周'},{id:'monthly',name:'每月'}];
function catOf(id){var c=EXP.concat(INC).filter(function(c){return c.id===id;})[0];return c||{name:'其他',icon:'📦',color:'#8A8378'};}
function tcatName(id){var c=TCATS.filter(function(c){return c.id===id;})[0];return c?c.name:'其他';}
function prioName(id){var p=PRIOS.filter(function(x){return x.id===id;})[0];return p?p.name:'普通';}
function repeatName(id){var r=REPEATS.filter(function(x){return x.id===id;})[0];return r?r.name:'不重复';}
function getMood(date){
 var m=S.moods.filter(function(x){return x.date===date;})[0];
 return m||{date:date,mood:'',note:''};
}
function setMood(date,mood,note){
 var m=S.moods.filter(function(x){return x.date===date;})[0];
 if(!m){m={date:date,mood:'',note:''};S.moods.push(m);}
 if(mood!=null)m.mood=mood;
 if(note!=null)m.note=note;
 save();
}

function defaults(){
 return {tasks:[],habits:[],logs:[],records:[],reviews:[],courses:[],exams:[],pomos:[],goals:[],goalLogs:[],moods:[],
  meta:{fired:{}},
  settings:{nick:'同学',budget:1500,dark:false,sound:true,apiBase:'',apiKey:'',model:'',
   theme:'warm',wallpaper:'none',xiOn:true,
   focusMin:25,shortMin:5,longMin:15,longEvery:4,autoNext:false,
   courseRemind:true,dailyRemind:true,dailyTime:'21:30'}};
}
function normTask(x){x.prio=x.prio||'mid';x.repeat=x.repeat||'none';x.note=x.note||'';return x;}
function normCourse(c){
 var pal=['#4A7DD4','#3E9B6E','#9A6DD7','#E8703A','#E0567F','#C97B2F','#2F7D6A','#D0503F'];
 c.day=clamp(+c.day||1,1,7);c.start=clamp(+c.start||1,1,10);c.end=clamp(+c.end||c.start,1,10);
 if(c.end<c.start)c.end=c.start;
 if(!c.color)c.color=pal[(c.day-1)%pal.length];
 return c;
}
var S=load();
function load(){
 if(DEMO)return defaults();
 try{var raw=localStorage.getItem(LS_KEY);if(!raw)return defaults();
  var d=JSON.parse(raw);var base=defaults();
  var oldSettings=d.settings||{};
  base.settings=Object.assign(base.settings,oldSettings);
  if(!('theme' in oldSettings))base.settings.theme=oldSettings.dark?'ink':'warm';
  if(!('wallpaper' in oldSettings))base.settings.wallpaper='none';
  base.settings.theme=themeById(base.settings.theme).id;
  base.settings.wallpaper=wallById(base.settings.wallpaper).id;
  base.tasks=(d.tasks||[]).map(normTask);
  base.habits=d.habits||[];base.logs=d.logs||[];
  base.records=(d.records||[]).map(function(r){r.amount=+r.amount||0;return r;});
  base.reviews=d.reviews||[];
  base.courses=(d.courses||[]).map(normCourse);
  base.exams=d.exams||[];
  base.pomos=d.pomos||[];base.goals=d.goals||[];base.goalLogs=d.goalLogs||[];
  base.moods=d.moods||[];
  base.meta=Object.assign({fired:{}},d.meta||{});
  return base;}catch(e){return defaults();}
}
function save(){if(DEMO)return;try{localStorage.setItem(LS_KEY,JSON.stringify(S));}catch(e){}}
var UI={view:'today',taskTab:'tasks',taskFilter:'open',taskQ:'',moneyRange:'week',moneyType:'expense',moneyCat:'',moneyFilter:'all',reviewType:'day',reviewText:'',reviewSrc:'',genning:false,
 calMonth:monthOf(TODAY()),calDay:TODAY(),
 pomoMode:'focus',pomoLeft:(S.settings.focusMin||25)*60,pomoRunning:false,pomoTaskId:'',pomoSession:0,pomoTick:null,
 moneyDraft:{amount:'',note:'',date:TODAY()},reviewTrend:'exp',reviewMood:'',goalRange:'',searchTimer:null,
 xiOpen:false,xiMsgs:[],xiBusy:false,xiTimer:null};
/* 节次时间表（常见大学作息，含晚课） */
var PERIODS=[
 {n:1,s:'08:00',e:'08:45'},{n:2,s:'08:55',e:'09:40'},
 {n:3,s:'10:00',e:'10:45'},{n:4,s:'10:55',e:'11:40'},
 {n:5,s:'14:00',e:'14:45'},{n:6,s:'14:55',e:'15:40'},
 {n:7,s:'16:00',e:'16:45'},{n:8,s:'16:55',e:'17:40'},
 {n:9,s:'19:00',e:'19:45'},{n:10,s:'19:55',e:'20:40'}
];
var COURSE_COLORS=['#4A7DD4','#3E9B6E','#9A6DD7','#E8703A','#E0567F','#C97B2F','#2F7D6A','#D0503F'];

/* ================= 图标 ================= */
var I={
home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
check:'<path d="M9 11l3 3 8-8"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2"/><path d="M3 5v14"/><path d="M21 7v10a2 2 0 0 1-2 2h-7"/><circle cx="16" cy="12" r="1.3" fill="currentColor"/>',
spark:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.03-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09c0 .68.4 1.3 1.03 1.55.62.26 1.33.12 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06c-.54.54-.6 1.25-.34 1.87.26.62.87 1.03 1.55 1.03H21a2 2 0 1 1 0 4h-.09c-.68 0-1.29.41-1.55 1.03z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
trash:'<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
flame:'<path d="M12 22c4.4 0 7-2.8 7-6.5 0-4-3.4-5.5-4.4-9.5C13 6 8.2 8 8 13c0-1.5-1-2.6-2-3 .4 3-1 4-1 6.5C5 19.2 7.6 22 12 22z"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
down:'<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 21h16"/>',
up:'<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 21h16"/>',
moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
refresh:'<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
right:'<path d="M9 6l6 6-6 6"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
tick:'<path d="M4 12.5 9 17.5 20 6.5"/>',
pencil:'<path d="M12 20h9"/><path d="M16.6 3.4a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
play:'<path d="M6 4l14 8-14 8z"/>',
pause:'<path d="M8 4v16M16 4v16"/>',
target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
note:'<path d="M5 3h9l5 5v13H5z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18h1.2a2.8 2.8 0 0 0 0-5.6h-.9a2 2 0 0 1 0-4h2.4A5.3 5.3 0 0 0 20 6.1C20 4.3 16.4 3 12 3z"/><circle cx="7.6" cy="10.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="9.8" cy="7.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="13.6" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>',
send:'<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>'
};
function icon(n,size){return '<svg class="ic" width="'+(size||17)+'" height="'+(size||17)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(I[n]||'')+'</svg>';}

/* ================= 图表 ================= */
function donutSVG(items,centerVal,centerLabel){
 var total=sum(items,function(i){return i.value;});
 if(!total) return '<div class="empty" style="padding:26px 6px"><div class="e-t">暂无数据</div></div>';
 var size=170,th=26,cx=85,cy=85,r=(size-th)/2,C=2*Math.PI*r,acc=0,out='';
 items.forEach(function(it){
  var frac=it.value/total,len=Math.max(frac*C-1.5,0.8);
  out+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+it.color+'" stroke-width="'+th+'" stroke-dasharray="'+len+' '+(C-len)+'" transform="rotate('+(-90+acc*360)+' '+cx+' '+cy+')"/>';
  acc+=frac;
 });
 out+='<text x="'+cx+'" y="'+(cy+2)+'" text-anchor="middle" class="donut-num">'+esc(centerVal)+'</text>';
 out+='<text x="'+cx+'" y="'+(cy+20)+'" text-anchor="middle" class="donut-label">'+esc(centerLabel)+'</text>';
 return '<svg viewBox="0 0 '+size+' '+size+'" class="donut">'+out+'</svg>';
}
function barsSVG(data){
 if(!data||!data.length)return '<div class="empty" style="padding:26px 6px"><div class="e-t">暂无数据</div></div>';
 var w=560,h=150,max=1;
 data.forEach(function(d){if(d.v>max)max=d.v;});
 var bw=w/data.length,out='';
 data.forEach(function(d,i){
  var bh=d.v>0?Math.max(d.v/max*(h-36),3):0,x=i*bw+3,y=h-26-bh;
  out+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+(bw-6).toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="4" fill="'+(d.v>0?'var(--amber)':'var(--line)')+'"'+(d.v>0?' opacity="0.92"':'')+'><title>'+esc(d.label)+' '+moneyFull(d.v)+'</title></rect>';
  out+='<text x="'+(x+(bw-6)/2).toFixed(1)+'" y="'+(h-9)+'" text-anchor="middle" class="bl">'+esc(d.short)+'</text>';
 });
 return '<svg viewBox="0 0 '+w+' '+h+'" class="bars">'+out+'</svg>';
}
function ringSVG(pct){
 var r=44,C=2*Math.PI*r,off=C*(1-clamp(pct,0,1));
 var col=pct>1?'var(--red)':(pct>0.8?'var(--amber)':'var(--teal)');
 return '<svg viewBox="0 0 110 110" class="ring"><circle cx="55" cy="55" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="11"/>'+
 '<circle cx="55" cy="55" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="11" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 55 55)"/>'+
 '<text x="55" y="52" text-anchor="middle" class="rn">'+Math.round(pct*100)+'%</text>'+
 '<text x="55" y="69" text-anchor="middle" class="rl">本月预算已用</text></svg>';
}

/* ================= 提示 / 弹窗 ================= */
function toast(msg,opts){
 opts=opts||{};
 var wrap=$('#toasts');
 var el=document.createElement('div');
 el.className='toast';
 el.innerHTML='<span>'+msg+'</span>';
 var acts=opts.actions||[];
 acts.forEach(function(a){
  var b=document.createElement('button');b.textContent=a.label;
  b.onclick=function(){a.fn();el.remove();};
  el.appendChild(b);
 });
 wrap.appendChild(el);
 setTimeout(function(){el.style.opacity='0';el.style.transition='opacity .3s';setTimeout(function(){el.remove();},320);},opts.dur||3600);
}
function confirmModal(title,text,okText,danger){
 return new Promise(function(res){
  var mask=document.createElement('div');mask.className='mask';
  var m=document.createElement('div');m.className='modal';
  m.innerHTML='<h3>'+esc(title)+'</h3><p>'+esc(text)+'</p><div class="m-btns"><button class="btn" data-x="0">取消</button><button class="btn '+(danger?'':'btn-primary')+'" data-x="1" '+(danger?'style="background:var(--red);border-color:transparent;color:#fff;font-weight:600"':'')+'>'+esc(okText||'确认')+'</button></div>';
  mask.appendChild(m);$('#modalRoot').appendChild(mask);
  m.addEventListener('click',function(e){
   var x=e.target.closest('button');if(!x)return;
   mask.remove();res(x.dataset.x==='1');
  });
 });
}
/* 通用表单弹窗：fields=[{k,label,type,value,options,required,placeholder,min,max,step,full}] */
function formModal(title,fields,opts){
 opts=opts||{};
 return new Promise(function(res){
  var mask=document.createElement('div');mask.className='mask';
  var m=document.createElement('div');m.className='modal wide';
  var body=fields.map(function(f){
   var val=f.value==null?'':f.value,inner,attrs='';
   if(f.type==='textarea'){
    inner='<textarea name="'+f.k+'" placeholder="'+esc(f.placeholder||'')+'">'+esc(val)+'</textarea>';
   }else if(f.type==='select'){
    inner='<select name="'+f.k+'">'+(f.options||[]).map(function(o){
     return '<option value="'+esc(o[0])+'" '+(String(val)===String(o[0])?'selected':'')+'>'+esc(o[1])+'</option>';
    }).join('')+'</select>';
   }else{
    (f.min!=null)&&(attrs+=' min="'+f.min+'"');
    (f.max!=null)&&(attrs+=' max="'+f.max+'"');
    (f.step!=null)&&(attrs+=' step="'+f.step+'"');
    f.inputmode&&(attrs+=' inputmode="'+f.inputmode+'"');
    inner='<input name="'+f.k+'" type="'+(f.type||'text')+'" value="'+esc(val)+'" placeholder="'+esc(f.placeholder||'')+'"'+attrs+'>';
   }
   return '<div class="mf-field"><label>'+esc(f.label)+'</label>'+inner+'</div>';
  }).join('');
  m.innerHTML='<h3>'+esc(title)+'</h3><form id="mfForm"><div class="modal-form">'+body+'</div>'+
   '<div class="m-btns"><button type="button" class="btn" data-x="0">取消</button><button type="submit" class="btn btn-primary">'+esc(opts.okText||'保存')+'</button></div></form>';
  mask.appendChild(m);$('#modalRoot').appendChild(mask);
  var form=$('#mfForm',m);
  setTimeout(function(){var a=form.querySelector('input,select,textarea');if(a)a.focus();},60);
  m.addEventListener('click',function(e){
   if(e.target.dataset&&e.target.dataset.x==='0'){mask.remove();res(null);}
   else if(e.target===mask){mask.remove();res(null);}
  });
  form.addEventListener('submit',function(e){
   e.preventDefault();
   var out={},bad='';
   fields.forEach(function(f){
    var el=form.elements[f.k],v=el?el.value:'';
    if(f.type==='number')v=v===''?'':+v;
    if(f.required&&(v===''||v==null))bad=f.label;
    out[f.k]=v;
   });
   if(bad){toast('请填写「'+esc(bad)+'」');return;}
   mask.remove();res(out);
  });
 });
}

/* ================= 提醒引擎 ================= */
function notifySupported(){return 'Notification' in window;}
function notifyState(){return notifySupported()?Notification.permission:'unsupported';}
function requestNotify(){
 if(!notifySupported()){toast('当前浏览器不支持系统通知，将使用页面内提醒');return;}
 Notification.requestPermission().then(function(p){
  if(p==='granted')toast('✅ 系统通知已开启，任务到点会弹窗提醒');
  else if(p==='denied')toast('通知被拒绝，将使用页面内提醒（可在浏览器设置里恢复）');
  renderAll();
 });
}
function beep(){
 try{
  var ctx=beep._ctx||(beep._ctx=new (window.AudioContext||window.webkitAudioContext)());
  var t=ctx.currentTime;
  [880,660].forEach(function(f,i){
   var o=ctx.createOscillator(),g=ctx.createGain();
   o.frequency.value=f;o.type='sine';
   g.gain.setValueAtTime(0.0001,t+i*0.18);
   g.gain.exponentialRampToValueAtTime(0.16,t+i*0.18+0.02);
   g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.18+0.16);
   o.connect(g);g.connect(ctx.destination);
   o.start(t+i*0.18);o.stop(t+i*0.18+0.18);
  });
 }catch(e){}
}
function sysNotify(title,body){
 if(!notifySupported()||Notification.permission!=='granted')return null;
 if(!document.hidden)return null;
 try{return new Notification(title,{body:body,tag:'rixiang'});}catch(e){return null;}
}
function fireNotice(o){
 o=o||{};
 if(S.settings.sound)beep();
 var html='<span>'+(o.emoji||'🔔')+' '+esc(o.title)+'</span>'+(o.body?'<span style="opacity:.72;font-size:12px">'+esc(o.body)+'</span>':'');
 toast(html,{actions:[{label:o.label||'去看看',fn:function(){go(o.view||'today');}}]});
 var n=sysNotify((o.emoji||'🔔')+' 日省提醒',o.title+(o.body?' · '+o.body:''));
 if(n&&o.view)n.onclick=function(){window.focus();go(o.view);};
}
function fireReminder(tk){
 fireNotice({emoji:'⏰',title:'该做「'+tk.title+'」了',body:(tk.time||'')+' · '+tcatName(tk.cat),view:'tasks',label:'去完成'});
}
function fired(k){return !!(S.meta&&S.meta.fired&&S.meta.fired[k]);}
function markFired(k){if(!S.meta)S.meta={fired:{}};if(!S.meta.fired)S.meta.fired={};S.meta.fired[k]=Date.now();}
function pruneFired(){
 if(!S.meta||!S.meta.fired)return;
 var old=Date.now()-7*86400000;
 Object.keys(S.meta.fired).forEach(function(k){if(S.meta.fired[k]<old)delete S.meta.fired[k];});
}
function atTime(dateStr,timeStr){return new Date(dateStr+'T'+(timeStr||'09:00')+':00').getTime();}
function reminderTick(){
 var now=Date.now(),changed=false;
 S.tasks.forEach(function(tk){
  if(tk.done||!tk.remind)return;
  var key='t:'+tk.id+':'+tk.date;
  var due=atTime(tk.date,tk.time||'09:00');
  if(due<=now&&now-due<15*60*1000&&!tk.reminded&&!fired(key)){
   tk.reminded=true;markFired(key);changed=true;fireReminder(tk);
  }
 });
 if(S.settings.courseRemind!==false){
  var wd=wdNum(TODAY());
  S.courses.filter(function(c){return c.day===wd;}).forEach(function(c){
   var key='c:'+c.id+':'+TODAY();
   if(fired(key))return;
   var st=atTime(TODAY(),(PERIODS[c.start-1]||PERIODS[0]).s);
   if(now>=st-10*60*1000&&now<=st+2*60*1000){
    markFired(key);changed=true;
    fireNotice({emoji:'📚',title:'10 分钟后有课：'+c.name,body:[c.room,c.teacher?'老师 '+c.teacher:''].filter(Boolean).join(' · '),view:'courses',label:'看课表'});
   }
  });
 }
 if(S.settings.dailyRemind!==false){
  var dkey='d:'+TODAY();
  var dt=atTime(TODAY(),S.settings.dailyTime||'21:30');
  if(!fired(dkey)&&now>=dt&&now-dt<20*60*1000){
   markFired(dkey);changed=true;
   var undone=S.tasks.filter(function(x){return !x.done&&x.date<=TODAY();}).length;
   var exm=S.exams.filter(function(x){return examDDay(x.date)===1;})[0];
   fireNotice({emoji:'🌙',title:'睡前复盘时间到了',
    body:(undone?'还有 '+undone+' 件事没完成':'今天的任务都完成了')+(exm?' · 明天「'+exm.name+'」':'')+'，花 2 分钟记一下',
    view:'review',label:'去复盘'});
  }
 }
 if(changed){
  pruneFired();save();renderNav();renderTop();renderSide();
  if(UI.view==='today')renderToday();
 }
}
if(!DEMO)setInterval(reminderTick,20000);

/* ================= 统计工具 ================= */
function streak(){
 var t=TODAY(),d=S.logs.some(function(l){return l.date===t;})?t:addDays(t,-1),n=0;
 while(S.logs.some(function(l){return l.date===d;})){n++;d=addDays(d,-1);}
 return n;
}
function habitStreak(hid){
 var t=TODAY(),d=S.logs.some(function(l){return l.hid===hid&&l.date===t;})?t:addDays(t,-1),n=0;
 while(S.logs.some(function(l){return l.hid===hid&&l.date===d;})){n++;d=addDays(d,-1);}
 return n;
}
function rangeOf(range){
 var t=TODAY();
 if(range==='day')return{start:t,end:t,days:1,label:parseD(t).getMonth()+1+'月'+parseD(t).getDate()+'日'};
 if(range==='week'){var s=mondayOf(t);return{start:s,end:addDays(s,6),days:7,label:(parseD(s).getMonth()+1)+'月'+(parseD(s).getDate())+'日 - '+(parseD(addDays(s,6)).getMonth()+1)+'月'+(parseD(addDays(s,6)).getDate())+'日'};}
 var ym=monthOf(t),n=daysInMonth(ym);
 return{start:ym+'-01',end:ym+'-'+pad(n),days:n,label:ym.replace('-','年')+'月'};
}
function prevRange(r){
 if(r==='day'){var d=addDays(TODAY(),-1);return{start:d,end:d,days:1};}
 if(r==='week'){var s=addDays(mondayOf(TODAY()),-7);return{start:s,end:addDays(s,6),days:7};}
 var ym=monthOf(TODAY());var p=ym.split('-');var py=+p[0],pm=+p[1]-1;
 if(pm<1){pm=12;py--;}
 var pym=py+'-'+pad(pm);
 return{start:pym+'-01',end:pym+'-'+pad(daysInMonth(pym)),days:daysInMonth(pym)};
}

/* ================= 视图渲染 ================= */
var NAV=[{id:'today',name:'今日总览',icon:'home'},{id:'tasks',name:'日程任务',icon:'check'},{id:'courses',name:'课程表',icon:'cal'},{id:'pomodoro',name:'番茄专注',icon:'flame'},{id:'money',name:'记账',icon:'wallet'},{id:'review',name:'复盘中心',icon:'spark'},{id:'settings',name:'设置',icon:'gear'}];
function renderNav(){
 var openN=S.tasks.filter(function(t){return !t.done&&t.date<=TODAY();}).length;
 var html=NAV.map(function(n){
  return '<button data-nav="'+n.id+'" class="'+(UI.view===n.id?'on':'')+'">'+icon(n.icon)+'<span>'+n.name+'</span>'+(n.id==='tasks'&&openN?'<span class="badge">'+openN+'</span>':'')+'</button>';
 }).join('');
 $('#nav').innerHTML=html;
 $('#mobileNav').innerHTML=NAV.map(function(n){
  return '<button data-nav="'+n.id+'" class="'+(UI.view===n.id?'on':'')+'">'+icon(n.icon)+'<span>'+n.name+'</span>'+(n.id==='tasks'&&openN?'<span class="badge">'+openN+'</span>':'')+'</button>';
 }).join('');
}
function renderTop(){
 var titles={today:'今日总览',tasks:'日程任务',courses:'课程表',pomodoro:'番茄专注',money:'记账',review:'复盘中心',settings:'设置'};
 var subs={
  today:greeting()+'，'+esc(S.settings.nick)+' · '+APP.slogan,
  tasks:'把待办写下来，脑子就轻了 · 到点会提醒你',
  courses:'一周课程一页看清 · 上课前 10 分钟提醒',
  pomodoro:'25 分钟专注 + 5 分钟休息 · 时长自动累计',
  money:'记一笔只要 10 秒，月底才知道钱去哪了',
  review:'让 AI 帮你把今天、这周、这个月看明白',
  settings:'皮肤壁纸、AI 配置、预算、提醒与数据备份'
 };
 $('#pageTitle').textContent=titles[UI.view];
 var d=new Date();
 $('#pageSub').textContent=(d.getMonth()+1)+'月'+d.getDate()+'日 '+wdOf(TODAY())+' · '+subs[UI.view];
 $('.topbar').classList.toggle('slim',UI.view==='today');
 var th=themeById(S.settings.theme);
 var pomoTag=UI.pomoRunning
  ?'<button id="pomoPill" class="btn btn-sm" data-act="go-pomodoro" style="color:var(--amber-deep);border-color:var(--accent-soft);font-variant-numeric:tabular-nums">🍅 '+pomoClock()+'</button>'
  :'<button class="btn btn-sm" data-act="pomo-go" title="开始一个番茄">'+icon('play',14)+'专注</button>';
 $('#topActions').innerHTML=pomoTag+'<button class="btn btn-sm" data-act="go-money">'+icon('wallet',15)+'记一笔</button>'+
  '<button class="btn btn-sm" data-act="skin" title="皮肤与壁纸">'+icon('palette',15)+th.name+'</button>';
 $('#themeBtn').innerHTML=icon('palette',15)+' 换个皮肤 · 壁纸';
 setTitle();
}
function renderSide(){
 $('#sideStreak').textContent='🔥 连续打卡 '+streak()+' 天';
 var t=TODAY(),hd=S.habits.filter(function(h){return S.logs.some(function(l){return l.hid===h.id&&l.date===t;});}).length;
 $('#sideHabits').textContent='今日习惯 '+hd+'/'+S.habits.length;
}

/* ---------- 本周数据 ---------- */
function weekRange(){var s=mondayOf(TODAY());return{start:s,end:TODAY()};}
function pomoMins(list){return sum(list,function(p){return p.mins;});}
function bookStreak(){
 var t=TODAY(),n=0;
 while(S.records.some(function(r){return r.date===t;})){n++;t=addDays(t,-1);}
 return n;
}
/* ---------- 今日课程 ---------- */
function courseNow(c){
 var now=new Date(),cur=pad(now.getHours())+':'+pad(now.getMinutes());
 var p0=PERIODS[c.start-1],p1=PERIODS[c.end-1];
 return cur>=p0.s&&cur<=p1.e;
}
function todayCourses(){
 var wd=(parseD(TODAY()).getDay()+6)%7+1;
 return S.courses.filter(function(c){return c.day===wd;}).sort(function(a,b){return a.start-b.start;});
}
function renderTodayCoursesCard(){
 var list=todayCourses();
 var nowMin=new Date().getHours()*60+new Date().getMinutes();
 var html=list.map(function(c){
  var p0=PERIODS[c.start-1],p1=PERIODS[c.end-1];
  var sMin=+p0.s.slice(0,2)*60+ +p0.s.slice(3),eMin=+p1.e.slice(0,2)*60+ +p1.e.slice(3);
  var going=nowMin>=sMin&&nowMin<=eMin;
  return '<div class="today-course"><div class="tc-time">'+p0.s+'<br>'+p1.e+'</div>'+
   '<div class="tc-bar" style="background:'+c.color+'"></div>'+
   '<div class="tc-body"><div class="tc-name">'+esc(c.name)+(going?'<span class="tc-now">上课中</span>':'')+'</div>'+
   '<div class="tc-meta">'+esc(c.room||'')+(c.teacher?' · '+esc(c.teacher):'')+' · 第'+c.start+'-'+c.end+'节</div></div></div>';
 }).join('');
 if(!list.length)html='<div class="empty" style="padding:22px 6px"><div class="e-ico">📚</div><div class="e-t">今天没课，享受自由安排的一天<br><span style="font-size:12px">去「课程表」添加本周课程</span></div></div>';
 // 明日首课
 var tmWd=(parseD(addDays(TODAY(),1)).getDay()+6)%7+1;
 var tm=S.courses.filter(function(c){return c.day===tmWd;}).sort(function(a,b){return a.start-b.start;})[0];
 var tip=tm?'明天首课：'+esc(tm.name)+'（'+PERIODS[tm.start-1].s+'）':'明天没有课程安排';
 return '<div class="card"><div class="card-h"><div class="t">'+icon('cal')+'今日课程</div><button class="btn btn-sm" data-act="go-courses">课表 →</button></div>'+html+
  '<div class="hint" style="margin-top:10px">📌 '+tip+'</div></div>';
}
/* ---------- 本周仪表盘 ---------- */
function renderDashboardCard(){
 var wk=weekRange();
 function inW(s){return s>=wk.start&&s<=wk.end;}
 var wkTasks=S.tasks.filter(function(x){return inW(x.date);});
 var wkDone=wkTasks.filter(function(x){return x.done;}).length;
 var wkRate=wkTasks.length?wkDone/wkTasks.length:0;
 var wkPomo=S.pomos.filter(function(p){return inW(p.date);});
 var wkPomoMin=pomoMins(wkPomo);
 var ym=monthOf(TODAY()),mDays=daysInMonth(ym);
 var weekBudget=S.settings.budget*7/mDays;
 var wkExp=sum(S.records.filter(function(r){return inW(r.date)&&r.type==='expense';}),function(r){return r.amount;});
 var days=Math.round((parseD(TODAY())-parseD(wk.start))/86400000)+1;
 var should=S.habits.length*days;
 var wkLogs=S.logs.filter(function(l){return inW(l.date);}).length;
 var hRate=should?clamp(wkLogs/should,0,1):0;
 function item(label,num,sub,barPct,barColor){
  return '<div class="dash-item"><div class="d-label">'+label+'</div><div class="d-num">'+num+'</div><div class="d-sub">'+sub+'</div>'+
   (barPct!=null?'<div class="d-bar"><i style="width:'+clamp(barPct,0,1)*100+'%;background:'+barColor+'"></i></div>':'')+'</div>';
 }
 return '<div class="card"><div class="card-h"><div class="t">'+icon('spark')+'本周仪表盘</div><span class="d">'+wk.start.slice(5).replace('-','/')+' 起</span></div>'+
  '<div class="dash-grid">'+
  item('任务完成率',Math.round(wkRate*100)+'%',wkDone+'/'+wkTasks.length+' 项',wkRate,'var(--green)')+
  item('专注时长',Math.floor(wkPomoMin/60)+'h '+(wkPomoMin%60)+'m',wkPomo.length+' 个番茄钟',null)+
  item('本周支出',money(wkExp),'周预算 '+money(weekBudget),wkExp/weekBudget,wkExp>weekBudget?'var(--red)':'var(--amber)')+
  item('习惯打卡率',Math.round(hRate*100)+'%',wkLogs+'/'+should+' 次',hRate,'var(--teal)')+
  item('连续记账',bookStreak()+' 天','坚持记录中',null)+
  item('累计专注',Math.floor(pomoMins(S.pomos)/60)+'h',S.pomos.length+' 个番茄钟',null)+
  '</div></div>';
}
/* ---------- 考试倒计时 ---------- */
function examDDay(d){
 var t=TODAY();
 return Math.round((parseD(d)-parseD(t))/86400000);
}
function renderExamCard(){
 var upcoming=S.exams.filter(function(x){return x.date>=TODAY();}).sort(function(a,b){return a.date.localeCompare(b.date);});
 var list=upcoming.slice(0,5);
 var html=list.map(function(x){
  var dd=examDDay(x.date);
  var cls=dd<=7?'near':(dd<=30?'mid':'far');
  var txt=dd===0?'今天':(dd===1?'明天':'D-'+dd);
  return '<div class="exam-item"><div class="exam-dday '+cls+'">'+txt+'<small>'+x.date.slice(5).replace('-','/')+'</small></div>'+
   '<div class="exam-body"><div class="exam-name">'+esc(x.name)+'</div><div class="exam-date">'+(x.note?esc(x.note):'&nbsp;')+'</div></div>'+
   '<button class="btn-icon danger" data-act="del-exam" data-id="'+x.id+'">'+icon('trash',15)+'</button></div>';
 }).join('');
 if(!list.length)html='<div class="empty" style="padding:22px 6px"><div class="e-ico">🎯</div><div class="e-t">还没有进行中的考试倒计时<br><span style="font-size:12px">添加四六级/期末/考研，提醒你抓紧复习</span></div></div>';
 var extra=upcoming.length>5?'<div class="hint" style="margin-top:8px">仅显示最近 5 个，共 '+upcoming.length+' 个</div>':'';
 return '<div class="card"><div class="card-h"><div class="t">'+icon('flame')+'考试倒计时</div><button class="btn btn-sm" data-act="add-exam">'+icon('plus',14)+'添加</button></div>'+html+extra+'</div>';
}
/* ---------- 月度日历 ---------- */
function renderCalendarCard(){
 var ym=UI.calMonth;
 var p=ym.split('-');var y=+p[0],m=+p[1];
 var first=new Date(y,m-1,1);var startOffset=(first.getDay()+6)%7;
 var n=daysInMonth(ym);
 var cells='';
 ['一','二','三','四','五','六','日'].forEach(function(w){cells+='<div class="cw">'+w+'</div>';});
 var counts={};S.logs.forEach(function(l){counts[l.date]=(counts[l.date]||0)+1;});
 var total=n+startOffset;
 var rows=Math.ceil(total/7)*7;
 for(var i=0;i<rows;i++){
  var dayNum=i-startOffset+1;
  if(dayNum<1||dayNum>n){cells+='<div class="cal-cell other"></div>';continue;}
  var ds=ym+'-'+pad(dayNum);
  var dtasks=S.tasks.filter(function(x){return x.date===ds;});
  var dn=dtasks.filter(function(x){return x.done;}).length,un=dtasks.length-dn;
  var ck=counts[ds]||0;
  var exp=sum(S.records.filter(function(r){return r.date===ds&&r.type==='expense';}),function(r){return r.amount;});
  var dots='';
  if(dn)dots+='<i style="background:var(--green)" title="完成'+dn+'项"></i>';
  if(un)dots+='<i style="background:var(--amber)" title="待办'+un+'项"></i>';
  if(ck)dots+='<i style="background:var(--teal)" title="打卡'+ck+'次"></i>';
  cells+='<div class="cal-cell'+(ds===TODAY()?' today':'')+(ds===UI.calDay?' sel':'')+'" data-act="cal-day" data-v="'+ds+'">'+
   '<span class="cd">'+dayNum+'</span><span class="dots">'+dots+'</span>'+(exp>0?'<span class="ce">'+money(exp)+'</span>':'')+'</div>';
 }
 var pm=function(ym2){var q=ym2.split('-');var yy=+q[0],mm=+q[1]-1;if(mm<1){mm=12;yy--;}return yy+'-'+pad(mm);};
 var nm=function(ym2){var q=ym2.split('-');var yy=+q[0],mm=+q[1]+1;if(mm>12){mm=1;yy++;}return yy+'-'+pad(mm);};
 // 当日详情
 var ds=UI.calDay;
 var dTasks=S.tasks.filter(function(x){return x.date===ds;});
 var dRecs=S.records.filter(function(r){return r.date===ds;});
 var dPomos=S.pomos.filter(function(pp){return pp.date===ds;});
 var dLogs=S.habits.filter(function(h){return S.logs.some(function(l){return l.hid===h.id&&l.date===ds;});});
 var detail='<div class="cal-sec">任务（'+dTasks.filter(function(x){return x.done;}).length+'/'+dTasks.length+'）</div>';
 detail+=dTasks.length?dTasks.map(function(x){return '<div class="cal-line"><span class="cl-t">'+(x.done?'✅ ':'⭕ ')+esc(x.title)+'</span><span style="color:var(--ink3);font-size:11px">'+(x.time||'')+'</span></div>';}).join(''):'<div class="cl-t" style="color:var(--ink3);font-size:12px">无</div>';
 detail+='<div class="cal-sec">收支（'+dRecs.length+' 笔）</div>';
 detail+=dRecs.length?dRecs.map(function(r){return '<div class="cal-line"><span class="cl-t">'+catOf(r.cat).icon+' '+esc(catOf(r.cat).name)+(r.note?' · '+esc(r.note):'')+'</span><span style="color:'+(r.type==='expense'?'var(--red)':'var(--green)')+';font-weight:600">'+(r.type==='expense'?'-':'+')+moneyFull(r.amount)+'</span></div>';}).join(''):'<div class="cl-t" style="color:var(--ink3);font-size:12px">无</div>';
 var extra=[];
 if(dPomos.length)extra.push('🍅 专注 '+pomoMins(dPomos)+' 分钟（'+dPomos.length+' 个）');
 if(dLogs.length)extra.push('🌱 打卡：'+dLogs.map(function(h){return esc(h.name);}).join('、'));
 var dm=getMood(ds);
 if(dm.mood||dm.note)extra.push('🙂 心情 '+esc(dm.mood||'')+(dm.note?'：'+esc(dm.note):''));
 if(extra.length)detail+='<div class="cal-sec">其他</div>'+extra.map(function(e){return '<div class="cal-line"><span class="cl-t">'+e+'</span></div>';}).join('');
 return '<div class="card"><div class="cal-head"><button class="btn-icon" data-act="cal-month" data-v="'+pm(ym)+'">←</button>'+
  '<div class="cm">'+y+' 年 '+m+' 月</div><button class="btn-icon" data-act="cal-month" data-v="'+nm(ym)+'">→</button></div>'+
  '<div class="cal-grid">'+cells+'</div>'+
  '<div class="cal-detail"><div class="cd-title">📅 '+(parseD(ds).getMonth()+1)+' 月 '+parseD(ds).getDate()+' 日（'+wdOf(ds)+'）</div>'+detail+'</div></div>';
}
/* ---------- 课程表 ---------- */
function courseByTime(a,b){return (a.day*100+a.start)-(b.day*100+b.start);}
function courseSpan(c){return c.end-c.start+1;}
function courseTime(c){var p0=PERIODS[c.start-1]||PERIODS[0],p1=PERIODS[c.end-1]||PERIODS[0];return p0.s+' - '+p1.e;}
function nextCourse(){
 var now=Date.now(),today=TODAY();
 for(var i=0;i<8;i++){
  var ds=addDays(today,i),wd=wdNum(ds);
  var list=S.courses.filter(function(c){return c.day===wd;}).sort(function(a,b){return a.start-b.start;});
  for(var j=0;j<list.length;j++){
   var c=list[j],st=atTime(ds,(PERIODS[c.start-1]||PERIODS[0]).s);
   if(st>=now)return{date:ds,course:c,startTs:st};
  }
 }
 return null;
}
function fmtDelta(ms){
 var m=Math.round(ms/60000);
 if(m<60)return m+' 分钟';
 var h=Math.floor(m/60),r=m%60;
 if(h<48)return h+' 小时'+(r?' '+r+' 分':'');
 return Math.floor(h/24)+' 天';
}
function renderCourses(){
 var todayWd=wdNum(TODAY());
 var list=S.courses.slice().sort(courseByTime);
 var todayList=list.filter(function(c){return c.day===todayWd;});
 var totalPeriods=sum(list,function(c){return courseSpan(c);});
 var nx=nextCourse();
 var nxTxt=nx?esc(nx.course.name):'暂无后续课程';
 var nxSub=nx?('还有 '+fmtDelta(nx.startTs-Date.now())+' · '+WD[nx.course.day-1]+' 第'+nx.course.start+'节'):'课表是空的，先添加一门吧';

 var stats='<div class="stat-grid">'+
  '<div class="stat"><div class="s-label">本周课程</div><div class="s-num">'+list.length+' <span style="font-size:12px;font-weight:400;color:var(--ink2)">节</span></div><div class="s-sub">共 '+totalPeriods+' 课时 · 每节 45 分钟</div></div>'+
  '<div class="stat"><div class="s-label">今日课程</div><div class="s-num">'+todayList.length+' <span style="font-size:12px;font-weight:400;color:var(--ink2)">节</span></div><div class="s-sub">'+(todayList.length?'第一节 '+PERIODS[todayList[0].start-1].s:'今天没课，自由安排')+'</div></div>'+
  '<div class="stat"><div class="s-label">下节课</div><div class="s-num" style="font-size:14.5px;padding-top:5px">'+nxTxt+'</div><div class="s-sub">'+nxSub+'</div></div>'+
  '<div class="stat"><div class="s-label">上课提醒</div><div class="s-num" style="font-size:16px;padding-top:4px;color:'+(S.settings.courseRemind!==false?'var(--teal)':'var(--ink3)')+'">'+(S.settings.courseRemind!==false?'已开启':'已关闭')+'</div><div class="s-sub"><a href="javascript:void(0)" data-act="go-settings">提前 10 分钟提醒</a></div></div>'+
 '</div>';

 var form='<div class="card"><div class="card-h"><div class="t">'+icon('plus')+'添加课程</div><span class="d">点课表空格可快速填入</span></div>'+
  '<form id="courseForm" class="course-form">'+
   '<input id="cName" placeholder="课程名，例如：高等数学 A" required>'+
   '<input id="cTeacher" placeholder="老师（可选）">'+
   '<input id="cRoom" placeholder="教室（可选）">'+
   '<select id="cDay" class="cf-day" title="星期">'+WD.map(function(w,i){return '<option value="'+(i+1)+'" '+(i+1===todayWd?'selected':'')+'>'+w+'</option>';}).join('')+'</select>'+
   '<select id="cStart" class="cf-num" title="开始节次">'+PERIODS.map(function(p){return '<option value="'+p.n+'">'+p.n+' 节</option>';}).join('')+'</select>'+
   '<select id="cEnd" class="cf-num" title="结束节次">'+PERIODS.map(function(p){return '<option value="'+p.n+'" '+(p.n===2?'selected':'')+'>'+p.n+' 节</option>';}).join('')+'</select>'+
   '<input type="color" id="cColor" class="cf-color" value="#4A7DD4" title="课程颜色">'+
   '<button class="btn btn-primary">'+icon('plus',14)+'添加</button>'+
  '</form>'+
  '<div class="hint" style="margin-top:10px">💡 一节课默认两节连排，可按住 Shift 选择多个节次。填好后每周固定显示；开课前 10 分钟会提醒你（需保持页面打开）。</div></div>';

 var th='<tr><th style="width:56px">节次</th>'+WD.map(function(w,i){
  return '<th class="'+(i+1===todayWd?'today-col':'')+'">'+w.replace('周','')+'</th>';
 }).join('')+'</tr>';
 var rows='';
 for(var p=1;p<=PERIODS.length;p++){
  rows+='<tr><td class="period-cell"><b>'+p+'</b>'+PERIODS[p-1].s+'<br>'+PERIODS[p-1].e+'</td>';
  for(var d=1;d<=7;d++){
   var covering=null;
   list.forEach(function(c){if(c.day===d&&c.start<=p&&c.end>=p&&(!covering||c.start>covering.start))covering=c;});
   if(covering&&covering.start!==p)continue;
   if(covering){
    rows+='<td rowspan="'+courseSpan(covering)+'"'+(d===todayWd?' class="today-col"':'')+'>'+
     '<div class="course-cell" style="background:'+covering.color+'" data-act="edit-course" data-id="'+covering.id+'">'+
      '<b>'+esc(covering.name)+'</b>'+
      (covering.room?'<span class="c-room">📍 '+esc(covering.room)+'</span>':'')+
      (covering.teacher?'<span class="c-teacher">'+esc(covering.teacher)+'</span>':'')+
      '<button class="c-del" data-act="del-course" data-id="'+covering.id+'" title="删除">✕</button></div></td>';
   }else{
    rows+='<td'+(d===todayWd?' class="today-col"':'')+'><div class="course-cell empty-cell" data-act="new-course" data-day="'+d+'" data-p="'+p+'" title="'+WD[d-1]+' 第'+p+'节">+</div></td>';
   }
  }
  rows+='</tr>';
 }
 var legend=list.map(function(c){return '<span><i style="background:'+c.color+'"></i>'+esc(c.name)+(c.teacher?' · '+esc(c.teacher):'')+'</span>';}).join('');
 var grid='<div class="card"><div class="card-h"><div class="t">'+icon('cal')+'一周课表</div><span class="d">点击课程可编辑 · 点 ✕ 删除</span></div>'+
  '<div class="course-wrap"><table class="course-table"><thead>'+th+'</thead><tbody>'+rows+'</tbody></table></div>'+
  (legend?'<div class="course-legend">'+legend+'</div>':'')+'</div>';

 var todayCard='<div class="card"><div class="card-h"><div class="t">'+icon('clock')+'今日课程</div><span class="d">'+wdOf(TODAY())+'</span></div>'+
  (todayList.length?todayList.map(function(c){
    var sMin=+PERIODS[c.start-1].s.slice(0,2)*60+ +PERIODS[c.start-1].s.slice(3);
    var eMin=+PERIODS[c.end-1].e.slice(0,2)*60+ +PERIODS[c.end-1].e.slice(3);
    var nowMin=new Date().getHours()*60+new Date().getMinutes();
    var on=nowMin>=sMin&&nowMin<=eMin;
    return '<div class="today-course"><div class="tc-time">'+PERIODS[c.start-1].s+'<br>'+PERIODS[c.end-1].e+'</div>'+
     '<div class="tc-bar" style="background:'+c.color+'"></div><div class="tc-body"><div class="tc-name">'+esc(c.name)+(on?'<span class="tc-now">上课中</span>':'')+'</div>'+
     '<div class="tc-meta">'+[c.room,c.teacher,'第'+c.start+'-'+c.end+'节'].filter(Boolean).map(esc).join(' · ')+'</div></div></div>';
   }).join(''):'<div class="empty" style="padding:20px 4px"><div class="e-ico">🌤️</div><div class="e-t">今天没有课</div></div>')+
  '<div class="divider"></div><div class="hint">📌 每节课 45 分钟，课间 10 分钟。添加课程后，开课前 10 分钟会通过页面弹窗（和已授权的系统通知）提醒你。</div></div>';

 $('#v-courses').innerHTML=stats+form+grid+todayCard;
}
function courseFieldModal(c){
 return formModal(c?'编辑课程':'添加课程',[
  {k:'name',label:'课程名',value:c?c.name:'',required:true,placeholder:'高等数学 A'},
  {k:'teacher',label:'老师',value:c?c.teacher:''},
  {k:'room',label:'教室',value:c?c.room:''},
  {k:'day',label:'星期',value:c?c.day:wdNum(TODAY()),type:'select',options:WD.map(function(w,i){return [i+1,w];})},
  {k:'start',label:'开始节次',value:c?c.start:1,type:'select',options:PERIODS.map(function(p){return [p.n,'第 '+p.n+' 节（'+p.s+'）'];} )},
  {k:'end',label:'结束节次',value:c?c.end:2,type:'select',options:PERIODS.map(function(p){return [p.n,'第 '+p.n+' 节（'+p.e+'）'];} )},
  {k:'color',label:'颜色',value:c?c.color:'#4A7DD4',type:'color'}
 ],{okText:c?'保存':'添加'});
}
async function saveCourse(c){
 var v=await courseFieldModal(c);
 if(!v)return;
 v.start=+v.start;v.end=+v.end;v.day=+v.day;
 if(v.end<v.start){var t=v.start;v.start=v.end;v.end=t;}
 var clash=S.courses.filter(function(x){return x.id!==(c?c.id:'')&&x.day===v.day&&!(x.end<v.start||x.start>v.end);})[0];
 if(clash){
  var ok=await confirmModal('时间冲突','「'+clash.name+'」在同一时间段（'+WD[clash.day-1]+' 第'+clash.start+'-'+clash.end+'节），仍要保存吗？','仍然保存');
  if(!ok)return;
 }
 if(c){
  c.name=v.name;c.teacher=v.teacher;c.room=v.room;c.day=v.day;c.start=v.start;c.end=v.end;c.color=v.color;
  save();renderAll();toast('✅ 课程已更新');
 }else{
  S.courses.push({id:uid(),name:v.name,teacher:v.teacher,room:v.room,day:v.day,start:v.start,end:v.end,color:v.color});
  save();renderAll();toast('✅ 课程已添加，开课前 10 分钟会提醒你');
 }
}

/* ---------- 番茄专注 ---------- */
function pomoMinsOf(mode){
 var st=S.settings;
 return mode==='focus'?(+st.focusMin||25):(mode==='long'?(+st.longMin||15):(+st.shortMin||5));
}
function pomoTotal(){return Math.max(1,pomoMinsOf(UI.pomoMode))*60;}
function pomoClock(){var v=Math.max(0,UI.pomoLeft);return pad(Math.floor(v/60))+':'+pad(v%60);}
function pomoModeName(mode){return (mode||UI.pomoMode)==='focus'?'专注':'长休息';}
function pomoModeLabel(){return UI.pomoMode==='focus'?'专注':(UI.pomoMode==='long'?'长休息':'短休息');}
function pomoTaskObj(){return S.tasks.filter(function(x){return x.id===UI.pomoTaskId;})[0]||null;}
function setTitle(){
 document.title=UI.pomoRunning?('🍅 '+pomoClock()+' · '+APP.full):(APP.full+' · 任务打卡 × 日程提醒 × 记账复盘');
}
function pomoSet(mode,start){
 UI.pomoMode=mode;UI.pomoLeft=pomoMinsOf(mode)*60;UI.pomoRunning=false;
 if(UI.pomoTick){clearInterval(UI.pomoTick);UI.pomoTick=null;}
 setTitle();
 if(start)pomoStart();
}
function pomoStart(){
 if(UI.pomoRunning)return;
 if(UI.pomoLeft<=0)UI.pomoLeft=pomoTotal();
 UI.pomoRunning=true;
 if(UI.pomoTick)clearInterval(UI.pomoTick);
 UI.pomoTick=setInterval(pomoTick,1000);
 setTitle();pomoPaint();
}
function pomoPause(){
 UI.pomoRunning=false;
 if(UI.pomoTick){clearInterval(UI.pomoTick);UI.pomoTick=null;}
 setTitle();pomoPaint();
}
function pomoReset(){pomoPause();UI.pomoLeft=pomoTotal();pomoPaint();}
function pomoTick(){
 if(!UI.pomoRunning)return;
 UI.pomoLeft--;
 if(UI.pomoLeft<=0){pomoFinish();return;}
 pomoPaint();
}
function pomoPaint(){
 var el=$('#pomoTime');if(el)el.textContent=pomoClock();
 var lab=$('#pomoLabel');if(lab)lab.textContent=UI.pomoRunning?(UI.pomoMode==='focus'?'专注中…':'休息中…'):('准备'+pomoModeLabel());
 var task=$('#pomoTaskLabel');if(task){var tk=pomoTaskObj();task.textContent=tk?tk.title:'自由专注';}
 var btn=$('#pomoStartBtn');
 if(btn){
  btn.innerHTML=icon(UI.pomoRunning?'pause':'play',15)+(UI.pomoRunning?'暂停':'开始专注');
  btn.className='btn '+(UI.pomoRunning?'':'btn-primary');
 }
 var arc=$('#pomoRingArc');
 if(arc){
  var C=2*Math.PI*100,pct=clamp(UI.pomoLeft/pomoTotal(),0,1);
  arc.setAttribute('stroke-dasharray',C.toFixed(1));
  arc.setAttribute('stroke-dashoffset',(C*(1-pct)).toFixed(1));
  arc.setAttribute('stroke',UI.pomoMode==='focus'?'var(--amber)':'var(--teal)');
 }
 var pill=$('#pomoPill');
 if(pill)pill.innerHTML='🍅 '+pomoClock();
 setTitle();
}
function pomoFinish(){
 pomoPause();
 var mins=pomoMinsOf(UI.pomoMode),mode=UI.pomoMode,tk=pomoTaskObj();
 if(mode==='focus'){
  S.pomos.push({id:uid(),date:TODAY(),mins:mins,mode:'focus',taskId:tk?tk.id:'',taskTitle:tk?tk.title:'自由专注',endedAt:new Date().toISOString()});
  UI.pomoSession=(UI.pomoSession||0)+1;
  save();
  fireNotice({emoji:'🍅',title:'专注完成 '+mins+' 分钟',body:(tk?'「'+tk.title+'」':'自由专注')+'，起来活动一下吧',view:'pomodoro',label:'查看记录'});
 }else{
  fireNotice({emoji:'☕',title:'休息结束',body:'回到书桌，开始下一个专注',view:'pomodoro',label:'开始专注'});
 }
 var every=Math.max(1,+S.settings.longEvery||4);
 var next=mode==='focus'?((UI.pomoSession%every===0)?'long':'short'):'focus';
 pomoSet(next,!!S.settings.autoNext);
 if(UI.view==='pomodoro')renderPomodoro();else{renderTop();renderSide();}
}
function renderPomodoro(){
 var st=S.settings,total=pomoTotal(),pct=clamp(UI.pomoLeft/total,0,1),C=2*Math.PI*100;
 var ring='<svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" fill="none" stroke="var(--line)" stroke-width="13"/>'+
  '<circle id="pomoRingArc" cx="110" cy="110" r="100" fill="none" stroke="'+(UI.pomoMode==='focus'?'var(--amber)':'var(--teal)')+'" stroke-width="13" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-pct)).toFixed(1)+'" transform="rotate(-90 110 110)"/></svg>';

 var open=S.tasks.filter(function(x){return !x.done&&x.date<=TODAY();}).sort(function(a,b){return (a.date+a.time).localeCompare(b.date+b.time);});
 if(UI.pomoTaskId&&!open.some(function(x){return x.id===UI.pomoTaskId;}))UI.pomoTaskId='';
 var tk=pomoTaskObj();
 var select='<select id="pomoTask"><option value="">🎯 自由专注（不关联任务）</option>'+
  open.map(function(x){return '<option value="'+x.id+'" '+(UI.pomoTaskId===x.id?'selected':'')+'>'+esc(x.title)+' · '+(x.date===TODAY()?'今天':x.date.slice(5))+'</option>';}).join('')+'</select>';

 var todayP=S.pomos.filter(function(p){return p.date===TODAY();});
 var wk=weekRange();
 var wkP=S.pomos.filter(function(p){return p.date>=wk.start&&p.date<=wk.end;});
 var allMin=pomoMins(S.pomos),todayMin=pomoMins(todayP),wkMin=pomoMins(wkP);

 var timer='<div class="card"><div class="card-h"><div class="t">'+icon('flame')+'番茄钟</div><span class="d">专注 45 分钟也要记得喝水</span></div>'+
  '<div class="pomo-wrap">'+
   '<div class="seg" id="pomoModeSeg"><button data-v="focus" class="'+(UI.pomoMode==='focus'?'on':'')+'">🍅 专注</button><button data-v="short" class="'+(UI.pomoMode==='short'?'on':'')+'">☕ 短休息</button><button data-v="long" class="'+(UI.pomoMode==='long'?'on':'')+'">🛋 长休息</button></div>'+
   '<div class="pomo-ring-box">'+ring+'<div class="pomo-time"><div class="pt-num" id="pomoTime">'+pomoClock()+'</div>'+
    '<div class="pt-mode" id="pomoLabel">'+(UI.pomoRunning?(UI.pomoMode==='focus'?'专注中…':'休息中…'):('准备'+pomoModeLabel()))+'</div>'+
    '<div class="pt-task" id="pomoTaskLabel">'+(tk?esc(tk.title):'自由专注')+'</div></div></div>'+
   '<div class="pomo-task">'+select+'</div>'+
   '<div class="pomo-ctrl"><button id="pomoStartBtn" class="btn '+(UI.pomoRunning?'':'btn-primary')+'">'+icon(UI.pomoRunning?'pause':'play',15)+(UI.pomoRunning?'暂停':'开始专注')+'</button>'+
    '<button class="btn" data-act="pomo-reset">'+icon('refresh',15)+'重置</button>'+
    '<button class="btn" data-act="pomo-skip">跳过</button></div>'+
   '<div class="pomo-presets">'+
    '<button class="chip" data-act="pomo-preset" data-mode="focus" data-min="25">专注 25 分</button>'+
    '<button class="chip" data-act="pomo-preset" data-mode="focus" data-min="45">专注 45 分</button>'+
    '<button class="chip" data-act="pomo-preset" data-mode="short" data-min="5">休息 5 分</button>'+
    '<button class="chip" data-act="pomo-preset" data-mode="long" data-min="15">休息 15 分</button></div>'+
   '<div class="hint" style="width:100%;text-align:center">'+(st.autoNext?'已开启自动接续：专注结束会自动进入休息。':'专注结束后手动开始休息。可在下方开关自动接续。')+'</div>'+
  '</div></div>';

 function statCell(label,val,sub){return '<div class="stat" style="box-shadow:none;padding:10px 12px"><div class="s-label">'+label+'</div><div class="s-num" style="font-size:17px">'+val+'</div><div class="s-sub">'+sub+'</div></div>';}
 var stats='<div class="card"><div class="card-h"><div class="t">'+icon('chart')+'专注统计</div><span class="d">今天 '+wdOf(TODAY())+'</span></div>'+
  '<div class="pomo-stats">'+statCell('今日',todayP.length+' 个',todayMin+' 分钟')+statCell('本周',wkP.length+' 个',wkMin+' 分钟')+statCell('累计',Math.floor(allMin/60)+' 小时',S.pomos.length+' 个番茄')+'</div>'+
  '<div class="switch-row" style="margin-top:10px"><div><div class="sr-t">自动接续</div><div class="sr-d">专注结束自动开始休息，休息结束自动开始专注</div></div><label class="switch"><input type="checkbox" id="setAutoNext" '+(st.autoNext?'checked':'')+'><i></i></label></div>'+
  '<div class="switch-row"><div><div class="sr-t">结束提示音</div><div class="sr-d">时间到会「叮」一声并弹通知</div></div><label class="switch"><input type="checkbox" id="setSound2" '+(st.sound?'checked':'')+'><i></i></label></div>'+
  '<div class="hint" style="margin-top:10px">专注时长可以在「设置 → 番茄钟」里改成 25/50 分钟，休息 5/15 分钟。</div></div>';

 var recent=S.pomos.slice().sort(function(a,b){return (b.endedAt||b.date).localeCompare(a.endedAt||a.date);}).slice(0,10);
 var list='<div class="card"><div class="card-h"><div class="t">'+icon('clock')+'最近专注</div><span class="d">完成 '+(S.pomos.length)+' 个番茄</span></div>'+
  (recent.length?recent.map(function(p){
   return '<div class="pomo-rec"><span style="font-size:15px">🍅</span><div style="flex:1;min-width:0"><div style="word-break:break-all">'+esc(p.taskTitle||'自由专注')+'</div><div style="font-size:11px;color:var(--ink3)">'+esc((p.endedAt||'').slice(5,16).replace('T',' '))+'</div></div>'+
    '<b style="color:var(--amber-deep)">'+p.mins+' 分</b><button class="btn-icon danger" data-act="del-pomo" data-id="'+p.id+'">'+icon('trash',14)+'</button></div>';
  }).join(''):'<div class="empty" style="padding:22px 4px"><div class="e-ico">🍅</div><div class="e-t">还没有专注记录<br><span style="font-size:12px">点上面的「开始专注」，25 分钟后自动记一笔</span></div></div>')+'</div>';

 $('#v-pomodoro').innerHTML='<div class="grid2">'+timer+'<div>'+stats+list+'</div></div>';
}

/* ---------- 攒钱目标 ---------- */
function goalPct(g){return g.target>0?clamp((g.saved||0)/g.target,0,1):0;}
function goalMonthsLeft(g){
 if(!g.deadline)return 0;
 var d=parseD(g.deadline),n=new Date();
 var m=(d.getFullYear()-n.getFullYear())*12+(d.getMonth()-n.getMonth());
 if(d.getDate()<n.getDate())m--;
 return Math.max(m,0);
}
function goalAdd(kind,g,amount){
 if(kind==='edit'){
  return formModal('编辑目标',[
   {k:'name',label:'目标名称',value:g.name,required:true},
   {k:'target',label:'目标金额（¥）',type:'number',value:g.target,min:1,step:10,required:true,inputmode:'decimal'},
   {k:'saved',label:'已攒金额（¥）',type:'number',value:g.saved||0,min:0,step:10,inputmode:'decimal'},
   {k:'deadline',label:'截止日期（可选）',type:'date',value:g.deadline||''},
   {k:'note',label:'备注（可选）',value:g.note||'',placeholder:'例如：换新手机 / 旅行基金'}
  ],{okText:'保存'}).then(function(v){
   if(!v)return;
   g.name=v.name;g.target=+v.target;g.saved=+v.saved||0;g.deadline=v.deadline;g.note=v.note;
   save();renderAll();toast('✅ 目标已更新');
  });
 }
 var isAdd=kind==='in';
 formModal((isAdd?'存入 · ':'取出 · ')+g.name,[
  {k:'amount',label:'金额（¥）',type:'number',min:0.01,step:1,required:true,inputmode:'decimal',placeholder:'100'},
  {k:'note',label:'备注（可选）',value:isAdd?'攒钱':'',placeholder:'生活费结余 / 兼职收入'}
 ],{okText:isAdd?'存入':'取出'}).then(function(v){
  if(!v)return;
  var amt=+v.amount||0;
  if(amt<=0){toast('金额要大一些');return;}
  var delta=isAdd?amt:-amt;
  g.saved=Math.max(0,(g.saved||0)+delta);
  if(g.deadline&&g.saved>=g.target)toast('🎉 目标「'+esc(g.name)+'」已达成！');
  S.goalLogs.push({id:uid(),gid:g.id,date:TODAY(),amount:delta,note:v.note||''});
  save();renderAll();
  toast((delta>0?'💰 已存入 ':'💸 已取出 ')+moneyFull(Math.abs(delta))+' · 当前 '+money(g.saved));
 });
}
function renderGoalsCard(compact){
 var list=S.goals.slice();
 var saved=sum(list,function(g){return g.saved||0;}),target=sum(list,function(g){return g.target||0;});
 var pct=target?clamp(saved/target,0,1):0;
 var head='<div class="card-h"><div class="t">'+icon('target')+'攒钱目标</div>'+
  (compact?'<button class="btn btn-sm" data-act="go-money">去管理 →</button>':'<span class="d">已攒 '+money(saved)+' / '+money(target)+'</span>')+'</div>';
 if(!list.length){
  return '<div class="card">'+head+'<div class="empty" style="padding:20px 4px"><div class="e-ico">🎯</div><div class="e-t">还没有攒钱目标<br><span style="font-size:12px">比如：换手机 ¥3000、旅行基金 ¥1500</span></div></div>'+
   (compact?'':'')+'<form class="goal-form" id="goalForm"><input name="gName" placeholder="目标名称" required><input name="gTarget" type="number" min="1" step="10" placeholder="目标金额" required><input name="gDeadline" type="date" title="截止日期（可选）"><button class="btn btn-primary btn-sm">'+icon('plus',14)+'新建</button></form></div>';
 }
 var body=list.map(function(g){
  var p=goalPct(g),left=Math.max(0,g.target-(g.saved||0)),ml=goalMonthsLeft(g);
  var per=ml>0?Math.ceil(left/ml):left;
  var dueTxt=g.deadline?('截止 '+g.deadline.slice(5).replace('-','/')+(ml>0?'（剩 '+ml+' 个月）':'（已到期）')):'无截止日期';
  return '<div class="goal-item"><div class="goal-top"><span class="goal-name">'+esc(g.name)+'</span><span class="goal-pct">'+Math.round(p*100)+'%</span></div>'+
   '<div class="goal-bar"><i style="width:'+(p*100).toFixed(1)+'%"></i></div>'+
   '<div class="goal-meta"><span>'+money(g.saved||0)+' / '+money(g.target)+'</span><span>'+dueTxt+'</span></div>'+
   (left>0?'<div class="goal-note">还差 '+money(left)+(ml>0?' · 每月存 '+money(per)+' 可达':'')+'</div>':'<div class="goal-note" style="color:var(--teal)">🎉 已达成，可以考虑下一个目标了</div>')+
   (compact?'':'<div class="goal-acts"><button class="btn btn-sm" data-act="goal-in" data-id="'+g.id+'">＋存入</button><button class="btn btn-sm" data-act="goal-out" data-id="'+g.id+'">－取出</button><button class="btn btn-sm" data-act="goal-edit" data-id="'+g.id+'">编辑</button><button class="btn-icon danger" data-act="goal-del" data-id="'+g.id+'">'+icon('trash',14)+'</button></div>')+
   '</div>';
 }).join('');
 if(compact){
  var top=list.slice().sort(function(a,b){return goalPct(b)-goalPct(a);}).slice(0,2).map(function(g){
   return '<div style="margin-top:10px"><div class="goal-top"><span style="font-size:12.5px">'+esc(g.name)+'</span><span class="goal-pct" style="font-size:11.5px">'+Math.round(goalPct(g)*100)+'%</span></div><div class="goal-bar" style="height:6px"><i style="width:'+(goalPct(g)*100).toFixed(1)+'%"></i></div></div>';
  }).join('');
  return '<div class="card">'+head+'<div style="font-size:12.5px;color:var(--ink2)">已攒 <b style="color:var(--amber-deep);font-size:17px">'+money(saved)+'</b> · 目标 '+money(target)+'</div><div class="goal-bar" style="margin-top:8px"><i style="width:'+(pct*100).toFixed(1)+'%"></i></div>'+top+'<div style="font-size:11px;color:var(--ink3);margin-top:8px">共 '+list.length+' 个目标，继续加油 💪</div></div>';
 }
 return '<div class="card">'+head+'<div class="goal-bar" style="margin-bottom:14px"><i style="width:'+(pct*100).toFixed(1)+'%"></i></div>'+body+
  '<form class="goal-form" id="goalForm" style="margin-top:12px;margin-bottom:0"><input name="gName" placeholder="新目标，例如：换手机" required><input name="gTarget" type="number" min="1" step="10" placeholder="目标金额" required><input name="gDeadline" type="date" title="截止日期（可选）"><button class="btn btn-primary btn-sm">'+icon('plus',14)+'新建</button></form></div>';
}
/* ---------- 考试 ---------- */
function addExam(){
 formModal('添加考试 / 倒计时',[
  {k:'name',label:'名称',value:'',required:true,placeholder:'例如：英语六级 / 高数期末'},
  {k:'date',label:'日期',value:addDays(TODAY(),30),type:'date',required:true},
  {k:'note',label:'备注（可选）',value:'',placeholder:'考场 / 复习范围 / 目标分数'}
 ],{okText:'添加'}).then(function(v){
  if(!v)return;
  S.exams.push({id:uid(),name:v.name,date:v.date,note:v.note});
  S.exams.sort(function(a,b){return a.date.localeCompare(b.date);});
  save();renderAll();toast('🎯 已添加，共 '+S.exams.length+' 个倒计时');
 });
}

/* ---------- 今日总览 ---------- */
function heroLine(doneN,total,overdue){
 if(!total)return '今天先慢一点，也没关系。';
 if(doneN>=total)return '清单都亮起来了，真好看。';
 if(overdue>0)return '有几件事落在了昨天，我们一件件捡起来。';
 var h=new Date().getHours();
 if(h<9)return '新的一天，先从最小的一件开始。';
 if(h<12)return '上午好，把注意力放在一件事上。';
 if(h<18)return '把今天过成自己喜欢的样子。';
 return '夜深了，做完手边这点就早点休息。';
}
function todayNextLine(t,openToday,nextC){
 var now=new Date(),nowMin=now.getHours()*60+now.getMinutes();
 if(nextC&&nextC.date===t){
  return '下一节课：'+esc(nextC.course.name)+' · '+PERIODS[nextC.course.start-1].s+(nextC.course.room?' · '+esc(nextC.course.room):'')+'，还有 '+fmtDelta(nextC.startTs-Date.now())+'。';
 }
 var nextTask=openToday.filter(function(x){return !!x.time;}).map(function(x){return{x:x,m:+x.time.slice(0,2)*60+ +x.time.slice(3)};})
  .filter(function(o){return o.m>=nowMin;}).sort(function(a,b){return a.m-b.m;})[0];
 if(nextTask)return '下一件：'+nextTask.x.time+' '+esc(nextTask.x.title)+'。';
 if(openToday.length)return '还有 '+openToday.length+' 件待办，挑一件最想做的先开始。';
 return '今天的待办都清空了，给自己留一点空白吧。';
}
function renderToday(){
 var t=TODAY();
 var todays=S.tasks.filter(function(x){return x.date===t;}).sort(function(a,b){return (prioRank(b)-prioRank(a))||((a.time||'99:99').localeCompare(b.time||'99:99'));});
 var openToday=todays.filter(function(x){return !x.done;});
 var doneN=todays.length-openToday.length;
 var overdue=S.tasks.filter(function(x){return !x.done&&x.date<t;}).length;
 var dayExp=sum(S.records.filter(function(r){return r.date===t&&r.type==='expense';}),function(r){return r.amount;});
 var ym=monthOf(t),mDays=daysInMonth(ym);
 var mRec=S.records.filter(function(r){return monthOf(r.date)===ym;});
 var mExp=sum(mRec.filter(function(r){return r.type==='expense';}),function(r){return r.amount;});
 var mInc=sum(mRec.filter(function(r){return r.type==='income';}),function(r){return r.amount;});
 var dailyBudget=S.settings.budget/mDays;
 var pace=mExp/(parseD(t).getDate())*mDays;
 var habitsToday=S.habits.filter(function(h){return S.logs.some(function(l){return l.hid===h.id&&l.date===t;});}).length;
 var st=streak();
 var pctT=todays.length?doneN/todays.length:0;
 var hpct=S.habits.length?habitsToday/S.habits.length:0;
 var todayP=S.pomos.filter(function(p){return p.date===t;});
 var todayPMin=pomoMins(todayP);
 var mood=getMood(t);
 var todayCourses=S.courses.filter(function(c){return c.day===wdNum(t);});
 var nextC=nextCourse();

 var R=58,C=2*Math.PI*R,off=C*(1-pctT);
 var hero='<div class="hero">'+
  '<div class="hero-main">'+
   '<div class="hero-eyebrow">📅 '+(parseD(t).getMonth()+1)+' 月 '+parseD(t).getDate()+' 日 · '+wdOf(t)+' · '+greeting()+'</div>'+
   '<h1>'+heroLine(doneN,todays.length,overdue)+'</h1>'+
   '<div class="hero-sub">'+esc(S.settings.nick)+'，'+todayNextLine(t,openToday,nextC)+(overdue?' 另外有 '+overdue+' 件逾期，别忘了顺延。':'')+'</div>'+
   '<div class="hero-actions">'+
    '<button class="btn btn-primary btn-sm" data-act="focus-quick">'+icon('plus',14)+'添加任务</button>'+
    '<button class="btn btn-sm" data-act="go-money">'+icon('wallet',14)+'记一笔</button>'+
    '<button class="btn btn-sm" data-act="pomo-go">'+icon('play',14)+'开始专注</button>'+
    '<button class="btn btn-sm" data-act="skin">'+icon('palette',14)+'换皮肤</button>'+
   '</div>'+
  '</div>'+
  '<div class="hero-side">'+
   '<div class="hero-ring"><svg viewBox="0 0 132 132">'+
    '<circle cx="66" cy="66" r="'+R+'" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="9"/>'+
    '<circle cx="66" cy="66" r="'+R+'" fill="none" stroke="var(--amber)" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 66 66)"/>'+
    '</svg><div class="hr-center"><div class="hr-num">'+Math.round(pctT*100)+'%</div><div class="hr-lab">今日完成</div></div></div>'+
   '<div class="hero-chips"><span>🔥 连续 '+st+' 天</span><span>🍅 '+todayPMin+' 分钟</span><span>📚 '+todayCourses.length+' 节课</span><span>💸 '+money(dayExp)+'</span></div>'+
  '</div>'+
 '</div>';

 function statCard(ic,label,num,sub,cls){
  return '<div class="stat"><div class="s-top"><span class="s-ico">'+icon(ic,14)+'</span><span class="s-label">'+label+'</span></div>'+
   '<div class="s-num '+(cls||'')+'">'+num+'</div><div class="s-sub">'+(sub||'')+'</div></div>';
 }
 var stats='<div class="stat-strip">'+
  statCard('check','今日待办',doneN+' / '+todays.length,'完成率 '+Math.round(pctT*100)+'%')+
  statCard('wallet','今日支出',money(dayExp),dayExp>dailyBudget?'日均预算 '+money(dailyBudget)+' · 超了':'日均预算 '+money(dailyBudget))+
  statCard('chart','本月结余',(mInc-mExp>=0?'+':'')+money(mInc-mExp),'收入 '+money(mInc)+' · 支出 '+money(mExp),(mInc-mExp>=0?'green':'red'))+
  statCard('flame','连续打卡',st+' 天','今日习惯 '+habitsToday+'/'+S.habits.length)+
 '</div>';

 var taskList=todays.length?todays.map(taskItem).join(''):'<div class="today-task-empty">今天还没有任务，写一件最小的事开始吧 🌱</div>';
 var tasksCard='<div class="card"><div class="card-h"><div class="t">'+icon('check')+'今日待办<span class="pill" style="margin-left:4px">'+doneN+'/'+todays.length+'</span></div>'+
  '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">'+
   (overdue?'<button class="btn btn-sm" data-act="postpone-all" style="color:var(--red);border-color:var(--accent-soft)">顺延 '+overdue+' 条逾期</button>':'')+
   '<button class="btn btn-sm" data-act="go-tasks">全部 →</button></div></div>'+
  '<div class="today-progress"><i style="width:'+(pctT*100).toFixed(1)+'%"></i></div>'+
  '<form id="quickTask" class="task-form" style="margin-bottom:6px"><input id="qTitle" placeholder="快速添加今天的任务，回车即可" style="flex:1;min-width:140px"><button class="btn btn-primary btn-sm">'+icon('plus',14)+'</button></form>'+
  taskList+'</div>';

 var habitBtns=S.habits.length?S.habits.map(function(h){
  var on=S.logs.some(function(l){return l.hid===h.id&&l.date===t;});
  return '<button class="chip '+(on?'on':'')+'" data-act="hcheck" data-id="'+h.id+'" style="padding:8px 13px;font-size:12.5px">'+(on?'✅ ':'⭕ ')+esc(h.name)+'</button>';
 }).join(''):'<div class="today-task-empty">还没有习惯，去「日程任务 → 习惯打卡」加一个 🌱</div>';
 var habitsCard='<div class="card"><div class="card-h"><div class="t">'+icon('flame')+'今日习惯</div><span class="d">'+habitsToday+' / '+S.habits.length+' 完成</span></div>'+
  '<div class="chips">'+habitBtns+'</div>'+
  '<div class="today-progress" style="margin-top:12px"><i style="width:'+(hpct*100).toFixed(1)+'%"></i></div>'+
  '<div class="today-card-hint">连续 '+st+' 天有记录 · 点一下就能打卡</div></div>';

 var last7=[];
 for(var i=6;i>=0;i--){var d=addDays(t,-i);
  last7.push({v:sum(S.records.filter(function(r){return r.date===d&&r.type==='expense';}),function(r){return r.amount;}),
   label:(parseD(d).getMonth()+1)+'月'+(parseD(d).getDate())+'日 '+wdOf(d),short:(parseD(d).getMonth()+1)+'/'+parseD(d).getDate()});}
 var barsCard='<div class="card"><div class="card-h"><div class="t">'+icon('wallet')+'近 7 日支出</div><span class="d">日均 '+money(sum(last7,function(x){return x.v;})/7)+'</span></div>'+barsSVG(last7)+'</div>';

 var moodCard='<div class="card"><div class="card-h"><div class="t">'+icon('note')+'今日心情 & 专注</div><span class="d">'+wdOf(t)+'</span></div>'+
  '<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start">'+
   '<div style="flex:1;min-width:220px">'+
    '<div class="mood-pick" id="moodPick">'+MOODS.map(function(m){return '<button data-act="mood" data-v="'+m.v+'" class="'+(mood.mood===m.v?'on':'')+'" title="'+m.t+'">'+m.v+'</button>';}).join('')+'</div>'+
    '<textarea class="quote-box" id="dayQuote" placeholder="今天的一句话：发生了什么、感觉如何（会一起写进复盘）">'+esc(mood.note||'')+'</textarea>'+
   '</div>'+
   '<div style="flex:none;min-width:150px;text-align:right;padding-top:2px">'+
    '<div style="font-size:12px;color:var(--ink2)">今日专注</div>'+
    '<div style="font-size:24px;font-weight:800;color:var(--amber-deep);line-height:1.3">'+todayPMin+' <span style="font-size:12px;font-weight:400;color:var(--ink2)">分钟</span></div>'+
    '<div class="today-card-hint">'+todayP.length+' 个番茄</div>'+
    '<button class="btn '+(UI.pomoRunning?'':'btn-primary')+' btn-sm" data-act="pomo-go" style="margin-top:8px">'+(UI.pomoRunning?icon('pause',14)+'专注中 '+pomoClock():icon('play',14)+'开始专注')+'</button>'+
   '</div>'+
  '</div></div>';

 var xiCta='<div class="card xi-cta"><div class="xi-cta-head"><div class="xi-avatar">🌤</div><div><b>小曦</b><span>你的生活小助理</span></div></div>'+
  '<p>'+xiTodayLine()+'</p>'+
  '<button class="btn btn-sm" data-act="xi-open">和小曦聊聊 →</button></div>';

 var reviewCta='<div class="card review-cta">'+
  '<div style="flex:1;min-width:240px"><div class="rc-t">✨ 生成今日复盘</div>'+
  '<div class="rc-d">把今天完成的事、习惯、专注和花销整理成一份有温度的小结。本月预算已用 <b>'+Math.round(mExp/(S.settings.budget||1)*100)+'%</b>'+(pace>S.settings.budget?' · 节奏偏快，注意超支':'')+'</div></div>'+
  '<button class="btn btn-primary" data-act="gen-day">'+icon('spark',15)+'立即生成</button></div>';

 $('#v-today').innerHTML=hero+stats+
  '<div class="today-dash">'+
   '<div class="today-col today-main">'+
    tasksCard+
    '<div class="today-two">'+renderTodayCoursesCard()+renderExamCard()+'</div>'+
    '<div class="today-two">'+habitsCard+barsCard+'</div>'+
    moodCard+
    renderGoalsCard(true)+
   '</div>'+
   '<aside class="today-col side">'+
    xiCta+
    renderDashboardCard()+
    '<div id="calWrap">'+renderCalendarCard()+'</div>'+
   '</aside>'+
  '</div>'+
  reviewCta;
}

/* ---------- 日程任务 ---------- */
function prioRank(t){return t.prio==='high'?2:(t.prio==='low'?0:1);}
function bucketOf(d){
 var t=TODAY();
 if(d<t)return'overdue';
 if(d===t)return'today';
 if(d===addDays(t,1))return'tomorrow';
 if(d<=addDays(mondayOf(t),6))return'week';
 return'later';
}
function dateLabel(d){
 var t=TODAY();
 if(d===t)return'今天';
 if(d===addDays(t,-1))return'昨天';
 if(d===addDays(t,1))return'明天';
 var p=parseD(d);
 return (p.getMonth()+1)+'月'+p.getDate()+'日 '+wdOf(d);
}
function taskItem(x){
 var meta=[];
 if(x.date)meta.push('<span>'+dateLabel(x.date)+'</span>');
 if(x.time)meta.push('<span>⏰ '+esc(x.time)+'</span>');
 meta.push('<span class="tag">'+tcatName(x.cat)+'</span>');
 if(x.prio&&x.prio!=='mid')meta.push('<span class="prio '+x.prio+'">'+prioName(x.prio)+'</span>');
 if(x.repeat&&x.repeat!=='none')meta.push('<span class="tag">🔁 '+repeatName(x.repeat)+'</span>');
 if(x.remind)meta.push('<span class="tag bell">'+icon('bell',10)+'提醒</span>');
 return '<div class="task '+(x.done?'done':'')+'" data-id="'+x.id+'">'+
  '<div class="check '+(x.done?'on':'')+'" data-act="toggle" data-id="'+x.id+'">'+(x.done?icon('tick',12):'')+'</div>'+
  '<div class="t-body"><div class="t-title">'+esc(x.title)+'</div><div class="meta">'+meta.join('')+'</div>'+(x.note?'<div class="t-note">'+esc(x.note)+'</div>':'')+'</div>'+
  '<div class="task-acts">'+
   '<button class="btn-icon '+(x.remind?'on':'')+'" data-act="remind" data-id="'+x.id+'" title="提醒开关">'+icon('bell',16)+'</button>'+
   '<button class="btn-icon" data-act="edit-task" data-id="'+x.id+'" title="编辑任务">'+icon('pencil',16)+'</button>'+
   '<button class="btn-icon danger" data-act="del-task" data-id="'+x.id+'" title="删除">'+icon('trash',16)+'</button></div></div>';
}
function taskSort(a,b){
 return (prioRank(b)-prioRank(a))||((a.time||'99:99').localeCompare(b.time||'99:99'))||a.title.localeCompare(b.title);
}
function renderTasks(){
 var t=TODAY();
 var form='<div class="card"><form id="taskForm" class="task-form">'+
  '<input id="tTitle" placeholder="要做点什么？例如：高数作业 P42" required style="flex:1;min-width:170px">'+
  '<input type="date" id="tDate" value="'+t+'" style="width:132px">'+
  '<input type="time" id="tTime" style="width:108px" title="选填，到点提醒">'+
  '<select id="tCat" style="width:96px">'+TCATS.map(function(c){return '<option value="'+c.id+'">'+c.name+'</option>';}).join('')+'</select>'+
  '<select id="tPrio" style="width:100px">'+PRIOS.map(function(p){return '<option value="'+p.id+'" '+(p.id==='mid'?'selected':'')+'>'+p.name+'</option>';}).join('')+'</select>'+
  '<button class="btn btn-primary">'+icon('plus',14)+'添加</button></form>'+
  '<div class="search-row"><input id="taskSearch" placeholder="🔍 搜索任务标题或备注" value="'+esc(UI.taskQ)+'">'+
  (UI.taskQ?'<button class="btn btn-sm sr-clear" data-act="search-clear">清空</button>':'')+'</div>'+
  '<div class="hint" style="margin-top:10px">💡 任务支持优先级、重复（完成后自动排到下一次）和备注。填了时间的会在到点时提醒；卡片右侧三个按钮分别是提醒开关、编辑、删除。</div></div>';

 var tabs='<div class="card"><div class="card-h"><div class="seg" id="taskTabSeg">'+
  '<button data-v="tasks" class="'+(UI.taskTab==='tasks'?'on':'')+'">📋 任务</button>'+
  '<button data-v="habits" class="'+(UI.taskTab==='habits'?'on':'')+'">🌱 习惯打卡</button></div></div></div>';

 var body;
 if(UI.taskTab==='tasks'){
  var f=UI.taskFilter;
  var q=UI.taskQ.trim().toLowerCase();
  function match(x){return !q||((x.title||'')+' '+(x.note||'')+' '+tcatName(x.cat)).toLowerCase().indexOf(q)>=0;}
  var all=S.tasks.slice().sort(taskSort);
  var base=all.filter(match);
  var open=base.filter(function(x){return !x.done;});
  var done=base.filter(function(x){return x.done;}).sort(function(a,b){return (b.doneAt||b.date).localeCompare(a.doneAt||a.date);});
  var list,emptyTip;
  if(f==='open'){list=open;emptyTip='没有未完成的任务，休息一下也不错。';}
  else if(f==='done'){list=done;emptyTip='还没有完成的任务，去勾掉一件吧。';}
  else if(f==='today'){list=open.filter(function(x){return x.date===t;});emptyTip='今天没有未完成任务。';}
  else if(f==='week'){list=open.filter(function(x){return x.date>=mondayOf(t)&&x.date<=addDays(mondayOf(t),6);});emptyTip='本周没有未完成任务。';}
  else {list=open.concat(done);emptyTip='还没有任务，在上方输入框添加第一条吧。';}

  var overdueN=S.tasks.filter(function(x){return !x.done&&x.date<t;}).length;
  var filters='<div class="chips" style="margin:14px 2px 4px">'+
   [['open','未完成 ('+open.length+')'],['today','今天'],['week','本周'],['done','已完成 ('+done.length+')'],['all','全部']].map(function(x){
    return '<button class="chip '+(f===x[0]?'on':'')+'" data-act="tf" data-v="'+x[0]+'">'+x[1]+'</button>';
   }).join('')+(overdueN?'<button class="chip" data-act="postpone-all" style="color:var(--red);border-color:rgba(208,80,63,.35)">⏩ 逾期 '+overdueN+' 条顺延</button>':'')+'</div>';

  var groups={overdue:'已逾期',today:'今天',tomorrow:'明天',week:'本周内',later:'以后'};
  var order=['overdue','today','tomorrow','week','later'];
  var html='';
  if(q&&!base.length)emptyTip='没有找到包含「'+esc(UI.taskQ)+'」的任务。';
  order.forEach(function(k){
   var items=list.filter(function(x){return bucketOf(x.date)===k&&!x.done;});
   if(!items.length)return;
   html+='<div class="group-label '+(k==='overdue'?'red':'')+'">'+(k==='overdue'?'⚠️ ':'')+groups[k]+' <span class="cnt">'+items.length+'</span></div>'+items.map(taskItem).join('');
  });
  var doneItems=list.filter(function(x){return x.done;});
  if(doneItems.length){
   html+='<div class="group-label" style="color:var(--green)">✅ 已完成 <span class="cnt">'+doneItems.length+'</span></div>'+doneItems.map(taskItem).join('');
  }
  if(!html)html='<div class="card"><div class="empty"><div class="e-ico">🗒️</div><div class="e-t">'+emptyTip+'</div></div></div>';
  else html='<div class="card" style="padding-top:6px">'+html+'</div>';
  body=filters+html;
 }else{
  body=renderHabits();
 }
 $('#v-tasks').innerHTML=form+tabs+body;
}
function renderHabits(){
 var t=TODAY();
 var list=S.habits.map(function(h){
  var on=S.logs.some(function(l){return l.hid===h.id&&l.date===t;});
  var total=S.logs.filter(function(l){return l.hid===h.id;}).length;
  var last7=0;
  for(var i=0;i<7;i++){var dd=addDays(t,-i);if(S.logs.some(function(l){return l.hid===h.id&&l.date===dd;}))last7++;}
  return '<div class="habit-row"><div class="check big '+(on?'on':'')+'" data-act="hcheck" data-id="'+h.id+'">'+(on?icon('tick',14):'')+'</div>'+
   '<div class="h-name">'+esc(h.name)+'<div style="font-size:11px;color:var(--ink3);margin-top:1px">近 7 天 '+last7+'/7</div></div>'+
   '<div class="h-streak">🔥 '+habitStreak(h.id)+' 天</div>'+
   '<div class="h-total">累计 '+total+' 次</div>'+
   '<button class="btn-icon" data-act="edit-habit" data-id="'+h.id+'" title="重命名">'+icon('pencil',15)+'</button>'+
   '<button class="btn-icon danger" data-act="del-habit" data-id="'+h.id+'" title="删除">'+icon('trash',15)+'</button></div>';
 }).join('')||'<div class="empty"><div class="e-ico">🌱</div><div class="e-t">还没有习惯<br>比如：背单词、早睡、运动、不喝奶茶</div></div>';

 var cells='',start=addDays(t,-104);
 var counts={};
 S.logs.forEach(function(l){counts[l.date]=(counts[l.date]||0)+1;});
 for(var i=0;i<105;i++){
  var d=addDays(start,i),c=counts[d]||0,lv=c>=5?4:(c>=3?3:(c>=1?2:(c>=0&&c<1?0:0)));
  if(c===0)lv=0;else if(c<=2)lv=1;else if(c<=4)lv=2;else lv=3;
  cells+='<i class="'+(lv?'l'+lv:'')+'" title="'+(parseD(d).getMonth()+1)+'月'+(parseD(d).getDate())+'日 · '+c+' 项打卡"></i>';
 }
 var maxStreak=0,cur=0,d2=addDays(t,-104);
 for(var j=0;j<105;j++){
  var dd=addDays(d2,j);
  if(counts[dd]){cur++;if(cur>maxStreak)maxStreak=cur;}else cur=0;
 }
 var monthDone=S.logs.filter(function(l){return monthOf(l.date)===monthOf(t);}).length;
 var hd=S.habits.filter(function(h){return S.logs.some(function(l){return l.hid===h.id&&l.date===t;});}).length;

 return '<div class="card"><form id="habitForm" class="task-form"><input id="hName" placeholder="新习惯，例如：每天背 30 个单词" required style="flex:1;min-width:170px"><button class="btn btn-primary">'+icon('plus',14)+'添加习惯</button></form></div>'+
 '<div class="grid2">'+
 '<div class="card"><div class="card-h"><div class="t">'+icon('flame')+'我的习惯</div><span class="d">点击圆圈打卡</span></div>'+list+'</div>'+
 '<div class="card"><div class="card-h"><div class="t">'+icon('cal')+'打卡热力图</div><span class="d">近 15 周</span></div>'+
  '<div class="heat">'+cells+'</div>'+
  '<div class="heat-legend">少<i style="background:var(--line)"></i><i class="l1" style="background:var(--amber);opacity:.35"></i><i class="l2" style="background:var(--amber);opacity:.6"></i><i class="l3" style="background:var(--amber);opacity:.82"></i><i class="l4" style="background:var(--amber)"></i>多</div>'+
  '<div class="divider"></div>'+
  '<div class="stat-grid" style="grid-template-columns:repeat(3,1fr);margin:0">'+
  '<div class="stat" style="box-shadow:none;padding:10px 12px"><div class="s-label">今日完成</div><div class="s-num" style="font-size:18px">'+hd+' / '+S.habits.length+'</div></div>'+
  '<div class="stat" style="box-shadow:none;padding:10px 12px"><div class="s-label">本月打卡</div><div class="s-num" style="font-size:18px">'+monthDone+'</div></div>'+
  '<div class="stat" style="box-shadow:none;padding:10px 12px"><div class="s-label">最长连续</div><div class="s-num" style="font-size:18px">'+maxStreak+' 天</div></div>'+
  '</div></div>'+
 '</div>';
}

/* ---------- 记账 ---------- */
function renderMoney(){
 var t=TODAY();
 var r=rangeOf(UI.moneyRange),pr=prevRange(UI.moneyRange);
 var cats=UI.moneyType==='expense'?EXP:INC;
 var sel=UI.moneyCat||cats[0].id;

 var draft=UI.moneyDraft;
 if(!draft.date)draft.date=t;

 var entry='<div class="card">'+
  '<div class="seg" id="mTypeSeg" style="width:100%;display:flex"><button data-v="expense" class="'+(UI.moneyType==='expense'?'on':'')+'" style="flex:1;text-align:center">支出</button><button data-v="income" class="'+(UI.moneyType==='income'?'on':'')+'" style="flex:1;text-align:center">收入</button></div>'+
  '<div class="amount-wrap"><span>¥</span><input id="mAmount" type="number" min="0" step="0.01" placeholder="0.00" inputmode="decimal" value="'+esc(draft.amount)+'"></div>'+
  '<div class="cat-grid" id="mCats">'+cats.map(function(c){
   return '<button class="chip '+(sel===c.id?'on':'')+'" data-act="mcat" data-v="'+c.id+'">'+c.icon+' '+c.name+'</button>';}).join('')+'</div>'+
  '<input id="mNote" placeholder="备注（可选），比如：食堂二两米饭" style="width:100%;margin-bottom:8px" value="'+esc(draft.note)+'">'+
  '<div class="form-row"><input type="date" id="mDate" value="'+(draft.date||t)+'"><button class="btn btn-primary" id="mSave" style="flex:none">'+icon('plus',14)+'记一笔</button></div>'+
  '<div class="chips" style="margin-top:10px">'+[5,10,15,20,30,50].map(function(v){return '<button class="chip" data-act="quick-amt" data-v="'+v+'">+'+v+'</button>';}).join('')+'</div>'+
  '<div style="font-size:11px;color:var(--ink3);margin-top:8px">回车快速保存 · 点下方明细可编辑 · 支持导出 CSV 给 Excel</div>'+
  '</div>';

 var rec=S.records.filter(function(x){return x.date>=r.start&&x.date<=r.end;});
 var exp=rec.filter(function(x){return x.type==='expense';}),inc=rec.filter(function(x){return x.type==='income';});
 var expSum=sum(exp,function(x){return x.amount;}),incSum=sum(inc,function(x){return x.amount;});
 var prevRec=S.records.filter(function(x){return x.date>=pr.start&&x.date<=pr.end&&x.type==='expense';});
 var prevSum=sum(prevRec,function(x){return x.amount;});
 var cmpTxt=prevSum>0?((expSum-prevSum)/prevSum*100):0;
 var ym=monthOf(t),mExp=sum(S.records.filter(function(x){return monthOf(x.date)===ym&&x.type==='expense';}),function(x){return x.amount;});
 var budget=S.settings.budget||0;
 var remain=budget-mExp;
 var daysLeft=daysInMonth(ym)-parseD(t).getDate()+1;

 var over=budget>0&&mExp>budget?'<div class="over-banner">'+icon('bell',16)+'<span><b>本月已超支 '+moneyFull(mExp-budget)+'</b> · 剩余 '+daysLeft+' 天，接下来的日子建议每天控制在 '+money(Math.max(remain,0)/daysLeft)+' 以内</span></div>':'';

 var summary='<div class="stat-grid">'+
  '<div class="stat"><div class="s-label">总支出（'+r.label+'）</div><div class="s-num red">'+money(expSum)+'</div><div class="s-sub">'+(prevSum>0?'较上期 '+(cmpTxt>=0?'<span style="color:var(--red)">+'+cmpTxt.toFixed(0)+'%</span>':'<span style="color:var(--green)">'+cmpTxt.toFixed(0)+'%</span>'):'暂无对比')+'</div></div>'+
  '<div class="stat"><div class="s-label">总收入</div><div class="s-num green">'+money(incSum)+'</div><div class="s-sub">'+inc.length+' 笔</div></div>'+
  '<div class="stat"><div class="s-label">净额</div><div class="s-num '+(incSum-expSum>=0?'green':'red')+'">'+(incSum-expSum>=0?'+':'')+money(incSum-expSum)+'</div><div class="s-sub">收入 − 支出</div></div>'+
  '<div class="stat"><div class="s-label">日均支出</div><div class="s-num">'+money(expSum/r.days)+'</div><div class="s-sub">按本期 '+r.days+' 天计</div></div>'+
 '</div>';

 var byCat={};
 exp.forEach(function(x){byCat[x.cat]=(byCat[x.cat]||0)+x.amount;});
 var items=Object.keys(byCat).map(function(k){return{value:byCat[k],color:catOf(k).color,cat:k};}).sort(function(a,b){return b.value-a.value;});
 var donut='<div class="card"><div class="card-h"><div class="t">'+icon('wallet')+'支出构成</div><span class="d">共 '+exp.length+' 笔支出</span></div>'+
  '<div class="chart-flex">'+donutSVG(items.map(function(i){return{value:i.value,color:i.color};}),money(expSum),'本期支出')+
  '<div class="legend">'+(items.length?items.map(function(i){
   var pct=expSum?i.value/expSum*100:0;
   return '<div class="legend-row"><span class="dot" style="background:'+i.color+'"></span><span class="l-name">'+catOf(i.cat).name+'</span><span class="l-val">'+money(i.value)+'</span><span class="bar"><i style="width:'+pct.toFixed(1)+'%;background:'+i.color+'"></i></span><span class="l-pct">'+pct.toFixed(0)+'%</span></div>';
  }).join(''):'<div class="empty" style="padding:20px 4px"><div class="e-t">本期还没有支出记录</div></div>')+'</div></div></div>';

 var barsData=[];
 if(UI.moneyRange==='day'){barsData=[{v:expSum,label:r.label,short:'今天'}];}
 else{
  var s=parseD(r.start),e=parseD(r.end);
  for(var d=new Date(s);d<=e;d=new Date(d.getTime()+86400000)){
   var ds=fmt(d);
   barsData.push({v:sum(exp.filter(function(x){return x.date===ds;}),function(x){return x.amount;}),
    label:(d.getMonth()+1)+'月'+d.getDate()+'日 '+wdOf(ds),short:(d.getMonth()+1)+'/'+d.getDate()});
  }
 }
 var trend='<div class="card"><div class="card-h"><div class="t">'+icon('cal')+'每日支出趋势</div><span class="d">'+r.label+'</span></div>'+barsSVG(barsData)+'</div>';

 var budgetCard=budget>0?
  '<div class="card"><div class="card-h"><div class="t">'+icon('flame')+'本月预算</div><span class="d">'+money(budget)+' / 月</span></div>'+
  '<div class="budget-flex">'+ringSVG(mExp/budget)+
  '<div class="budget-info">已花 <b>'+moneyFull(mExp)+'</b> · 剩余 <b style="color:'+(remain>=0?'var(--teal)':'var(--red)')+'">'+moneyFull(remain)+'</b><br>日均可用 <b>'+money(Math.max(remain,0)/daysLeft)+'</b>（还剩 '+daysLeft+' 天）<br>'+(remain<0?'⚠️ 已超支，建议开启「吃土模式」':' pace 正常，稳住')+'</div></div></div>':
  '<div class="card"><div class="card-h"><div class="t">'+icon('flame')+'本月预算</div></div><div class="hint">还没有设置月度预算。去 <a href="javascript:void(0)" data-act="go-settings">设置 → 预算</a> 填一个，超支会自动提醒。</div></div>';

 var filterCats=[];
 rec.forEach(function(x){if(filterCats.indexOf(x.cat)<0)filterCats.push(x.cat);});
 var recs=rec.slice().sort(function(a,b){return (b.date+b.createdAt).localeCompare(a.date+a.createdAt);});
 if(UI.moneyFilter!=='all')recs=recs.filter(function(x){return x.cat===UI.moneyFilter;});
 var recHtml=recs.length?recs.map(function(x){
  var c=catOf(x.cat);
  return '<div class="rec" data-act="edit-rec" data-id="'+x.id+'" style="cursor:pointer">'+
   '<div class="rec-ico">'+c.icon+'</div>'+
   '<div class="rec-body"><div class="rec-cat">'+c.name+(x.time?'<span style="font-size:11px;color:var(--ink3)"> · '+esc(x.time)+'</span>':'')+'</div>'+(x.note?'<div class="rec-note">'+esc(x.note)+'</div>':'')+'</div>'+
   '<div class="rec-date">'+dateLabel(x.date)+'</div>'+
   '<div class="rec-amt '+(x.type==='expense'?'exp':'inc')+'">'+(x.type==='expense'?'-':'+')+moneyFull(x.amount)+'</div>'+
   '<button class="btn-icon danger" data-act="del-rec" data-id="'+x.id+'" title="删除">'+icon('trash',15)+'</button></div>';
 }).join(''):'<div class="empty"><div class="e-ico">🧾</div><div class="e-t">本期还没有记录<br>在左侧「记一笔」开始吧</div></div>';

 var records='<div class="card"><div class="card-h"><div class="t">'+icon('copy')+'收支明细</div>'+
  '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><div class="seg" id="mRangeSeg">'+
  '<button data-v="day" class="'+(UI.moneyRange==='day'?'on':'')+'">日</button><button data-v="week" class="'+(UI.moneyRange==='week'?'on':'')+'">周</button><button data-v="month" class="'+(UI.moneyRange==='month'?'on':'')+'">月</button></div>'+
  '<button class="btn btn-sm" data-act="export-csv" title="导出为 CSV">'+icon('down',14)+'CSV</button></div></div>'+
  '<div class="chips" style="margin-bottom:10px"><button class="chip '+(UI.moneyFilter==='all'?'on':'')+'" data-act="mf" data-v="all">全部 ('+rec.length+')</button>'+
  filterCats.map(function(c){return '<button class="chip '+(UI.moneyFilter===c?'on':'')+'" data-act="mf" data-v="'+c+'">'+catOf(c).icon+' '+catOf(c).name+'</button>';}).join('')+'</div>'+
  recHtml+'</div>';

 $('#v-money').innerHTML='<div class="money-grid"><div>'+entry+budgetCard+renderGoalsCard(false)+'</div><div>'+summary+over+donut+trend+records+'</div></div>';
}

/* ---------- 复盘 ---------- */
function reviewPeriod(){
 if(UI.reviewType==='day'){var t=TODAY();return{start:t,end:t,label:(parseD(t).getMonth()+1)+'月'+(parseD(t).getDate())+'日 '+wdOf(t)};}
 if(UI.reviewType==='week'){var s=mondayOf(TODAY());return{start:s,end:addDays(s,6),label:(parseD(s).getMonth()+1)+'月'+(parseD(s).getDate())+'日 — '+(parseD(addDays(s,6)).getMonth()+1)+'月'+(parseD(addDays(s,6)).getDate())+'日（本周）'};}
 var ym=monthOf(TODAY());
 return{start:ym+'-01',end:ym+'-'+pad(daysInMonth(ym)),label:ym.replace('-','年')+'月'};
}
function collectData(){
 var p=reviewPeriod(),t=TODAY();
 function inR(s){return s>=p.start&&s<=p.end;}
 var tasks=S.tasks.filter(function(x){return inR(x.date);});
 var rec=S.records.filter(function(x){return inR(x.date);});
 var exp=rec.filter(function(x){return x.type==='expense';}),inc=rec.filter(function(x){return x.type==='income';});
 var byCat={};exp.forEach(function(x){byCat[x.cat]=(byCat[x.cat]||0)+x.amount;});
 var logsIn=S.logs.filter(function(l){return inR(l.date);});
 var habits=S.habits.map(function(h){
  var cnt=logsIn.filter(function(l){return l.hid===h.id;}).length;
  return{name:h.name,cnt:cnt,done:cnt>0};
 });
 var last7=[];
 for(var i=6;i>=0;i--){var d=addDays(t,-i);last7.push({d:d,v:sum(S.records.filter(function(x){return x.date===d&&x.type==='expense';}),function(x){return x.amount;})});}
 var ym=monthOf(t),mExp=sum(S.records.filter(function(x){return monthOf(x.date)===ym&&x.type==='expense';}),function(x){return x.amount;});
 var pomos=S.pomos.filter(function(x){return inR(x.date);});
 var days=Math.round((parseD(p.end)-parseD(p.start))/86400000)+1;
 var mood=(p.start===p.end)?getMood(p.start):{mood:'',note:''};
 var courses=S.courses.filter(function(c){return p.start===p.end&&c.day===wdNum(p.start);}).map(function(c){return c.name+' '+PERIODS[c.start-1].s;});
 var exams=S.exams.filter(function(x){return x.date>=p.end;}).sort(function(a,b){return a.date.localeCompare(b.date);}).slice(0,3);
 var logsCount=logsIn.length;
 var habitShould=S.habits.length*days;
 return{type:UI.reviewType,label:p.label,start:p.start,end:p.end,days:days,
  done:tasks.filter(function(x){return x.done;}),todo:tasks.filter(function(x){return !x.done;}),
  expSum:sum(exp,function(x){return x.amount;}),incSum:sum(inc,function(x){return x.amount;}),
  byCat:byCat,habits:habits,last7:last7,mExp:mExp,budget:S.settings.budget,
  pomoMin:pomoMins(pomos),pomoCnt:pomos.length,courses:courses,exams:exams,
  habitDone:habits.filter(function(h){return h.cnt>0;}).length,habitShould:habitShould,logsCount:logsCount,
  goalSaved:sum(S.goals,function(g){return g.saved||0;}),goalTarget:sum(S.goals,function(g){return g.target||0;}),
  mood:mood,recCount:rec.length};
}
function mdRender(txt){
 var out=[];
 esc(txt).split('\n').forEach(function(line){
  line=line.replace(/\s+$/,'');
  var s=line.trim();
  if(!s)return;
  s=s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
  if(/^##\s+/.test(s)){out.push('<h4>'+s.slice(3)+'</h4>');return;}
  if(/^#\s+/.test(s)){out.push('<h4>'+s.slice(2)+'</h4>');return;}
  if(/^【.+】$/.test(s)){out.push('<h5>'+s+'</h5>');return;}
  if(/^[-*·]\s?/.test(s)){out.push('<li>'+s.replace(/^[-*·]\s?/,'')+'</li>');return;}
  if(/^\d+[.、)]\s?/.test(s)){out.push('<li>'+s+'</li>');return;}
  out.push('<p>'+s+'</p>');
 });
 return out.join('');
}
function localReview(d){
 var entries=Object.keys(d.byCat).map(function(k){return[k,d.byCat[k]];}).sort(function(a,b){return b[1]-a[1];});
 var L=[];
 var typeName=d.type==='day'?'日复盘':(d.type==='week'?'周复盘':'月复盘');
 L.push('## '+d.label+' · '+typeName);
 if(d.mood&&d.mood.mood)L.push('今天的心情：'+d.mood.mood+'。（心情是数据，不是评价，先看见它。）');
 if(d.mood&&d.mood.note)L.push('你写的一句话：'+d.mood.note);
 L.push('**【完成了什么】**');
 if(d.done.length)L.push(d.done.map(function(x){return x.title;}).join('、')+'。本期共完成 '+d.done.length+' 件事。');
 else L.push('这段时间还没有打勾完成的任务，别慌，先从最小的一件事开始。');
 if(d.todo.length)L.push('还有 '+d.todo.length+' 件事挂着：'+d.todo.slice(0,4).map(function(x){return x.title;}).join('、')+(d.todo.length>4?' 等':'')+'。');
 L.push('**【时间去哪了】**');
 if(d.pomoCnt)L.push('专注 '+d.pomoCnt+' 个番茄、共 '+d.pomoMin+' 分钟'+(d.courses.length?'；课程：'+d.courses.join('、'):'')+'。');
 else if(d.courses.length)L.push('今天的课：'+d.courses.join('、')+'。还没有番茄专注记录，试着用 25 分钟启动一次。');
 else L.push('还没有专注记录。如果总感觉「没时间」，先记一天时间账，答案会自己浮出来。');
 L.push('**【习惯打卡】**');
 if(d.habits.length){
  L.push(d.habits.map(function(h){return h.name+' '+(h.cnt>0?('✓'+h.cnt+' 天'):'✗');}).join('，')+'。本期有记录 '+d.habitDone+'/'+d.habits.length+' 个习惯，累计 '+d.logsCount+' 次打卡。');
 }else L.push('还没有设置习惯，去「日程任务 → 习惯打卡」添加一个试试。');
 L.push('**【钱花在哪】**');
 if(d.expSum>0){
  var top=entries[0],pct=d.expSum?top[1]/d.expSum*100:0;
  var s='本期支出 '+moneyFull(d.expSum)+'（'+d.recCount+' 笔），最大头是'+catOf(top[0]).name+' '+money(top[1])+'，占 '+pct.toFixed(0)+'%。收入 '+moneyFull(d.incSum)+'。';
  if(d.budget>0)s+=' 本月预算已用 '+Math.round(d.mExp/d.budget*100)+'%，'+money(d.budget)+' 的额度'+(d.mExp>d.budget?'已经超了。':'还剩 '+money(d.budget-d.mExp)+'。');
  L.push(s);
 }else L.push('本期没有支出记录，要么是极简的一天，要么是忘了记账。');
 if(d.goalTarget>0)L.push('攒钱目标累计 '+money(d.goalSaved)+' / '+money(d.goalTarget)+'（'+Math.round(d.goalSaved/d.goalTarget*100)+'%）。');
 if(d.exams.length)L.push('最近的考试：'+d.exams.map(function(x){return x.name+'（D-'+examDDay(x.date)+'）';}).join('、')+'。');
 L.push('**【小建议】**');
 var tips=[];
 var budget=d.budget||0;
 if(budget>0&&d.mExp>budget*0.8)tips.push('本月预算已用 '+Math.round(d.mExp/budget*100)+'%，接下来几天可以刻意省一杯奶茶/一顿外卖。');
 if(d.todo.length>=3)tips.push('待办还堆着 '+d.todo.length+' 件，明早先只挑 1 件最重要的启动，做完再想下一件。');
 if(d.habits.length&&d.habitDone===d.habits.length)tips.push('习惯全部有记录，这个状态稳住，连续记录会复利。');
 if(d.pomoCnt===0&&d.type==='day')tips.push('今天还没有番茄记录，明天试试「25 分钟只做一件事」，比硬撑三小时有效。');
 if(entries.length&&!d.byCat.study&&d.type!=='day')tips.push('学习类投入为 0，可以考虑买本书或一门课，投资自己不亏。');
 if(!tips.length)tips.push('今天数据和状态都不错，保持节奏，明早继续。');
 tips.push('睡前花 2 分钟看看这条复盘，比刷 10 分钟短视频值。');
 L.push(tips.map(function(x){return '· '+x;}).join('\n'));
 return L.join('\n');
}
function buildPrompt(d){
 var entries=Object.keys(d.byCat).map(function(k){return catOf(k).name+' '+money(d.byCat[k]);}).join('、');
 var typeName=d.type==='day'?'今日复盘':(d.type==='week'?'本周复盘':'本月复盘');
 return '请根据以下数据生成'+typeName+'（'+d.label+'，共 '+d.days+' 天）：\n'+
 '【任务】完成 '+d.done.length+'/'+(d.done.length+d.todo.length)+'：'+(d.done.map(function(x){return x.title;}).join('、')||'无')+'；未完成：'+(d.todo.map(function(x){return x.title;}).join('、')||'无')+'\n'+
 '【专注】'+d.pomoCnt+' 个番茄钟，共 '+d.pomoMin+' 分钟'+(d.courses.length?'；今天课程：'+d.courses.join('、'):'')+'\n'+
 '【心情】'+(d.mood&&d.mood.mood?d.mood.mood:'未记录')+(d.mood&&d.mood.note?'；一句话：'+d.mood.note:'')+'\n'+
 '【习惯打卡】'+(d.habits.map(function(h){return h.name+'（'+h.cnt+' 天）';}).join('，')||'无')+'；累计 '+d.logsCount+' 次\n'+
 '【收支】支出 '+money(d.expSum)+'（'+d.recCount+' 笔）：'+(entries||'无')+'；收入 '+money(d.incSum)+'\n'+
 '【预算】月度预算 '+money(d.budget)+'，本月已用 '+money(d.mExp)+'（'+Math.round(d.mExp/(d.budget||1)*100)+'%）\n'+
 '【攒钱目标】已攒 '+money(d.goalSaved)+' / '+money(d.goalTarget)+'\n'+
 '【近7日支出】'+d.last7.map(function(x){return x.d.slice(5)+' '+money(x.v);}).join('，')+'\n\n'+
 '请输出四部分：\n1. 完成了什么：一句话盘点\n2. 时间去哪了：对任务量、专注和习惯的观察\n3. 钱花在哪：分类点评，指出最大头\n4. 总结与建议：2-3 条具体可执行的小建议（超支提醒/时间分配/习惯坚持）\n200-300字，像朋友聊天，不要罗列原始数据。';
}
async function callAI(messages){
 var st=S.settings;
 var res=await fetch((st.apiBase||'').replace(/\/+$/,'')+'/chat/completions',{
  method:'POST',
  headers:{'Content-Type':'application/json','Authorization':'Bearer '+st.apiKey},
  body:JSON.stringify({model:st.model||'gpt-4o-mini',messages:messages,temperature:0.7,max_tokens:900})
 });
 if(!res.ok){var tx='';try{tx=await res.text();}catch(e){}throw new Error('HTTP '+res.status+' '+tx.slice(0,100));}
 var j=await res.json();
 var txt=j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;
 if(!txt)throw new Error('返回格式异常');
 return txt.trim();
}
async function generateReview(){
 if(UI.genning)return;
 UI.genning=true;renderReview();
 var d=collectData();
 var useAI=S.settings.apiKey&&S.settings.apiBase;
 var text,src;
 if(useAI){
  try{
   text=await callAI([
    {role:'system',content:'你是「日省账本」的复盘助手，服务对象是中国大学生。语气亲切、具体、像朋友，避免说教和空话。用简体中文输出，多用短句。'},
    {role:'user',content:buildPrompt(d)}
   ]);
   src='ai';
  }catch(e){
   toast('⚠️ AI 调用失败（'+esc(e.message)+'），已用本地模板生成');
   text=localReview(d);src='local';
  }
 }else{
  toast('未配置 AI，已使用本地模板生成（设置里可接入大模型）');
  text=localReview(d);src='local';
 }
 UI.reviewText=text;UI.reviewSrc=src;UI.genning=false;
 S.reviews.unshift({id:uid(),type:UI.reviewType,label:d.label,text:text,src:src,createdAt:new Date().toISOString()});
 if(S.reviews.length>60)S.reviews.length=60;
 save();renderReview();renderNav();
}
function renderReview(){
 var aiOn=!!(S.settings.apiKey&&S.settings.apiBase);
 var p=reviewPeriod();
 var d=collectData();
 var typeName=UI.reviewType==='day'?'今日':(UI.reviewType==='week'?'本周':'本月');
 var hist=S.reviews.filter(function(r){return r.type===UI.reviewType;}).slice(0,8);
 var out=UI.reviewText?
  '<div class="review-out">'+mdRender(UI.reviewText)+'<div class="src">'+(UI.reviewSrc==='ai'?'✨ 由 AI 生成':'📒 由本地模板生成（未配置 AI）')+' · '+p.label+'</div></div>'+
  '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn btn-sm" data-act="copy-review">'+icon('copy',14)+'复制</button>'+
   '<button class="btn btn-sm" data-act="download-review">'+icon('down',14)+'下载 .md</button>'+
   '<button class="btn btn-sm" data-act="gen-review">'+icon('refresh',14)+'重新生成</button>'+
   '<button class="btn btn-sm" data-act="clear-review" style="color:var(--ink3)">清空预览</button></div>'
  :'<div class="empty"><div class="e-ico">✨</div><div class="e-t">点击上方按钮，生成'+typeName+'复盘<br><span style="font-size:12px">复盘会读取本'+typeName.replace('今日','天').replace('本周','周').replace('本月','月')+'的任务、专注、打卡、收支和心情</span></div></div>';

 var moodRow='';
 if(UI.reviewType==='day'){
  var mood=getMood(TODAY());
  moodRow='<div class="mood-line"><span class="mlabel">今天心情</span><div class="mood-pick" id="reviewMoodPick">'+MOODS.map(function(m){
   return '<button data-act="mood" data-v="'+m.v+'" class="'+(mood.mood===m.v?'on':'')+'" title="'+m.t+'">'+m.v+'</button>';
  }).join('')+'</div></div>'+
  '<textarea class="quote-box" id="reviewQuote" placeholder="今天的一句话 / 想记下来的事（会一起写进复盘和首页）">'+esc(mood.note||'')+'</textarea>';
 }

 var taskTotal=d.done.length+d.todo.length;
 var taskRate=taskTotal?d.done.length/taskTotal:0;
 var habitRate=d.habitShould?clamp(d.logsCount/d.habitShould,0,1):0;
 function cell(label,num,sub,cls){return '<div class="stat"><div class="s-label">'+label+'</div><div class="s-num '+(cls||'')+'">'+num+'</div><div class="s-sub">'+sub+'</div></div>';}
 var stats='<div class="review-stats">'+
  cell('任务完成率',Math.round(taskRate*100)+'%',d.done.length+' / '+taskTotal+' 项',taskRate>=0.8?'green':'')+
  cell('专注时长',Math.floor(d.pomoMin/60)+'h '+(d.pomoMin%60)+'m',d.pomoCnt+' 个番茄')+
  cell('本期支出',money(d.expSum),'收入 '+money(d.incSum),'red')+
  cell('习惯打卡',Math.round(habitRate*100)+'%',d.logsCount+' / '+d.habitShould+' 次')+
 '</div>';

 var days=[];
 for(var i=13;i>=0;i--){
  var ds=addDays(TODAY(),-i);
  days.push({ds:ds,exp:sum(S.records.filter(function(r){return r.date===ds&&r.type==='expense';}),function(r){return r.amount;}),
   task:S.tasks.filter(function(x){return x.date===ds&&x.done;}).length,
   pomo:pomoMins(S.pomos.filter(function(x){return x.date===ds;}))});
 }
 var trendMap={exp:{label:'支出',fmt:money,unit:''},task:{label:'完成任务',fmt:function(v){return v+' 项';}},pomo:{label:'专注分钟',fmt:function(v){return v+' 分';}}};
 var trendKey=UI.reviewTrend||'exp';
 var barsData=days.map(function(x){
  return{v:x[trendKey],label:(parseD(x.ds).getMonth()+1)+'月'+parseD(x.ds).getDate()+'日 '+trendMap[trendKey].label+': '+trendMap[trendKey].fmt(x[trendKey]),
   short:(parseD(x.ds).getMonth()+1)+'/'+parseD(x.ds).getDate()};
 });
 var trend='<div class="card"><div class="card-h"><div class="t">'+icon('chart')+'近 14 天趋势</div>'+
  '<div class="seg" id="trendSeg">'+
  '<button data-v="exp" class="'+(trendKey==='exp'?'on':'')+'">支出</button>'+
  '<button data-v="task" class="'+(trendKey==='task'?'on':'')+'">任务</button>'+
  '<button data-v="pomo" class="'+(trendKey==='pomo'?'on':'')+'">专注</button></div></div>'+
  barsSVG(barsData)+'</div>';

 var histHtml=(hist.length?hist.map(function(r){
  return '<div class="history-item" data-act="load-review" data-id="'+r.id+'"><span class="h-type '+r.type+'">'+(r.type==='day'?'日':(r.type==='week'?'周':'月'))+'</span>'+
   '<span class="h-prev">'+esc(r.label)+' · '+esc(r.text.replace(/[#*·\n]/g,' ').slice(0,42))+'…</span>'+
   '<span class="h-time">'+esc(r.createdAt.slice(5,10).replace('-','/'))+'</span>'+
   '<span class="hist-acts"><button class="btn-icon danger" data-act="del-review" data-id="'+r.id+'" title="删除这条">'+icon('trash',14)+'</button></span></div>';
 }).join(''):'<div class="empty" style="padding:20px 4px"><div class="e-t">还没有历史复盘</div></div>');

 $('#v-review').innerHTML=
 '<div class="card"><div class="review-head">'+
  '<div><div class="period-label">'+esc(p.label)+'</div><div style="font-size:12px;color:var(--ink2);margin-top:2px">'+
   '<span class="pill '+(aiOn?'ok':'')+'">'+(aiOn?'AI 已连接':'本地模板模式')+'</span> '+
   '<span class="pill">任务 '+taskTotal+' 项</span> '+
   '<span class="pill">记录 '+d.recCount+' 笔</span> '+
   '<span class="pill">专注 '+d.pomoCnt+' 个</span></div></div>'+
  '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><div class="seg" id="reviewTypeSeg">'+
   '<button data-v="day" class="'+(UI.reviewType==='day'?'on':'')+'">日报</button>'+
   '<button data-v="week" class="'+(UI.reviewType==='week'?'on':'')+'">周报</button>'+
   '<button data-v="month" class="'+(UI.reviewType==='month'?'on':'')+'">月报</button></div>'+
   '<button class="btn btn-primary" data-act="gen-review" '+(UI.genning?'disabled':'')+'>'+(UI.genning?'生成中…':icon('spark',15)+'生成'+typeName+'复盘')+'</button></div>'+
 '</div>'+moodRow+out+'</div>'+
 stats+
 trend+
 '<div class="card"><div class="card-h"><div class="t">'+icon('cal')+'历史复盘</div><span class="d">自动保存最近 60 条</span></div>'+histHtml+'</div>';
}

/* ---------- 设置 ---------- */
var PROVIDERS=[
 {name:'自定义',base:'',model:''},
 {name:'OpenAI',base:'https://api.openai.com/v1',model:'gpt-4o-mini'},
 {name:'DeepSeek',base:'https://api.deepseek.com/v1',model:'deepseek-chat'},
 {name:'Moonshot Kimi',base:'https://api.moonshot.cn/v1',model:'moonshot-v1-8k'},
 {name:'阿里通义',base:'https://dashscope.aliyuncs.com/compatible-mode/v1',model:'qwen-turbo'}
];
/* ---------- 小曦 · 生活小助理 ---------- */
var XI_KEY='rixiang_xi_chat_v1';
var XI_SYSTEM='你是「日省账本」里的生活小助理，名字叫小曦。你温柔、具体、像朋友，不评判、不说教，也不假装知道不知道的事。回答用简体中文，控制在 140 字以内，可以分 2-3 行。你可以根据用户数据聊任务、课程、记账、专注、习惯、目标和考试；如果用户情绪低落，先共情再给一个很小可执行的建议。不要提自己是 AI 模型，也不要编造数据。';
function xiLoad(){
 if(DEMO)return;
 try{var raw=localStorage.getItem(XI_KEY);if(!raw)return;var a=JSON.parse(raw);if(Array.isArray(a))UI.xiMsgs=a.filter(function(m){return m&&m.role&&m.text;}).slice(-30);}catch(e){}
}
function xiSave(){
 if(DEMO)return;
 try{localStorage.setItem(XI_KEY,JSON.stringify(UI.xiMsgs.slice(-30)));}catch(e){}
}
function xiData(){
 var t=TODAY();
 var todays=S.tasks.filter(function(x){return x.date===t;});
 var open=todays.filter(function(x){return !x.done;}).sort(function(a,b){return (a.time||'99:99').localeCompare(b.time||'99:99');});
 var overdue=S.tasks.filter(function(x){return !x.done&&x.date<t;});
 var courses=S.courses.filter(function(c){return c.day===wdNum(t);}).sort(function(a,b){return a.start-b.start;});
 var nextC=nextCourse();
 var exams=S.exams.filter(function(x){return x.date>=t;}).sort(function(a,b){return a.date.localeCompare(b.date);}).slice(0,3);
 var pomos=S.pomos.filter(function(p){return p.date===t;});
 var ym=monthOf(t);
 var mExp=sum(S.records.filter(function(r){return monthOf(r.date)===ym&&r.type==='expense';}),function(r){return r.amount;});
 var dayExp=sum(S.records.filter(function(r){return r.date===t&&r.type==='expense';}),function(r){return r.amount;});
 var wkStart=mondayOf(t);
 var weekExp=sum(S.records.filter(function(r){return r.date>=wkStart&&r.date<=t&&r.type==='expense';}),function(r){return r.amount;});
 var budget=+S.settings.budget||0;
 var byCat={};
 S.records.forEach(function(r){if(monthOf(r.date)===ym&&r.type==='expense')byCat[r.cat]=(byCat[r.cat]||0)+r.amount;});
 var topCat=null;
 Object.keys(byCat).forEach(function(k){if(!topCat||byCat[k]>topCat.amount)topCat={cat:k,name:catOf(k).name,amount:byCat[k]};});
 var habitDone=S.habits.filter(function(h){return S.logs.some(function(l){return l.hid===h.id&&l.date===t;});}).length;
 var goals=S.goals.map(function(g){return{name:g.name,saved:g.saved||0,target:g.target||0,pct:g.target?Math.round((g.saved||0)/g.target*100):0,deadline:g.deadline};});
 return{date:t,total:todays.length,open:open,overdue:overdue,courses:courses,nextC:nextC,exams:exams,
  pomoMin:pomoMins(pomos),pomoCnt:pomos.length,dayExp:dayExp,mExp:mExp,weekExp:weekExp,budget:budget,remain:budget-mExp,topCat:topCat,
  habitDone:habitDone,goals:goals,mood:getMood(t)};
}
function xiTodayLine(){
 var d=xiData();
 if(d.open.length)return '今天还有 '+d.open.length+' 件事，我陪你先做一件。';
 if(d.overdue.length)return '有 '+d.overdue.length+' 件事落在昨天了，要我陪你顺延一下吗？';
 if(d.total)return '今天的清单都完成了，去喝口水、伸个懒腰吧。';
 return '今天还没有安排，要不要先写一件最想做的事？';
}
function xiGreeting(){
 var h=new Date().getHours(),d=xiData();
 var hi=h<5?'这么晚还没睡呀':h<9?'早上好':h<12?'上午好':h<14?'中午好':h<18?'下午好':h<23?'晚上好':'夜深了';
 var line=d.open.length?('今天还有 '+d.open.length+' 件事等你，最近的一件是「'+d.open[0].title+'」。'):(d.total?'今天的任务都完成啦，给自己一点奖励吧。':'今天还没有安排，想先做点什么？');
 return hi+'，'+S.settings.nick+'。'+line+'\n想让我帮你看点什么？';
}
function xiTasks(d){
 if(!d.open.length)return d.total?'今天的待办都完成了，真的很好。要不要趁状态还在，提前看一眼明天？':'今天还没有待办。可以只写一件最小的，比如「喝一杯水」，开始了就不难。';
 var lines=d.open.slice(0,5).map(function(x,i){return (i+1)+'. '+(x.time?x.time+' ':'')+x.title;});
 return '今天还有 '+d.open.length+' 件事：\n'+lines.join('\n')+(d.open.length>5?'\n还有 '+(d.open.length-5)+' 件在列表里。':'')+'\n先挑一件最不想做的，做完会轻松很多。';
}
function xiMoney(d,scope){
 if(scope==='week'){
  var wd=Math.max(1,wdNum(TODAY()));
  var s='这周已经花了 '+money(d.weekExp)+'，平均每天 '+money(d.weekExp/wd)+'。';
  if(d.topCat)s+='\n本月最大头是'+d.topCat.name+' '+money(d.topCat.amount)+'。';
  s+='\n如果这周还想省一点，先把外卖换成食堂试试。';
  return s;
 }
 var t='今天花了 '+money(d.dayExp)+'，本月已花 '+money(d.mExp);
 if(d.budget>0)t+='，预算 '+money(d.budget)+'，'+(d.remain>=0?('还剩 '+money(d.remain)):('超出 '+money(-d.remain)));
 t+='。';
 if(d.topCat)t+='本月最大头是'+d.topCat.name+' '+money(d.topCat.amount)+'。';
 if(d.remain<0)t+='\n要不要试试这几天把外卖换成食堂？不用太苛刻，慢慢来。';
 else t+='\n记账本身，就是在照顾未来的自己。';
 return t;
}
function xiTomorrow(d){
 var t=addDays(TODAY(),1);
 var ts=S.tasks.filter(function(x){return x.date===t&&!x.done;}).sort(function(a,b){return (a.time||'99:99').localeCompare(b.time||'99:99');});
 var cs=S.courses.filter(function(c){return c.day===wdNum(t);}).sort(function(a,b){return a.start-b.start;});
 var lines=[];
 ts.slice(0,5).forEach(function(x){lines.push('· '+(x.time?x.time+' ':'')+x.title);});
 cs.forEach(function(c){lines.push('· '+PERIODS[c.start-1].s+' '+c.name+(c.room?' @'+c.room:''));});
 if(!lines.length)return '明天（'+(parseD(t).getMonth()+1)+' 月 '+parseD(t).getDate()+' 日 '+wdOf(t)+'）暂时没有安排，是空白的一天。\n要不要现在给明天留一件最重要的事？';
 return '明天（'+(parseD(t).getMonth()+1)+' 月 '+parseD(t).getDate()+' 日 '+wdOf(t)+'）有 '+ts.length+' 件待办、'+cs.length+' 节课：\n'+lines.join('\n');
}
function xiCourse(d,t){
 if(!d.courses.length)return '今天没有课，是难得可以自己安排的一天。要不要留一小时给最想推进的事？';
 var lines=d.courses.map(function(c){return PERIODS[c.start-1].s+'-'+PERIODS[c.end-1].e+' '+c.name+(c.room?' @'+c.room:'');});
 var tail=d.nextC?('\n下一节是「'+d.nextC.course.name+'」，'+fmtDelta(d.nextC.startTs-Date.now())+'后开始。'):'';
 return '今天有 '+d.courses.length+' 节课：\n'+lines.join('\n')+tail;
}
function xiExam(d){
 if(!d.exams.length)return '暂时没有未来的考试倒计时。想加的话，在今日总览的「考试倒计时」里点添加就行。';
 return '最近的考试：\n'+d.exams.map(function(x){return '· '+x.name+'（D-'+examDDay(x.date)+'）';}).join('\n')+'\n每天推进一点点，比考前通宵更稳。';
}
function xiFocus(d){
 if(!d.pomoCnt)return '今天还没有番茄记录。要不要现在开始 25 分钟？只做一件小事，做完就算赢。';
 return '今天已经专注 '+d.pomoMin+' 分钟（'+d.pomoCnt+' 个番茄）。\n如果还能再来一个，挑现在最想推进的那件事；如果已经累了，休息也是正事。';
}
function xiHabit(d){
 if(!S.habits.length)return '还没有设置习惯。可以从「每天喝够 4 杯水」或「睡前放下手机 10 分钟」开始，小一点更容易坚持。';
 var done=S.habits.filter(function(h){return S.logs.some(function(l){return l.hid===h.id&&l.date===TODAY();});}).map(function(h){return h.name;});
 return '今天习惯打卡 '+d.habitDone+'/'+S.habits.length+(done.length?'：'+done.join('、'):'')+'。\n连续记录 '+streak()+' 天，慢慢来，断了也可以从今天重新开始。';
}
function xiGoal(d){
 if(!d.goals.length)return '还没有攒钱目标。可以去「记账」页下面新建一个，比如换手机、旅行基金，看到进度会很有动力。';
 return d.goals.slice(0,3).map(function(g){return '· '+g.name+' '+g.pct+'%（'+money(g.saved)+' / '+money(g.target)+'）';}).join('\n')+'\n每月存一点，比一次存很多更容易做到。';
}
function xiReview(d){
 var done=d.total-d.open.length;
 return '今天完成了 '+done+'/'+d.total+' 件待办，专注 '+d.pomoMin+' 分钟，花销 '+money(d.dayExp)+'。\n去「复盘中心」点一下生成，我可以把今天整理成一段有温度的小结。';
}
function xiComfort(d){
 var arr=[
  '听起来今天有点辛苦。先别急着解决所有事，把肩膀放松一下，喝口水，好吗？\n如果只做一件小事，你愿意选哪件？',
  '累的时候不用硬撑，状态也需要被照顾。\n要不要先休息 10 分钟，回来我陪你把待办里最小的那件做掉？',
  '我在呢。你可以什么都不做，先发会儿呆。\n等你想说的时候，我听着。'
 ];
 var pick=arr[Math.floor(Math.random()*arr.length)];
 if(d.open.length)pick+='\n（今天还有 '+d.open.length+' 件待办，但它们可以等。）';
 return pick;
}
function xiHelp(){
 return '我可以陪你做这些：\n· 看今天还剩哪些任务、有没有逾期\n· 算今天和本月的花销、预算还剩多少\n· 查今天有什么课、下一节几点\n· 看专注时长、习惯打卡、攒钱目标和考试倒计时\n· 在你累的时候，陪你聊两句\n直接问我就好，比如「今天还剩什么？」';
}
function xiFallback(){
 return '这个问题我还没学会，抱歉呀。\n我能帮你看任务、账单、课表、专注、习惯、目标和考试倒计时；也可以只是听你说说。要不要换个问法？';
}
function xiAnswer(q){
 var s=String(q||'').toLowerCase().replace(/[\s，。！？、,.!?~～…:：]/g,'');
 if(!s)return null;
 var d=xiData();
 if(/顺延|挪到今天|移到今天/.test(s)){
  if(!d.overdue.length)return '现在没有逾期的任务，今天很清爽。';
  d.overdue.forEach(function(x){x.date=TODAY();x.reminded=false;});
  save();renderAll();
  return '已经把 '+d.overdue.length+' 件逾期任务挪到今天啦。\n别急，一件件来就好。';
 }
 if(/累|疲惫|困|烦|难过|焦虑|压力|emoji|崩溃|失眠|睡不着|想哭|心情不好|不开心|孤单/.test(s))return xiComfort(d);
 if(/晚安|睡了|去睡|睡觉/.test(s))return '晚安，'+S.settings.nick+'。\n今天没做完的，明天再继续，它们不会跑掉。';
 if(/^(你好|您好|hi|hello|嗨|在吗|小曦|早上好|上午好|中午好|下午好|晚上好|早)/.test(s))return xiGreeting();
 if(/你是谁|你叫什么|名字|介绍一下|能做什么|会什么/.test(s))return '我是小曦，住在你右下角的小助理。\n我认识你的任务、课表、账单和专注记录，也能在你累的时候听你说两句。';
 if(/谢谢|感谢|辛苦|爱你/.test(s))return '不用客气呀。\n有需要随时叫我，我一直在右下角。';
 if(/怎么用|怎么使用|如何使用|教程|帮助|功能|教我/.test(s))return xiHelp();
 if(/明天|明日/.test(s))return xiTomorrow(d);
 if(/心情|情绪|状态/.test(s))return d.mood.mood?('今天记录的心情是 '+d.mood.mood+(d.mood.note?'，你还写下：「'+d.mood.note+'」':'' )+'。\n不管怎样，能记录下来就已经很好了。'):'今天还没有记录心情。\n要不要点一下首页的心情表情？写下来会轻松一点。';
 if(/逾期|拖|过期|没做完/.test(s))return d.overdue.length?('有 '+d.overdue.length+' 件任务逾期了：\n'+d.overdue.slice(0,4).map(function(x){return '· '+x.title;}).join('\n')+'\n要我帮你顺延到今天吗？说「顺延」就行。'):'没有逾期任务，节奏很稳。';
 if(/任务|待办|没做|还要做|剩|今天做什么|安排/.test(s))return xiTasks(d);
 if(/花|支出|钱|预算|账单|省钱|超支/.test(s))return xiMoney(d,/周/.test(s)?'week':'today');
 if(/课|上课|教室|几点上课|课表/.test(s))return xiCourse(d);
 if(/考试|四级|六级|期末|考研|倒计时/.test(s))return xiExam(d);
 if(/专注|番茄|效率|学习|拖延|集中/.test(s))return xiFocus(d);
 if(/习惯|打卡|坚持|连续/.test(s))return xiHabit(d);
 if(/复盘|总结|回顾/.test(s))return xiReview(d);
 if(/目标|攒钱|存钱|存了/.test(s))return xiGoal(d);
 if(/怎么|如何|使用|功能|帮助|教我/.test(s))return xiHelp();
 if(/吃|饭|外卖|奶茶|饿/.test(s))return '我不太知道你食堂今天有什么呢。'+(d.remain<0?'这个月预算有点紧，今天试试食堂或自己做？':'记得别只吃碳水，加个蛋或一份青菜。')+'\n想记下来的话，我陪你去「记账」页。';
 if(/天气|下雨|冷|热/.test(s))return '我看不到天气呀。\n不过窗外和体感更诚实，出门前看一眼，别冻着也别晒着。';
 return null;
}
function xiContextText(){
 var d=xiData();
 return ['日期：'+d.date+' '+wdOf(d.date),
  '今日待办：'+(d.open.length?d.open.slice(0,6).map(function(x){return (x.time||'')+x.title;}).join('；'):'无'),
  '逾期：'+d.overdue.length+' 项',
  '今日课程：'+(d.courses.map(function(c){return c.name+' '+PERIODS[c.start-1].s;}).join('；')||'无'),
  '今日支出：'+money(d.dayExp)+'；本月支出：'+money(d.mExp)+'；月预算：'+money(d.budget)+'；结余：'+money(d.remain),
  '今日专注：'+d.pomoMin+' 分钟 / '+d.pomoCnt+' 个番茄',
  '今日习惯：'+d.habitDone+'/'+S.habits.length,
  '最近考试：'+(d.exams.map(function(e){return e.name+' D-'+examDDay(e.date);}).join('；')||'无'),
  '攒钱目标：'+(d.goals.map(function(g){return g.name+' '+g.saved+'/'+g.target;}).join('；')||'无'),
  '今日心情：'+(d.mood.mood||'未记录')
 ].join('\n');
}
function xiBubble(m){
 var wrap=document.createElement('div');wrap.className='xi-msg '+(m.role==='me'?'me':'bot');
 if(m.role!=='me'){var a=document.createElement('div');a.className='mini-ava';a.textContent='🌤';wrap.appendChild(a);}
 var b=document.createElement('div');b.className='bubble';b.textContent=m.text;wrap.appendChild(b);
 return wrap;
}
function xiRenderMessages(){
 var box=$('#xiBody');if(!box)return;
 box.innerHTML='';
 UI.xiMsgs.forEach(function(m){box.appendChild(xiBubble(m));});
 if(UI.xiBusy){var t=document.createElement('div');t.className='xi-typing';t.innerHTML='<i></i><i></i><i></i>';box.appendChild(t);}
 box.scrollTop=box.scrollHeight;
}
function xiPush(role,text){
 UI.xiMsgs.push({role:role,text:String(text),at:Date.now()});
 if(UI.xiMsgs.length>30)UI.xiMsgs=UI.xiMsgs.slice(-30);
 xiSave();xiRenderMessages();
}
function xiBoot(){
 xiPush('bot',xiGreeting());
}
function xiToggle(force){
 if(S.settings.xiOn===false&&force!==false){toast('小曦被关掉啦，可以在「设置 → 外观」里重新打开');return;}
 UI.xiOpen=force==null?!UI.xiOpen:!!force;
 var p=$('#xiPanel'),fab=$('#xiFab');
 if(!p)return;
 p.hidden=!UI.xiOpen;
 if(fab)fab.classList.toggle('on',UI.xiOpen);
 if(UI.xiOpen){
  if(!UI.xiMsgs.length)xiBoot();
  xiRenderMessages();
  setTimeout(function(){var i=$('#xiInput');if(i)i.focus();},80);
 }
}
function xiWithTimeout(p,ms){
 return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(new Error('超时'));},ms);})]);
}
function xiRespond(text){
 UI.xiBusy=true;xiRenderMessages();
 var local=xiAnswer(text);
 if(local){
  setTimeout(function(){UI.xiBusy=false;xiPush('bot',local);},320+Math.random()*260);
  return;
 }
 var useAI=S.settings.apiKey&&S.settings.apiBase;
 if(!useAI){
  UI.xiBusy=false;xiPush('bot',xiFallback());return;
 }
 xiWithTimeout(callAI([
  {role:'system',content:XI_SYSTEM},
  {role:'user',content:'用户说：'+text+'\n\n我的数据：\n'+xiContextText()}
 ]),15000).then(function(reply){
  UI.xiBusy=false;xiPush('bot',reply);
 }).catch(function(e){
  UI.xiBusy=false;
  xiPush('bot','我这会儿有点接不上线（'+String(e.message||e).slice(0,16)+'），先陪你聊点别的吧。\n'+xiFallback());
 });
}
function xiSend(text){
 text=String(text==null?'':text).trim();
 if(!text)return;
 if(!UI.xiOpen)xiToggle(true);
 if(S.settings.xiOn===false)return;
 xiPush('me',text);
 xiRespond(text);
 var inp=$('#xiInput');if(inp){inp.value='';inp.focus();}
}
function renderXiChrome(){
 var root=$('#xiRoot');if(!root)return;
 var on=S.settings.xiOn!==false;
 root.hidden=!on;
 if(!on)UI.xiOpen=false;
 var p=$('#xiPanel');if(p)p.hidden=!UI.xiOpen;
 var fab=$('#xiFab');if(fab)fab.classList.toggle('on',UI.xiOpen);
}

function renderSettings(){
 var st=S.settings;
 var ns=notifyState();
 var nsTxt=ns==='granted'?'✅ 已开启，到点会弹系统通知':(ns==='denied'?'🚫 已被拒绝，请在浏览器地址栏权限设置里恢复':'⚪ 未开启，点击右侧按钮授权');
 $('#v-settings').innerHTML=
 '<div class="set-grid">'+
 '<div class="card" style="grid-column:1/-1"><div class="card-h"><div class="t">'+icon('palette')+'外观与壁纸</div>'+
  '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="d">当前：'+themeById(st.theme).name+' · '+wallById(st.wallpaper).name+'</span>'+
  '<button class="btn btn-sm" data-act="skin">'+icon('palette',14)+'打开换肤面板</button></div></div>'+
  appearanceHTML()+
  '<div class="switch-row" style="margin-top:14px;border-top:1px dashed var(--line);padding-top:10px"><div><div class="sr-t">右下角显示小曦</div><div class="sr-d">随时问她今天的事，累的时候也可以聊两句</div></div><label class="switch"><input type="checkbox" id="setXi" '+(st.xiOn!==false?'checked':'')+'><i></i></label></div>'+
 '</div>'+
 '<div class="card"><div class="card-h"><div class="t">'+icon('gear')+'基础设置</div></div>'+
  '<div class="field"><label>昵称（首页问候用）</label><input id="setNick" value="'+esc(st.nick)+'" placeholder="同学"></div>'+
  '<div class="field"><label>月度预算（¥）</label><input id="setBudget" type="number" min="0" step="50" value="'+(st.budget||0)+'" placeholder="例如 1500"></div>'+
  '<div class="switch-row"><div><div class="sr-t">提醒提示音</div><div class="sr-d">任务/番茄/上课提醒时「叮」一声</div></div><label class="switch"><input type="checkbox" id="setSound" '+(st.sound?'checked':'')+'><i></i></label></div>'+
 '</div>'+
 '<div class="card"><div class="card-h"><div class="t">'+icon('flame')+'番茄钟</div><span class="d">按自己的节奏来</span></div>'+
  '<div class="grid3" style="gap:8px">'+
   '<div class="field" style="margin:0"><label>专注（分）</label><input id="setFocus" type="number" min="1" max="120" value="'+(st.focusMin||25)+'"></div>'+
   '<div class="field" style="margin:0"><label>短休息（分）</label><input id="setShort" type="number" min="1" max="60" value="'+(st.shortMin||5)+'"></div>'+
   '<div class="field" style="margin:0"><label>长休息（分）</label><input id="setLong" type="number" min="1" max="90" value="'+(st.longMin||15)+'"></div>'+
  '</div>'+
  '<div class="field" style="margin-top:12px;margin-bottom:0"><label>每几个番茄后进入长休息</label><input id="setLongEvery" type="number" min="1" max="12" value="'+(st.longEvery||4)+'"></div>'+
  '<div class="switch-row" style="margin-top:8px"><div><div class="sr-t">自动接续</div><div class="sr-d">专注结束自动开始休息</div></div><label class="switch"><input type="checkbox" id="setAutoNext" '+(st.autoNext?'checked':'')+'><i></i></label></div>'+
 '</div>'+
 '<div class="card"><div class="card-h"><div class="t">'+icon('bell')+'提醒方式</div></div>'+
  '<div class="hint" style="margin-bottom:12px">提醒采用 <b>页面弹窗 + 系统通知 + 提示音</b>。系统通知需要授权；未授权时自动降级为页面内提醒。提醒依赖页面保持打开（浏览器安全策略限制，关闭页面无法推送）。</div>'+
  '<div class="switch-row"><div><div class="sr-t">浏览器系统通知</div><div class="sr-d">'+nsTxt+'</div></div><button class="btn btn-sm" data-act="req-notify">'+(ns==='granted'?'已授权':'开启通知')+'</button></div>'+
  '<div class="switch-row"><div><div class="sr-t">上课提醒</div><div class="sr-d">开课前 10 分钟提醒</div></div><label class="switch"><input type="checkbox" id="setCourseRemind" '+(st.courseRemind!==false?'checked':'')+'><i></i></label></div>'+
  '<div class="switch-row"><div><div class="sr-t">睡前复盘提醒</div><div class="sr-d">到点提醒你生成今日复盘</div></div><label class="switch"><input type="checkbox" id="setDailyRemind" '+(st.dailyRemind!==false?'checked':'')+'><i></i></label></div>'+
  '<div class="field" style="margin-top:10px;margin-bottom:0"><label>复盘提醒时间</label><input type="time" id="setDailyTime" value="'+(st.dailyTime||'21:30')+'"></div>'+
  '<div class="switch-row" style="margin-top:8px"><div><div class="sr-t">测试一条提醒</div><div class="sr-d">看看弹窗和声音效果</div></div><button class="btn btn-sm" data-act="test-remind">发送</button></div>'+
 '</div>'+
 '<div class="card"><div class="card-h"><div class="t">'+icon('spark')+'AI 复盘设置</div><span class="pill '+(st.apiKey?'ok':'')+'">'+(st.apiKey?'已配置':'未配置')+'</span></div>'+
  '<div class="hint" style="margin-bottom:12px">接入任意 <b>OpenAI 兼容接口</b>即可让复盘由大模型生成。Key 只保存在你自己的浏览器 localStorage，不经过任何服务器。未配置时自动使用内置模板生成。</div>'+
  '<div class="field"><label>服务商预设</label><select id="setProvider">'+PROVIDERS.map(function(p,i){return '<option value="'+i+'" '+(st.apiBase===p.base&&p.base?'selected':'')+'>'+p.name+'</option>';}).join('')+'</select></div>'+
  '<div class="field"><label>接口地址（Base URL）</label><input id="setApiBase" value="'+esc(st.apiBase)+'" placeholder="https://api.openai.com/v1"></div>'+
  '<div class="field"><label>API Key</label><input id="setApiKey" type="password" value="'+esc(st.apiKey)+'" placeholder="sk-..."></div>'+
  '<div class="field"><label>模型名</label><input id="setModel" value="'+esc(st.model)+'" placeholder="gpt-4o-mini / deepseek-chat"></div>'+
  '<div style="display:flex;gap:8px;align-items:center"><button class="btn btn-sm" data-act="test-ai">测试连接</button><span class="status-line" id="aiStatus"></span></div>'+
 '</div>'+
 '<div class="card"><div class="card-h"><div class="t">'+icon('down')+'数据与关于</div></div>'+
  '<div class="switch-row"><div><div class="sr-t">导出备份（JSON）</div><div class="sr-d">全部数据，换设备可完整恢复</div></div><button class="btn btn-sm" data-act="export">'+icon('down',14)+'导出</button></div>'+
  '<div class="switch-row"><div><div class="sr-t">导出账单（CSV）</div><div class="sr-d">用 Excel / WPS 打开做分析</div></div><button class="btn btn-sm" data-act="export-csv">'+icon('down',14)+'导出</button></div>'+
  '<div class="switch-row"><div><div class="sr-t">导入备份</div><div class="sr-d">从 JSON 文件恢复（覆盖当前数据）</div></div><button class="btn btn-sm" data-act="import">'+icon('up',14)+'导入</button></div>'+
  '<div class="switch-row"><div><div class="sr-t">载入示例数据</div><div class="sr-d">任务 / 习惯 / 账单 / 课表 / 目标</div></div><button class="btn btn-sm" data-act="sample">载入</button></div>'+
  '<div class="switch-row"><div><div class="sr-t">清空所有数据</div><div class="sr-d">不可恢复，建议先导出备份</div></div><button class="btn btn-sm" data-act="clear" style="color:var(--red);border-color:rgba(208,80,63,.4)">清空</button></div>'+
  '<div class="divider"></div>'+
  '<div class="kv"><span>版本</span><b>'+APP.full+' v'+APP.ver+'</b></div>'+
  '<div class="kv"><span>数据存储</span><b>浏览器本地 localStorage</b></div>'+
  '<div class="kv"><span>任务 / 记录 / 复盘</span><b>'+S.tasks.length+' / '+S.records.length+' / '+S.reviews.length+'</b></div>'+
  '<div class="kv"><span>课程 / 番茄 / 目标</span><b>'+S.courses.length+' / '+S.pomos.length+' / '+S.goals.length+'</b></div>'+
  '<div class="kv"><span>数据体积</span><b>约 '+Math.max(1,Math.round(JSON.stringify(S).length/1024))+' KB / 5 MB</b></div>'+
  '<div class="hint" style="margin-top:10px">'+esc(APP.full)+' · '+esc(APP.slogan)+' 纯前端实现，无后端、无账号，数据只属于你。</div>'+
 '</div></div>';
}
function applyTheme(){
 var th=themeById(S.settings.theme);
 var wall=wallById(S.settings.wallpaper);
 S.settings.theme=th.id;S.settings.wallpaper=wall.id;S.settings.dark=th.mode==='dark';
 var root=document.documentElement;
 root.setAttribute('data-theme',th.id);
 root.setAttribute('data-mode',th.mode);
 root.classList.toggle('has-wall',wall.id!=='none');
 if(wall.id==='none')root.style.removeProperty('--wall');
 else root.style.setProperty('--wall',wall.css);
 root.style.setProperty('--scrim',th.mode==='dark'?'.56':'.42');
 var m=$('meta[name=theme-color]');if(m)m.setAttribute('content',th.meta||'#E8A33D');
}
function appearanceHTML(){
 var curTheme=S.settings.theme,curWall=S.settings.wallpaper;
 return '<div class="ap-title">皮肤 · '+THEMES.length+' 种</div>'+
  '<div class="skin-grid">'+THEMES.map(function(t){
   return '<button type="button" class="skin-card '+(curTheme===t.id?'on':'')+'" data-skin="'+t.id+'">'+
    '<span class="skin-swatch" style="background:'+t.preview+'"></span>'+
    '<span class="skin-name">'+t.name+'</span><span class="skin-mode">'+(t.mode==='dark'?'深色':'浅色')+' · '+t.hint+'</span></button>';
  }).join('')+'</div>'+
  '<div class="ap-title" style="margin-top:16px">壁纸 · 离线可用</div>'+
  '<div class="wall-grid">'+WALLS.map(function(w){
   var thumb=w.id==='none'?'<span class="wall-thumb wall-none">无</span>':'<span class="wall-thumb" style="background-image:'+w.css+'"></span>';
   return '<button type="button" class="wall-card '+(curWall===w.id?'on':'')+'" data-wall="'+w.id+'" title="'+w.name+'">'+thumb+'<span class="wall-name">'+w.name+'</span></button>';
  }).join('')+'</div>'+
  '<div class="ap-hint">换肤会立刻生效；深色壁纸会自动搭配深色皮肤，保证字看得清。所有皮肤与壁纸都是代码绘制，不联网、不占空间。</div>';
}
function openAppearance(){
 var mask=document.createElement('div');mask.className='mask';
 var m=document.createElement('div');m.className='modal appearance';
 m.innerHTML='<h3>换个心情</h3><p style="margin-bottom:14px">挑一个今天顺眼的皮肤和壁纸，只保存在你自己的浏览器里。</p>'+
  '<div id="appearanceBody">'+appearanceHTML()+'</div>'+
  '<div class="m-btns" style="margin-top:16px"><button type="button" class="btn btn-primary" data-close="1">就这个</button></div>';
 mask.appendChild(m);$('#modalRoot').appendChild(mask);
 mask.addEventListener('click',function(e){
  if(e.target===mask||e.target.closest('[data-close]')){mask.remove();return;}
 });
}
function paintAppearance(){
 var body=$('#appearanceBody');
 if(body)body.innerHTML=appearanceHTML();
}

/* ================= 示例数据 ================= */
function loadSample(){
 var t=TODAY();
 var mk=function(title,date,time,cat,done,remind,prio,repeat){
  return{id:uid(),title:title,date:date,time:time||'',cat:cat,done:!!done,remind:remind!==false&&!!time,reminded:false,
   prio:prio||'mid',repeat:repeat||'none',note:'',createdAt:new Date().toISOString()};
 };
 S.tasks=[
  mk('背单词 50 个',t,'08:00','study',true,null,'high','daily'),
  mk('高数作业 P42-43',t,'14:00','study',true),
  mk('跑步 3 公里',t,'18:30','health',false),
  mk('读《人类简史》30 页',t,'21:30','life',false,false,'low'),
  mk('洗衣服 + 收拾桌面',addDays(t,-1),'','life',true,false),
  mk('四六级报名确认',addDays(t,-2),'','study',false,false,'high'),
  mk('小组作业分工会议',addDays(t,1),'19:00','social',false),
  mk('给妈妈打电话',addDays(t,2),'20:00','social',false),
  mk('整理本学期复习提纲',addDays(t,3),'','study',false,false,'high','weekly')
 ];
 S.tasks[1].note='第 3 章课后题也一起做';
 S.habits=[{id:uid(),name:'背单词',createdAt:new Date().toISOString()},{id:uid(),name:'早睡（23:30 前）',createdAt:new Date().toISOString()},{id:uid(),name:'运动 30 分钟',createdAt:new Date().toISOString()},{id:uid(),name:'不喝奶茶',createdAt:new Date().toISOString()}];
 var hids=S.habits.map(function(h){return h.id;});
 S.logs=[];
 for(var i=0;i<40;i++){
  var d=addDays(t,-i);
  var pat=[[1,(i*7)%10!==3],[1,(i*3)%10<7],[1,(i*5)%10<5],[1,(i*11)%10<6]];
  pat.forEach(function(p,idx){if(p[1]&&i<39)S.logs.push({hid:hids[idx],date:d});});
 }
 S.records=[];
 var expTpl=[
  ['food','食堂午饭',[11,18]],['food','食堂早饭',[4,8]],['food','外卖/聚餐',[18,45]],
  ['transport','校园通勤',[2,6]],['transport','回家高铁',[60,120]],
  ['study','买教材/文具',[15,80]],['study','网课/题库',[20,120]],
  ['fun','游戏/会员',[10,40]],['fun','电影/演出',[25,90]],
  ['life','日用品',[10,45]],['health','药品/就诊',[8,60]],
  ['dress','衣物鞋帽',[50,220]],['social','人情往来',[30,150]],
  ['other_exp','杂项',[5,30]]
 ];
 function rnd(seed){var x=Math.sin(seed)*10000;return x-Math.floor(x);}
 for(var j=0;j<26;j++){
  var dd=addDays(t,-Math.floor(rnd(j+1)*22));
  var tp=expTpl[Math.floor(rnd(j+50)*expTpl.length)];
  var amt=Math.round((tp[2][0]+rnd(j+99)*(tp[2][1]-tp[2][0]))*100)/100;
  S.records.push({id:uid(),type:'expense',amount:amt,cat:tp[0],note:tp[1],date:dd,createdAt:new Date().toISOString()});
 }
 var mStart=monthOf(t)+'-01';
 if(mStart<=t)S.records.push({id:uid(),type:'income',amount:1500,cat:'allowance',note:'本月生活费',date:mStart,createdAt:new Date().toISOString()});
 S.records.push({id:uid(),type:'income',amount:300,cat:'parttime',note:'周末家教',date:addDays(t,-5),createdAt:new Date().toISOString()});
 S.courses=[
  {id:uid(),name:'高等数学 A',teacher:'李老师',room:'教三 402',day:1,start:1,end:2,color:'#4A7DD4'},
  {id:uid(),name:'大学英语',teacher:'Amy',room:'外语楼 201',day:1,start:3,end:4,color:'#3E9B6E'},
  {id:uid(),name:'数据结构',teacher:'王老师',room:'计算机楼 305',day:2,start:1,end:2,color:'#9A6DD7'},
  {id:uid(),name:'线性代数',teacher:'张老师',room:'教二 118',day:2,start:5,end:6,color:'#E8703A'},
  {id:uid(),name:'体育（篮球）',teacher:'刘老师',room:'东操场',day:3,start:3,end:4,color:'#2F7D6A'},
  {id:uid(),name:'操作系统',teacher:'赵老师',room:'计算机楼 401',day:4,start:1,end:2,color:'#E0567F'},
  {id:uid(),name:'形势与政策',teacher:'—',room:'大礼堂',day:4,start:9,end:9,color:'#C97B2F'},
  {id:uid(),name:'算法设计',teacher:'孙老师',room:'计算机楼 305',day:5,start:3,end:4,color:'#D0503F'}
 ];
 S.exams=[
  {id:uid(),name:'英语六级',date:addDays(t,26),note:'目标 500+，每天一套听力'},
  {id:uid(),name:'高数期末',date:addDays(t,52),note:'第 1-7 章，重点积分'},
  {id:uid(),name:'数据结构期末',date:addDays(t,55),note:'手写排序 + 树'}
 ];
 S.pomos=[];
 for(var k=0;k<9;k++){
  var pd=addDays(t,-Math.floor(k/3));
  S.pomos.push({id:uid(),date:pd,mins:k%3===2?45:25,mode:'focus',taskId:'',taskTitle:['自由专注','高数作业','背单词'][k%3],endedAt:pd+'T'+pad(9+(k%8))+':30:00'});
 }
 S.goals=[
  {id:uid(),name:'换新手机',target:3000,saved:1150,deadline:addDays(t,120),note:'旧手机电池不太行了'},
  {id:uid(),name:'毕业旅行基金',target:1500,saved:420,deadline:addDays(t,200),note:'和室友约好去云南'}
 ];
 S.goalLogs=[];
 S.moods=[{date:t,mood:'🙂',note:'今天效率还行，晚上把高数作业写完了。'},{date:addDays(t,-1),mood:'😪',note:'有点累，早点睡。'}];
 S.reviews=[];
 S.meta={fired:{}};
 S.settings.budget=1500;
 save();
}

/* ================= 交互 ================= */
function go(view){
 if(!view)view='today';
 UI.view=view;
 $$('.view').forEach(function(v){v.classList.toggle('active',v.id==='v-'+view);});
 try{if(location.hash!=='#'+view)history.replaceState(null,'','#'+view);}catch(e){}
 renderAll();
 try{window.scrollTo({top:0,behavior:'smooth'});}catch(e){}
}
function renderView(v){
 $$('.view').forEach(function(x){if(x.id!=='v-'+v&&x.innerHTML)x.innerHTML='';});
 if(v==='today')renderToday();
 else if(v==='tasks')renderTasks();
 else if(v==='courses')renderCourses();
 else if(v==='pomodoro')renderPomodoro();
 else if(v==='money')renderMoney();
 else if(v==='review')renderReview();
 else if(v==='settings')renderSettings();
}
function renderAll(){
 var act=document.activeElement,aid=act&&act.id,ss=null,se=null;
 if(aid&&act.setSelectionRange){try{ss=act.selectionStart;se=act.selectionEnd;}catch(e){}}
 applyTheme();renderNav();renderTop();renderSide();renderView(UI.view);renderXiChrome();
 if(aid){
  var el=document.getElementById(aid);
  if(el&&el.focus){
   try{el.focus({preventScroll:true});if(ss!=null&&el.setSelectionRange)el.setSelectionRange(ss,se);}catch(e){}
  }
 }
}

document.addEventListener('click',function(e){
 var nav=e.target.closest('[data-nav]');
 if(nav){go(nav.dataset.nav);return;}
 var act=e.target.closest('[data-act]');
 if(!act)return;
 var a=act.dataset.act,id=act.dataset.id,v=act.dataset.v;

 if(a==='theme'||a==='skin'){openAppearance();return;}
 if(a==='exit-demo'){location.href=location.pathname+(location.hash||'');return;}
 if(a==='xi-open'){xiToggle(true);return;}
 if(a==='xi-close'){xiToggle(false);return;}
 if(a==='xi-send'){xiSend(($('#xiInput')||{}).value||'');var xi=$('#xiInput');if(xi)xi.value='';return;}
 if(a==='xi-chip'){xiSend(v||'');return;}
 if(a==='focus-quick'){
  var qi=$('#qTitle');
  if(qi){if(qi.scrollIntoView)qi.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){qi.focus();},160);}
  else{go('today');setTimeout(function(){var q2=$('#qTitle');if(q2)q2.focus();},200);}
  return;
 }
 if(a==='go-money'){go('money');setTimeout(function(){var el=$('#mAmount');if(el)el.focus();},120);return;}
 if(a==='go-tasks'){UI.taskTab='tasks';go('tasks');return;}
 if(a==='go-settings'){go('settings');return;}
 if(a==='toggle'){toggleTask(id);return;}
 if(a==='edit-task'){editTask(id);return;}
 if(a==='remind'){
  var tk2=S.tasks.filter(function(x){return x.id===id;})[0];
  if(tk2){
   tk2.remind=!tk2.remind;tk2.reminded=false;
   if(tk2.remind&&!tk2.time)toast('这个任务没有设置时间，提醒将默认在当天 09:00 触发');
   if(tk2.remind&&notifyState()==='default')toast('提示：在「设置」里开启系统通知，提醒会更明显');
   save();renderAll();
  }
  return;
 }
 if(a==='del-task'){delTask(id);return;}
 if(a==='hcheck'){
  var t=TODAY(),idx=-1;
  S.logs.forEach(function(l,i){if(l.hid===id&&l.date===t)idx=i;});
  if(idx>=0)S.logs.splice(idx,1);
  else S.logs.push({hid:id,date:t});
  save();renderAll();return;
 }
 if(a==='del-habit'){
  var h=S.habits.filter(function(x){return x.id===id;})[0];
  confirmModal('删除习惯','确定删除「'+(h?h.name:'')+'」？历史打卡记录也会一起删除。','删除',true).then(function(ok){
   if(!ok)return;
   S.habits=S.habits.filter(function(x){return x.id!==id;});
   S.logs=S.logs.filter(function(l){return l.hid!==id;});
   save();renderAll();
  });
  return;
 }
 if(a==='tf'){UI.taskFilter=v;renderTasks();return;}
 if(a==='quick-amt'){var el=$('#mAmount');if(el){el.value=v;UI.moneyDraft.amount=v;el.focus();}return;}
 if(a==='mcat'){
  UI.moneyCat=v;UI.moneyDraft.amount=($('#mAmount')||{}).value||UI.moneyDraft.amount;
  UI.moneyDraft.note=($('#mNote')||{}).value||UI.moneyDraft.note;
  renderMoney();
  setTimeout(function(){var el=$('#mAmount');if(el){el.focus();try{el.setSelectionRange(el.value.length,el.value.length);}catch(e){}}},20);
  return;
 }
 if(a==='mf'){UI.moneyFilter=v;renderMoney();return;}
 if(a==='del-rec'){delRecord(id);return;}
 if(a==='gen-review'){generateReview();return;}
 if(a==='copy-review'){
  var txt=UI.reviewText||'';
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(txt).then(function(){toast('已复制到剪贴板');},function(){fallbackCopy(txt);});
  }else fallbackCopy(txt);
  return;
 }
 if(a==='load-review'){
  var r=S.reviews.filter(function(x){return x.id===id;})[0];
  if(r){UI.reviewText=r.text;UI.reviewSrc=r.src;renderReview();}
  return;
 }
 if(a==='req-notify'){requestNotify();return;}
 if(a==='test-remind'){
  fireReminder({id:'test',title:'测试提醒：这就是任务到点时的效果',time:''});
  return;
 }
 if(a==='test-ai'){testAI();return;}
 if(a==='export'){exportData();return;}
 if(a==='import'){importData();return;}
 if(a==='sample'){
  confirmModal('载入示例数据','会生成一批任务、习惯和账单（覆盖当前数据），用来快速体验功能。确定载入？','载入').then(function(ok){
   if(!ok)return;loadSample();renderAll();toast('✅ 示例数据已载入');
  });
  return;
 }
 if(a==='clear'){
  confirmModal('清空所有数据','将删除全部任务、习惯、记账记录、课表、番茄、目标和复盘历史，且不可恢复。建议先「导出备份」。确定清空？','全部清空',true).then(function(ok){
   if(!ok)return;
   S=defaults();save();
   UI.reviewText='';UI.reviewSrc='';UI.moneyDraft={amount:'',note:'',date:TODAY()};
   UI.taskQ='';UI.pomoTaskId='';UI.pomoSession=0;
   pomoPause();UI.pomoLeft=pomoMinsOf(UI.pomoMode)*60;
   renderAll();toast('已清空，从今天重新开始');
  });
  return;
 }
});
function fallbackCopy(txt){
 var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
 document.body.appendChild(ta);ta.select();
 try{document.execCommand('copy');toast('已复制到剪贴板');}catch(e){toast('复制失败，请手动选择文本');}
 ta.remove();
}
function findTask(id){return S.tasks.filter(function(x){return x.id===id;})[0];}
function nextRepeat(date,rep){
 if(rep==='daily')return addDays(date,1);
 if(rep==='weekday'){var d=addDays(date,1);while([0,6].indexOf(parseD(d).getDay())>=0)d=addDays(d,1);return d;}
 if(rep==='weekly')return addDays(date,7);
 if(rep==='monthly'){
  var p=parseD(date),y=p.getFullYear(),m=p.getMonth()+1,day=p.getDate();
  m++;if(m>12){m=1;y++;}
  return y+'-'+pad(m)+'-'+pad(Math.min(day,daysInMonth(y+'-'+pad(m))));
 }
 return addDays(date,1);
}
function toggleTask(id){
 var tk=findTask(id);if(!tk)return;
 tk.done=!tk.done;
 if(tk.done){
  tk.doneAt=new Date().toISOString();
  if(tk.repeat&&tk.repeat!=='none'){
   var nd=nextRepeat(tk.date,tk.repeat);
   var dup=S.tasks.some(function(x){return !x.done&&x.title===tk.title&&x.date===nd;});
   if(!dup){
    var nk=Object.assign({},tk,{id:uid(),date:nd,done:false,doneAt:'',reminded:false,createdAt:new Date().toISOString()});
    S.tasks.push(nk);
    toast('🔁 「'+esc(tk.title)+'」已完成，下次排到 '+dateLabel(nd),{dur:4200});
   }
  }
 }else{tk.doneAt='';tk.reminded=false;}
 save();renderAll();
}
function editTask(id){
 var tk=findTask(id);if(!tk)return;
 formModal('编辑任务',[
  {k:'title',label:'任务内容',value:tk.title,required:true},
  {k:'date',label:'日期',type:'date',value:tk.date,required:true},
  {k:'time',label:'时间（选填，留空不提醒）',type:'time',value:tk.time||''},
  {k:'cat',label:'分类',type:'select',value:tk.cat,options:TCATS.map(function(c){return[c.id,c.name];})},
  {k:'prio',label:'优先级',type:'select',value:tk.prio||'mid',options:PRIOS.map(function(p){return[p.id,p.name];})},
  {k:'repeat',label:'重复',type:'select',value:tk.repeat||'none',options:REPEATS.map(function(r){return[r.id,r.name];})},
  {k:'note',label:'备注（可选）',value:tk.note||'',type:'textarea',placeholder:'补充说明 / 参考资料'}
 ],{okText:'保存'}).then(function(v){
  if(!v)return;
  tk.title=v.title;tk.date=v.date;tk.time=v.time;tk.cat=v.cat;tk.prio=v.prio;tk.repeat=v.repeat;tk.note=v.note;
  tk.remind=!!v.time;tk.reminded=false;
  save();renderAll();toast('✅ 任务已更新');
 });
}
function delTask(id){
 var tk=findTask(id);if(!tk)return;
 confirmModal('删除任务','确定删除「'+tk.title+'」？','删除',true).then(function(ok){
  if(!ok)return;
  var idx=S.tasks.indexOf(tk);
  S.tasks.splice(idx,1);save();renderAll();
  toast('已删除「'+esc(tk.title)+'」',{actions:[{label:'撤销',fn:function(){
   S.tasks.splice(Math.min(idx,S.tasks.length),0,tk);save();renderAll();toast('已恢复');
  }}]});
 });
}
function findRecord(id){return S.records.filter(function(x){return x.id===id;})[0];}
function delRecord(id){
 var r=findRecord(id);if(!r)return;
 var idx=S.records.indexOf(r);
 S.records.splice(idx,1);save();renderAll();
 toast('已删除一笔 '+moneyFull(r.amount),{actions:[{label:'撤销',fn:function(){
  S.records.splice(Math.min(idx,S.records.length),0,r);save();renderAll();toast('已恢复');
 }}]});
}
function editRecord(id){
 var r=findRecord(id);if(!r)return;
 formModal('编辑记录',[
  {k:'type',label:'类型',type:'select',value:r.type,options:[['expense','支出'],['income','收入']]},
  {k:'amount',label:'金额（¥）',type:'number',min:0.01,step:0.01,required:true,value:r.amount,inputmode:'decimal'},
  {k:'cat',label:'分类',type:'select',value:r.cat,options:EXP.concat(INC).map(function(c){return[c.id,c.icon+' '+c.name];})},
  {k:'date',label:'日期',type:'date',value:r.date},
  {k:'note',label:'备注（可选）',value:r.note||'',type:'textarea'}
 ],{okText:'保存'}).then(function(v){
  if(!v)return;
  r.type=v.type;r.amount=Math.round((+v.amount||0)*100)/100;r.cat=v.cat;r.date=v.date;r.note=v.note;
  save();renderAll();toast('✅ 记录已更新');
 });
}
function saveRecord(){
 var amt=parseFloat(($('#mAmount')||{}).value);
 if(!amt||amt<=0){toast('请输入金额');var el=$('#mAmount');if(el)el.focus();return;}
 var cats=UI.moneyType==='expense'?EXP:INC;
 var cat=UI.moneyCat;
 if(!cats.some(function(c){return c.id===cat;}))cat=cats[0].id;
 var date=($('#mDate')||{}).value||TODAY();
 var note=(($('#mNote')||{}).value||'').trim();
 S.records.push({id:uid(),type:UI.moneyType,amount:Math.round(amt*100)/100,cat:cat,note:note,date:date,createdAt:new Date().toISOString()});
 UI.moneyDraft={amount:'',note:'',date:date};
 save();renderAll();
 var el=$('#mAmount');
 if(el){el.focus();try{el.setSelectionRange(0,0);}catch(e){}}
 toast((UI.moneyType==='expense'?'💸 已记支出 ':'💰 已记收入 ')+moneyFull(amt),{actions:[{label:'改了',fn:function(){editRecord(S.records[S.records.length-1].id);}}]});
}
function downloadFile(name,mime,content){
 try{
  var blob=new Blob([content],{type:mime});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},1200);
 }catch(e){toast('❌ 下载失败：'+esc(e.message));}
}
function csvCell(v){
 v=String(v==null?'':v);
 return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;
}
function exportCSV(){
 var rows=[['日期','类型','分类','金额','备注']];
 S.records.slice().sort(function(a,b){return a.date.localeCompare(b.date)||String(a.createdAt||'').localeCompare(String(b.createdAt||''));}).forEach(function(r){
  rows.push([r.date,r.type==='expense'?'支出':'收入',catOf(r.cat).name,(Math.round(r.amount*100)/100).toFixed(2),r.note||'']);
 });
 var csv='\ufeff'+rows.map(function(row){return row.map(csvCell).join(',');}).join('\r\n');
 downloadFile('日省账本-账单-'+TODAY()+'.csv','text/csv;charset=utf-8',csv);
 toast('📊 已导出 '+S.records.length+' 笔账单');
}
function exportReview(){
 if(!UI.reviewText){toast('先生成一份复盘吧');return;}
 downloadFile('日省复盘-'+TODAY()+'.md','text/markdown;charset=utf-8',UI.reviewText);
 toast('📄 复盘已导出为 Markdown');
}
document.addEventListener('submit',function(e){
 var f=e.target;
 if(f.id==='taskForm'){
  e.preventDefault();
  var title=$('#tTitle').value.trim();
  if(!title){toast('先填写任务内容');return;}
  var time=$('#tTime').value;
  S.tasks.push({id:uid(),title:title,date:$('#tDate').value||TODAY(),time:time,cat:$('#tCat').value,
   prio:($('#tPrio')||{}).value||'mid',repeat:'none',note:'',
   done:false,remind:!!time,reminded:false,createdAt:new Date().toISOString()});
  save();renderAll();
  $('#tTitle').value='';$('#tTime').value='';
  var ti=$('#tTitle');if(ti)ti.focus();
  if(time&&notifyState()==='default')toast('已设置提醒。想收到系统弹窗？去「设置 → 提醒方式」开启通知',{actions:[{label:'去设置',fn:function(){go('settings');}}]});
  else if(time)toast('✅ 已添加，到点提醒你');
  else toast('✅ 已添加');
  return;
 }
 if(f.id==='habitForm'){
  e.preventDefault();
  var name=$('#hName').value.trim();
  if(!name)return;
  S.habits.push({id:uid(),name:name,createdAt:new Date().toISOString()});
  save();renderAll();$('#hName').value='';$('#hName').focus();
  toast('🌱 习惯已添加，今天就可以打卡');
  return;
 }
 if(f.id==='quickTask'){
  e.preventDefault();
  var q=$('#qTitle').value.trim();
  if(!q)return;
  S.tasks.push({id:uid(),title:q,date:TODAY(),time:'',cat:'other',prio:'mid',repeat:'none',note:'',done:false,remind:false,reminded:false,createdAt:new Date().toISOString()});
  save();renderAll();
  var qe=$('#qTitle');if(qe)qe.focus();
  toast('✅ 已加入今日待办');
  return;
 }
});
/* 分段控件 */
document.addEventListener('click',function(e){
 var seg=e.target.closest('.seg button');
 if(!seg)return;
 var box=seg.closest('.seg');
 var val=seg.dataset.v;
 if(box.id==='taskTabSeg'){UI.taskTab=val;renderTasks();}
 else if(box.id==='mTypeSeg'){UI.moneyType=val;UI.moneyCat='';renderMoney();}
 else if(box.id==='mRangeSeg'){UI.moneyRange=val;UI.moneyFilter='all';renderMoney();}
 else if(box.id==='reviewTypeSeg'){UI.reviewType=val;UI.reviewText='';UI.reviewSrc='';renderReview();}
 else if(box.id==='pomoModeSeg'){pomoSet(val,false);renderPomodoro();}
 else if(box.id==='trendSeg'){UI.reviewTrend=val;renderReview();}
});
/* 表单即时保存 */
document.addEventListener('input',function(e){
 var el=e.target;
 if(el.id==='setNick'){S.settings.nick=el.value;save();renderSide();renderTop();}
 if(el.id==='setBudget'){S.settings.budget=Math.max(0,+el.value||0);save();}
 if(el.id==='setApiBase'){S.settings.apiBase=el.value.trim();save();}
 if(el.id==='setApiKey'){S.settings.apiKey=el.value.trim();save();}
 if(el.id==='setModel'){S.settings.model=el.value.trim();save();}
 if(el.id==='setFocus'){S.settings.focusMin=clamp(+el.value||25,1,120);save();}
 if(el.id==='setShort'){S.settings.shortMin=clamp(+el.value||5,1,60);save();}
 if(el.id==='setLong'){S.settings.longMin=clamp(+el.value||15,1,90);save();}
 if(el.id==='setLongEvery'){S.settings.longEvery=clamp(+el.value||4,1,12);save();}
 if(el.id==='mAmount'){UI.moneyDraft.amount=el.value;return;}
 if(el.id==='mNote'){UI.moneyDraft.note=el.value;return;}
 if(el.id==='mDate'){UI.moneyDraft.date=el.value;return;}
 if(el.id==='dayQuote'||el.id==='reviewQuote'){setMood(TODAY(),null,el.value);return;}
 if(el.id==='taskSearch'){
  if(el.isComposing)return;
  var qv=el.value;
  clearTimeout(UI.searchTimer);
  UI.searchTimer=setTimeout(function(){
   UI.taskQ=qv;renderTasks();
   var q=$('#taskSearch');if(q){q.focus();try{q.setSelectionRange(q.value.length,q.value.length);}catch(e){}}
  },140);
  return;
 }
});
document.addEventListener('compositionend',function(e){
 if(e.target.id==='taskSearch'){
  setTimeout(function(){
   UI.taskQ=e.target.value;renderTasks();
   var q=$('#taskSearch');if(q){q.focus();try{q.setSelectionRange(q.value.length,q.value.length);}catch(e){}}
  },0);
 }
});
document.addEventListener('change',function(e){
 var el=e.target;
 if(el.id==='setSound'||el.id==='setSound2'){S.settings.sound=el.checked;save();}
 if(el.id==='setXi'){S.settings.xiOn=el.checked;save();renderXiChrome();if(!el.checked)xiToggle(false);}
 if(el.id==='setAutoNext'){S.settings.autoNext=el.checked;save();}
 if(el.id==='setCourseRemind'){S.settings.courseRemind=el.checked;save();}
 if(el.id==='setDailyRemind'){S.settings.dailyRemind=el.checked;save();}
 if(el.id==='setDailyTime'){S.settings.dailyTime=el.value||'21:30';save();}
 if(el.id==='setProvider'){
  var p=PROVIDERS[+el.value];
  if(p.base){S.settings.apiBase=p.base;S.settings.model=p.model;}
  save();renderSettings();
 }
 if(el.id==='pomoTask'){UI.pomoTaskId=el.value;var t=$('#pomoTaskLabel');if(t){var tk=pomoTaskObj();t.textContent=tk?tk.title:'自由专注';}}
 if(el.id==='dayQuote'){setMood(TODAY(),null,el.value);toast('📝 已记下今天的一句话');}
 if(el.id==='reviewQuote'){setMood(TODAY(),null,el.value);toast('📝 已记下今天的一句话');}
});
/* 记一笔 */
document.addEventListener('click',function(e){
 if(e.target.id==='mSave'||e.target.closest('#mSave'))saveRecord();
});
async function testAI(){
 var el=$('#aiStatus');if(!el)return;
 var st=S.settings;
 if(!st.apiKey||!st.apiBase){el.textContent='请先填写接口地址和 API Key';el.className='status-line err';return;}
 el.textContent='测试中…';el.className='status-line';
 try{
  var res=await fetch((st.apiBase||'').replace(/\/+$/,'')+'/models',{headers:{'Authorization':'Bearer '+st.apiKey}});
  if(!res.ok)throw new Error('HTTP '+res.status);
  el.textContent='✅ 连接成功，可以生成 AI 复盘了';el.className='status-line ok';
 }catch(err){
  el.textContent='❌ '+err.message+'（网络不通或接口不支持浏览器跨域）';el.className='status-line err';
 }
}
function exportData(){
 var payload={app:APP.full,version:APP.ver,exportedAt:new Date().toISOString(),data:S};
 downloadFile('日省账本-备份-'+TODAY()+'.json','application/json',JSON.stringify(payload,null,2));
 toast('📦 备份已下载（任务/习惯/账单/课表/番茄/目标/复盘）');
}
function importData(){
 var inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';
 inp.onchange=function(){
  var f=inp.files&&inp.files[0];if(!f)return;
  var r=new FileReader();
  r.onload=function(){
   try{
    var raw=JSON.parse(r.result);
    var d=(raw&&raw.data&&raw.data.tasks)?raw.data:raw;
    if(!d||typeof d!=='object'||!Array.isArray(d.tasks))throw new Error('bad');
    var base=defaults();
    base.settings=Object.assign(base.settings,d.settings||{});
    base.tasks=(d.tasks||[]).map(normTask);
    base.habits=d.habits||[];base.logs=d.logs||[];
    base.records=d.records||[];base.reviews=d.reviews||[];
    base.courses=(d.courses||[]).map(normCourse);
    base.exams=d.exams||[];base.pomos=d.pomos||[];base.goals=d.goals||[];base.goalLogs=d.goalLogs||[];
    base.moods=d.moods||[];base.meta=Object.assign({fired:{}},d.meta||{});
    S=base;save();UI.reviewText='';UI.reviewSrc='';UI.moneyDraft={amount:'',note:'',date:TODAY()};
    renderAll();
    toast('✅ 导入成功：'+S.tasks.length+' 条任务 · '+S.records.length+' 笔账 · '+S.courses.length+' 门课');
   }catch(err){toast('❌ 导入失败：不是有效的备份文件');}
  };
  r.readAsText(f);
 };
 inp.click();
}

/* ================= V2 交互 ================= */
document.addEventListener('click',function(e){
 if(e.target.id==='pomoStartBtn'){if(UI.pomoRunning)pomoPause();else pomoStart();return;}
 var act=e.target.closest('[data-act]');
 if(!act)return;
 var a=act.dataset.act,id=act.dataset.id,v=act.dataset.v;

 if(a.indexOf('go-')===0){
  var target=a.slice(3);
  if(target==='pomo')target='pomodoro';
  if(['today','tasks','courses','pomodoro','money','review','settings'].indexOf(target)>=0){go(target);return;}
 }
 if(a==='pomo-go'){go('pomodoro');if(!UI.pomoRunning)pomoStart();return;}
 if(a==='pomo-reset'){pomoReset();renderPomodoro();toast('已重置 '+pomoModeLabel());return;}
 if(a==='pomo-skip'){
  pomoPause();
  var next=UI.pomoMode==='focus'?'short':'focus';
  pomoSet(next,false);renderPomodoro();toast('⏭ 已跳过，切换到「'+pomoModeLabel()+'」');
  return;
 }
 if(a==='pomo-preset'){
  var mode=act.dataset.mode,min=+act.dataset.min;
  if(mode==='focus')S.settings.focusMin=min;
  else if(mode==='short')S.settings.shortMin=min;
  else S.settings.longMin=min;
  save();pomoSet(mode,false);renderPomodoro();
  toast('已切换：'+pomoModeLabel()+' '+min+' 分钟');return;
 }
 if(a==='del-pomo'){
  S.pomos=S.pomos.filter(function(x){return x.id!==id;});
  save();renderPomodoro();renderTop();toast('已删除这条专注记录');return;
 }
 if(a==='edit-course'){
  var c=S.courses.filter(function(x){return x.id===id;})[0];
  if(c)saveCourse(c);return;
 }
 if(a==='del-course'){
  var c2=S.courses.filter(function(x){return x.id===id;})[0];
  if(!c2)return;
  confirmModal('删除课程','确定删除「'+c2.name+'」？','删除',true).then(function(ok){
   if(!ok)return;
   S.courses=S.courses.filter(function(x){return x.id!==id;});
   save();renderAll();toast('已删除课程');
  });
  return;
 }
 if(a==='new-course'){
  var day=+act.dataset.day,p=+act.dataset.p;
  var dEl=$('#cDay'),sEl=$('#cStart'),eEl=$('#cEnd');
  if(dEl)dEl.value=day;
  if(sEl)sEl.value=p;
  if(eEl)eEl.value=Math.min(p+1,PERIODS.length);
  var nEl=$('#cName');
  if(nEl){if(nEl.scrollIntoView)nEl.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){nEl.focus();},180);}
  toast('已填入 '+WD[day-1]+' 第 '+p+' 节，补个课程名就行');
  return;
 }
 if(a==='add-exam'){addExam();return;}
 if(a==='del-exam'){
  var ex=S.exams.filter(function(x){return x.id===id;})[0];
  if(!ex)return;
  confirmModal('删除倒计时','确定删除「'+ex.name+'」？','删除',true).then(function(ok){
   if(!ok)return;
   S.exams=S.exams.filter(function(x){return x.id!==id;});
   save();renderAll();toast('已删除');
  });
  return;
 }
 if(a==='postpone-all'){
  var od=S.tasks.filter(function(x){return !x.done&&x.date<TODAY();});
  if(!od.length){toast('没有逾期任务');return;}
  confirmModal('顺延逾期任务','把 '+od.length+' 条逾期任务改到今天（'+TODAY().slice(5).replace('-','/')+'）？','顺延').then(function(ok){
   if(!ok)return;
   od.forEach(function(x){x.date=TODAY();x.reminded=false;});
   save();renderAll();toast('⏩ 已顺延 '+od.length+' 条任务');
  });
  return;
 }
 if(a==='search-clear'){UI.taskQ='';renderTasks();return;}
 if(a==='edit-habit'){
  var hb=S.habits.filter(function(x){return x.id===id;})[0];
  if(!hb)return;
  formModal('重命名习惯',[{k:'name',label:'习惯名称',value:hb.name,required:true}],{okText:'保存'}).then(function(val){
   if(!val)return;
   hb.name=val.name;save();renderAll();toast('✅ 已更新');
  });
  return;
 }
 if(a==='mood'){
  var nv=getMood(TODAY()).mood===v?'':v;
  setMood(TODAY(),nv,null);
  var box=act.closest('.mood-pick');
  if(box)$$('button',box).forEach(function(b){b.classList.toggle('on',b.dataset.v===nv);});
  if(nv)toast('已记录今天的心情 '+nv);
  return;
 }
 if(a==='cal-month'){
  UI.calMonth=v;
  var cw=$('#calWrap');
  if(cw)cw.innerHTML=renderCalendarCard();else renderToday();
  return;
 }
 if(a==='cal-day'){
  UI.calDay=v;
  var cw2=$('#calWrap');
  if(cw2)cw2.innerHTML=renderCalendarCard();else renderToday();
  return;
 }
 if(a==='gen-day'){
  UI.reviewType='day';UI.reviewText='';UI.reviewSrc='';
  go('review');generateReview();return;
 }
 if(a==='download-review'){exportReview();return;}
 if(a==='clear-review'){UI.reviewText='';UI.reviewSrc='';renderReview();return;}
 if(a==='del-review'){
  S.reviews=S.reviews.filter(function(x){return x.id!==id;});
  save();renderReview();toast('已删除这条复盘');return;
 }
 if(a==='export-csv'){exportCSV();return;}
 if(a==='edit-rec'){editRecord(id);return;}
 if(a==='goal-in'||a==='goal-out'||a==='goal-edit'){
  var g=S.goals.filter(function(x){return x.id===id;})[0];
  if(!g)return;
  goalAdd(a==='goal-in'?'in':(a==='goal-out'?'out':'edit'),g);
  return;
 }
 if(a==='goal-del'){
  var g2=S.goals.filter(function(x){return x.id===id;})[0];
  if(!g2)return;
  confirmModal('删除攒钱目标','确定删除「'+g2.name+'」？存入记录也会一起删除。','删除',true).then(function(ok){
   if(!ok)return;
   S.goals=S.goals.filter(function(x){return x.id!==id;});
   S.goalLogs=S.goalLogs.filter(function(x){return x.gid!==id;});
   save();renderAll();toast('已删除目标');
  });
  return;
 }
});
document.addEventListener('submit',function(e){
 var f=e.target;
 if(f.id==='courseForm'){
  e.preventDefault();
  var name=$('#cName').value.trim();
  if(!name){toast('先填课程名');$('#cName').focus();return;}
  var st=+$('#cStart').value,en=+$('#cEnd').value;
  if(en<st){var tmp=st;st=en;en=tmp;}
  var day=+$('#cDay').value;
  var teacher=$('#cTeacher').value.trim(),room=$('#cRoom').value.trim(),color=$('#cColor').value||'#4A7DD4';
  var add=function(){
   S.courses.push({id:uid(),name:name,teacher:teacher,room:room,day:day,start:st,end:en,color:color});
   save();renderAll();
   var n=$('#cName');if(n){n.value='';n.focus();}
   var cName=$('#cTeacher');if(cName)cName.value='';
   var cRoom=$('#cRoom');if(cRoom)cRoom.value='';
   toast('✅ 已添加「'+esc(name)+'」，开课前 10 分钟提醒');
  };
  var clash=S.courses.filter(function(x){return x.day===day&&!(x.end<st||x.start>en);})[0];
  if(clash){
   confirmModal('时间冲突','「'+clash.name+'」在同一时间段（'+WD[day-1]+' 第'+clash.start+'-'+clash.end+'节），仍要添加吗？','仍然添加').then(function(ok){if(ok)add();});
  }else add();
  return;
 }
 if(f.id==='goalForm'){
  e.preventDefault();
  var gname=f.elements.gName.value.trim(),gtarget=+f.elements.gTarget.value;
  if(!gname||!gtarget){toast('请填写目标名称和金额');return;}
  S.goals.push({id:uid(),name:gname,target:Math.round(gtarget*100)/100,saved:0,deadline:f.elements.gDeadline.value||'',createdAt:new Date().toISOString()});
  save();renderAll();toast('🎯 目标已创建，慢慢攒');
  return;
 }
});
/* 快捷键：Esc 关弹窗 / 小曦，金额回车保存，番茄页空格开始暂停 */
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){
  var ms=$$('.mask');
  if(ms.length){ms[ms.length-1].remove();return;}
  if(UI.xiOpen){xiToggle(false);return;}
  return;
 }
 if(e.key==='Enter'&&e.target.id==='xiInput'){
  e.preventDefault();xiSend(e.target.value);return;
 }
 if(e.key==='Enter'&&(e.target.id==='mAmount'||e.target.id==='mNote')){
  e.preventDefault();saveRecord();return;
 }
 if(e.code==='Space'&&UI.view==='pomodoro'){
  var tag=(e.target.tagName||'').toLowerCase();
  if(tag==='input'||tag==='textarea'||tag==='select'||tag==='button')return;
  e.preventDefault();
  if(UI.pomoRunning)pomoPause();else pomoStart();
 }
});
/* 皮肤 / 壁纸：设置页与弹窗共用 */
document.addEventListener('click',function(e){
 var sk=e.target.closest('[data-skin]');
 if(sk){
  S.settings.theme=sk.dataset.skin;save();applyTheme();refreshAppearance();return;
 }
 var wl=e.target.closest('[data-wall]');
 if(wl){
  var wall=wallById(wl.dataset.wall),th=themeById(S.settings.theme);
  S.settings.wallpaper=wall.id;
  if(wall.tone==='dark'&&th.mode!=='dark'){S.settings.theme='midnight';toast('🌙 已换成深色皮肤，和这张壁纸更搭');}
  else if(wall.tone==='light'&&th.mode==='dark'){S.settings.theme='warm';toast('☀️ 已换成浅色皮肤，和这张壁纸更搭');}
  save();applyTheme();refreshAppearance();return;
 }
});
function refreshAppearance(){
 paintAppearance();
 renderTop();
 if(UI.view==='settings')renderSettings();
}

/* ================= 启动 ================= */
function showDemoBar(){var b=$('#demoBar');if(b)b.hidden=false;}
var VIEWS=['today','tasks','courses','pomodoro','money','review','settings'];
var initial=(location.hash||'').replace(/^#\/?/,'');
if(VIEWS.indexOf(initial)<0)initial='today';
if(DEMO){loadSample();showDemoBar();}else{xiLoad();}
go(initial);
if(!DEMO)reminderTick();
window.addEventListener('hashchange',function(){
 var v=(location.hash||'').replace(/^#\/?/,'');
 if(VIEWS.indexOf(v)>=0&&v!==UI.view)go(v);
});
document.addEventListener('visibilitychange',function(){
 if(DEMO||document.hidden)return;
 reminderTick();
 if(UI.view==='today')renderToday();
});
if(S.tasks.length===0&&S.habits.length===0&&S.records.length===0){
 setTimeout(function(){
  toast('欢迎使用'+APP.full+' v'+APP.ver+'！课表、番茄钟、攒钱目标都已就绪。想快速体验？点「载入示例」。',{dur:9000,actions:[{label:'载入示例',fn:function(){
   loadSample();renderAll();toast('✅ 示例数据已载入，开始逛逛吧');
  }}]});
 },600);
}
})();
