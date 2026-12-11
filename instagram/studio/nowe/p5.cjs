const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_p5','/tmp/rec6/uz/words.json','🎾','Rakieta<br>leży w <b>szafie?</b>','sprzedaj ją');
 await V.L(2);await X.open(S,'/uzywane/','Dział <b>Używane</b>','rakiety od graczy dla graczy',true);await S.hold(8);const a=await S.rect('.u-start');await S.zoomTo(1.18,195,a.y+a.h/2,14,330);await S.hold(16);await S.zoomOut(8);
 await V.L(3);S.caption('Bez <b>zakładania konta</b>','link do Vinted, OLX, Allegro');await S.tap(await S.rect('.u-dodaj'),null,4);await X.open(S,'/uzywane/dodaj/','Dodaj <b>za darmo</b>','link do Twojej oferty');await S.hold(8);const f=await S.rect('.d-form');await S.zoomTo(1.15,195,Math.min(f.y+200,500),14,330);await S.hold(24);await S.zoomOut(8);
 await X.koniec(S,V,'p5');})();
