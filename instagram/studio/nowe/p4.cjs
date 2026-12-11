const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_p4','/tmp/rec6/ts/words.json','💸','Ta sama rakieta,<br><b>inna cena</b>','');
 await V.L(2);await X.karta(S,'/padel/rakieta/nox-at10-genius-18k-alum-2027/','Nox <b>AT10 Genius 18K</b>','ten sam model i rocznik',14,true);await X.ceny(S,'Różnica <b>ponad 400 zł</b>','między sklepami',true,20);
 await V.L(3);S.caption('Wszystkie ceny<br><b>obok siebie</b>','od najtańszej do najdroższej');const n=await S.fr.evaluate(()=>document.querySelectorAll('.oferty tbody tr').length);await S.fr.evaluate(n=>document.querySelectorAll('.oferty tbody tr')[n-1].scrollIntoView({block:'center'}),n);await S.hold(4);await S.mark('.oferty tbody tr',n-1,'#ffd9dc');await S.hold(24);
 await X.koniec(S,V,'p4');})();
