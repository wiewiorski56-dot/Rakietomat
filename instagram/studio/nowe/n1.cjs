const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_n1','/tmp/vn1/words.json','🎾','4 rakiety,<br>którymi gra<br><b>pół świata</b>','Gdzie je kupić?');
 await V.L(2);await X.karta(S,'/tenis/rakieta/babolat-pure-aero-2026/','Babolat <b>Pure Aero</b>','dla lubiących rotację',22,true);
 await V.L(3);await X.karta(S,'/tenis/rakieta/wilson-blade-98-16x19-v10-2026/','Wilson <b>Blade</b>','kontrola i czucie piłki',22);
 await V.L(4);await X.karta(S,'/tenis/rakieta/head-speed-mp-2026/','Head <b>Speed</b>','szybkość',12);await X.karta(S,'/tenis/rakieta/yonex-ezone-100-2025/','Yonex <b>Ezone</b>','komfort',12);
 await V.L(5);await X.ceny(S,'Ceny w <b>polskich sklepach</b>','i linki do kolejnych sklepów',false,40);
 await X.koniec(S,V,'n1');})();
