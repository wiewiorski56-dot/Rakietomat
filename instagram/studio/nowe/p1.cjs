const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_p1','/tmp/rec6/pt/words.json','🔥','Promocje<br><b>tygodnia</b>','nowe co środę');
 await V.L(2);await X.open(S,'/promocje-tygodnia/','Prawdziwe <b>spadki cen</b>','i różnice między sklepami',true);await S.hold(10);await S.scrollToEl('.pt-lista',150,26);const a=await S.rect('.pt',0);await S.zoomTo(1.2,195,a.y+a.h/2,14,330);await S.hold(20);await S.zoomOut(8);
 await V.L(3);S.caption('Ceny sprawdzone<br><b>w dniu publikacji</b>','tenis · padel · squash');await S.scrollToEl('.pt:nth-child(3)',150,30);const b=await S.rect('.pt',2);await S.zoomTo(1.2,195,b.y+b.h/2,14,330);await S.hold(16);await S.zoomOut(8);
 await X.koniec(S,V,'p1');})();
