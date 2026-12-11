const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_p2','/tmp/rec6/hc/words.json','🏷️','„Promocja”?<br><b>Sprawdź</b>','czy to okazja');
 await V.L(2);await X.karta(S,'/padel/rakieta/nox-at10-genius-18k-alum-2027/','Historia <b>ceny</b>','ostatnie 30 dni',8,true);await S.scrollToEl('.historia-ceny',140,26);const h=await S.rect('.historia-ceny');await S.zoomTo(1.2,195,h.y+h.h/2,14,330);await S.hold(30);
 await V.L(3);S.caption('Spadek ceny?<br><b>Od razu widać</b>','najniższa cena z 30 dni');await S.hold(16);await S.zoomOut(8);
 await X.koniec(S,V,'p2');})();
