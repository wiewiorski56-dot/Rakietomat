const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_n6','/tmp/vn6/words.json','🏬','Chcesz <b>dotknąć</b><br>rakietę?','przed zakupem');
 await V.L(2);await X.open(S,'/padel/dystrybutorzy/','Sklepy <b>stacjonarne</b>','w Twojej okolicy',true);await S.hold(30);
 await V.L(3);S.caption('Wybierz <b>miasto</b>','np. Wrocław');await S.tapText('button.chip','Wrocław',true,10);
 await V.L(4);S.caption('Adres, marki,<br><b>odbiór osobisty</b>');const k=await S.rect('h1');await S.scrollTo(Math.max(0,await S.fr.evaluate(()=>scrollY)+k.y+120),26);const kc=await S.rectText('h3,h2,strong','NET Padel');await S.zoomTo(1.25,195,kc.y+80,16,330);await S.hold(30);await S.zoomOut(8);
 await V.L(5);S.caption('Masz sklep?<br><b>Dodaj za darmo</b>');await S.scrollToText('h2,h3,strong','Masz sklep',200,30);const m=await S.rectNoScroll('h2,h3,strong','Masz sklep');await S.zoomTo(1.22,195,m.y+60,14,330);await S.hold(24);await S.zoomOut(8);
 await X.koniec(S,V,'n6');})();
