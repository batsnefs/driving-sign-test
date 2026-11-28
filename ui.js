const CATS=[['sp','Give Way'],['warn','Warning'],['ban','Prohibitory'],['man','Mandatory'],['info','Information'],['light','Lights'],['mark','Markings']];
const bst=()=>{try{return+localStorage.getItem('best')||0}catch(e){return 0}};
function go(v){for(let i=0;i<4;i++)$('n'+i).className=i==v?'on':'';window.scrollTo(0,0);
if(v==0)home();if(v==1)read(1);if(v==2)run(sh(all()),0);if(v==3)run(sh([...sh(S.map((x,i)=>'s'+i)).slice(0,14),...sh(R.map((x,i)=>'r'+i)).slice(0,6)]),1)}
function fix(){const m=ls.get('m');if(m.length)run(sh(m),0)}
function home(){const m=ls.get('m').length,b=bst();$('app').innerHTML='<div class=hero><h2>👋 Ready for your sign test?</h2><p>Follow these 3 steps in order.</p></div>'+
'<button class=step onclick="go(1)"><span>1</span><div><b>Learn the signs</b><small>Start with the green MUST KNOW ones</small></div></button>'+
'<button class=step onclick="go(2)"><span>2</span><div><b>Practice</b><small>See the right answer after every question</small></div></button>'+
'<button class=step onclick="go(3)"><span>3</span><div><b>Mock test</b><small>20 questions like the real test'+(b?'. Best score: '+b+'%':'')+'</small></div></button>'+
(m?'<button class=step onclick="fix()"><span>🔁</span><div><b>Fix my mistakes ('+m+')</b><small>Practise only the ones you got wrong</small></div></button>':'')}
function read(must){const n1=S.filter(s=>s[4]).length;let h='<details class=card><summary>📌 Basics: read this first</summary>'+B.map(b=>'<p><b>'+b[0]+':</b> '+b[1]+'</p>').join('')+'</details>'+
'<div class=seg><button class="'+(must?'on':'')+'" onclick="read(1)">⭐ Must know ('+n1+')</button><button class="'+(must?'':'on')+'" onclick="read(0)">All signs ('+S.length+')</button></div><div class=chips>'+
CATS.filter(c=>S.some(s=>s[0]==c[0]&&(!must||s[4]))).map(c=>'<button onclick="jump(\''+c[0]+'\')">'+c[1]+'</button>').join('')+'</div>';
for(const c of CATS){const l=S.filter(s=>s[0]==c[0]&&(!must||s[4]));if(l.length)h+='<section id="c-'+c[0]+'"><h2>'+CT[c[0]][0]+'</h2><p>'+CT[c[0]][1]+'</p>'+l.map(s=>'<div class=row>'+draw(s)+'<div><b>'+s[2]+'</b> '+(s[4]?'<span class=must>MUST KNOW</span>':'')+'<small>'+s[3]+'</small></div></div>').join('')+'</section>'}
$('app').innerHTML=h}
function jump(c){const e=$('c-'+c);if(e)e.scrollIntoView({behavior:'smooth'})}
function show(){if(qi>=QS.length)return done();const x=QS[qi];$('app').innerHTML='<div class=top><button class=ghost onclick="go(0)">✕ Quit</button><span>Question '+(qi+1)+' of '+QS.length+(M?' · Mock test':'')+'</span></div><div class=bar><i style="width:'+(qi/QS.length*100)+'%"></i></div>'+(x.svg?'<div class=sg>'+x.svg+'</div>':'')+'<h2>'+x.q+'</h2>'+x.o.map((t,j)=>'<button class=o onclick="pick('+j+')"><span>'+String.fromCharCode(65+j)+'</span>'+t+'</button>').join('')+'<div id=fb></div>'}
function pick(j){const x=QS[qi],ok=j==x.a;let m=ls.get('m');if(ok){sc++;m=m.filter(i=>i!=x.id)}else{miss.push(x);if(!m.includes(x.id))m.push(x.id)}ls.set('m',m);
if(M){qi++;return show()}
document.querySelectorAll('.o').forEach((b,i)=>{b.disabled=1;if(i==x.a)b.classList.add('ok');else if(i==j)b.classList.add('no')});
$('fb').innerHTML='<div class=card>'+(ok?'✅ <b>Correct!</b> ':'❌ <b>Not quite.</b> ')+x.e+'</div><button class=next onclick="qi++;show()">'+(qi+1>=QS.length?'See my score':'Next question ▶')+'</button>'}
function done(){const p=Math.round(sc/QS.length*100);if(M&&p>bst()){try{localStorage.setItem('best',p)}catch(e){}}
$('app').innerHTML='<div class=card><h2>'+(p>=70?'🎉 Well done!':'💪 Keep practising!')+'</h2><p>Score: <b>'+sc+' / '+QS.length+'</b> ('+p+'%). Aim for 70% or more.</p></div><button class=next onclick="go('+(M?3:2)+')">Try again 🔄</button> <button class="next ghost" onclick="go(0)">🏠 Back to Home</button>'+(miss.length?'<h2>Review your mistakes</h2>'+miss.map(x=>'<div class=card>'+(x.svg?'<div class=sg>'+x.svg+'</div>':'')+'<b>'+x.q+'</b><br>✅ '+x.o[x.a]+'<br><small>'+x.e+'</small></div>').join(''):'')}
go(0);
