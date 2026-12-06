const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_n4','/tmp/vn4/words.json','🔥','Top 4<br>rakiety do <b>padla</b>','najpopularniejsze');
 await V.L(2);await X.karta(S,'/padel/rakieta/nox-at10-genius-18k-2026/','Nox <b>AT10</b>','dla ofensywnych graczy',14,true);await X.karta(S,'/padel/rakieta/bullpadel-vertex-05-2026/','Bullpadel <b>Vertex 05</b>','dla ofensywnych graczy',14);
 await V.L(3);await X.karta(S,'/padel/rakieta/head-coello-pro-2026/','Head <b>Coello</b>','moc z gwiazdami w tle',14);await X.karta(S,'/padel/rakieta/babolat-viper-3-0-juan-lebron-2026/','Babolat <b>Viper</b>','moc z gwiazdami w tle',14);
 await V.L(4);await X.open(S,'/padel/rakieta/bullpadel-vertex-05-2026/','Ta sama rakieta,<br><b>różne ceny</b>','w różnych sklepach');await S.scrollToEl('.oferty',70,22);const t=await S.rect('.oferty');await S.zoomTo(1.25,195,t.y+130,14,330);await S.hold(30);
 await V.L(5);S.caption('Najtaniej <b>na górze</b>','wszystkie sklepy w jednym miejscu');await S.mark('.oferty tbody tr',0);await S.hold(30);await S.zoomOut(8);
 await X.koniec(S,V,'n4');})();
