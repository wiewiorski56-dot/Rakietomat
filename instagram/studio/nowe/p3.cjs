const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_p3','/tmp/rec6/po/words.json','🤔','Którą<br><b>rakietę</b><br>wybrać?','');
 await V.L(2);await X.open(S,'/padel/ranking/','Zaznacz <b>2–3 rakiety</b>','i kliknij „Porównaj”',true);await S.hold(6);await S.scrollToEl('table',160,24);
 for(const u of ['/padel/rakieta/nox-x-one-2026/','/padel/rakieta/head-bolt-2026/','/padel/rakieta/adidas-drive-2026/']){await S.fr.evaluate(u=>document.querySelector(`table input[data-u="${u}"]`).scrollIntoView({block:'center'}),u);await S.hold(6);const r=await S.fr.evaluate(u=>{const b=document.querySelector(`table input[data-u="${u}"]`).closest('tr').getBoundingClientRect();return {x:b.left,y:b.top,w:60,h:b.height}},u);await S.tap(r,async()=>{await S.fr.evaluate(u=>document.querySelector(`table input[data-u="${u}"]`).click(),u)},6);}
 await S.hold(6);const b=await S.rect('#pasek-btn');await S.tap(b,async()=>{await S.fr.evaluate(()=>document.getElementById('pasek-btn').click())},10);
 await V.L(3);S.caption('Wszystko w <b>jednej tabeli</b>','parametry i ceny');const o=await S.rect('#okno-por');await S.zoomTo(1.12,195,Math.min(o.y+o.h/2,420),14,330);await S.hold(30);await S.zoomOut(8);
 await X.koniec(S,V,'p3');})();
