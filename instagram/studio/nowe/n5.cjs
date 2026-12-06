const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_n5','/tmp/vn5/words.json','💎','Diament, łza<br>czy <b>okrągła?</b>','Która jest dla Ciebie?');
 await V.L(2);await X.open(S,'/padel/poradnik/','<b>Okrągła</b>','najwięcej kontroli, na start',true);await S.scrollToEl('#r0',110,30);const r=await S.rect('#r0');await S.zoomTo(1.22,195,r.y+170,14,330);await S.hold(20);
 await V.L(3);S.caption('<b>Łza</b>','złoty środek: kontrola i moc');await S.scrollTo(await S.fr.evaluate(()=>scrollY)+55,24);await S.hold(16);
 await V.L(4);S.caption('<b>Diament</b>','moc do smeczu, ale trudniejsza');await S.scrollTo(await S.fr.evaluate(()=>scrollY)+55,24);await S.hold(16);await S.zoomOut(8);
 await V.L(5);await X.open(S,'/padel/dobierz/','Dalej nie wiesz?<br><b>Dobieracz</b>','wybierze za Ciebie');await S.hold(8);await X.dobieracz(S,3);
 await X.koniec(S,V,'n5','Link w bio 👆',false);})();
