const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_n2','/tmp/vn2/words.json','🏆','Chcesz grać<br>jak <b>Alcaraz?</b>','Zobacz, czym gra');
 await V.L(2);await X.open(S,'/tenis/zawodowcy/','Czym grają <b>zawodowcy</b>','ATP i WTA',true);await S.hold(16);await S.scrollToText('h3','Carlos Alcaraz',260,30);
 await V.L(3);S.caption('Alcaraz · Sinner · <b>Świątek</b>','klikasz i masz model');const a=await S.rectNoScroll('h3','Carlos Alcaraz');await S.zoomTo(1.25,195,a.y+30,14,330);await S.hold(16);
 await S.tap(a,null,6);await S.zoomOut(6);await X.open(S,'/tenis/rakieta/babolat-pure-aero-98-2026/','Babolat <b>Pure Aero 98</b>','rakieta Alcaraza');await S.hold(4);const r=await S.rect('.produkt');await S.zoomTo(1.18,195,r.y+Math.min(r.h,360)/2,12,330);await S.hold(14);await S.zoomOut(8);
 await V.L(4);await X.parametry(S,'Parametry i <b>dla kogo</b>','czy pasuje do Ciebie',30);await S.zoomOut(8);
 await V.L(5);await X.ceny(S,'Obok <b>ceny</b>','w polskich sklepach',false,30);
 await X.koniec(S,V,'n2');})();
