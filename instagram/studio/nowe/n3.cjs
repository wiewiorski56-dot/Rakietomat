const X=require('../sceny.cjs');(async()=>{const {Studio}=require('../engine.cjs');const S=new Studio();
 const V=await X.start(S,'/tmp/studio/f_n3','/tmp/vn3/words.json','💸','Zaczynasz<br>grać w <b>tenisa?</b>','Nie przepłacaj');
 await V.L(2);await X.open(S,'/tenis/blog/poziom-pierwsze-gry/','Na start: <b>lekka</b><br>i z <b>dużą główką</b>','',true);await S.hold(12);await S.scrollTo(420,50);await S.hold(10);
 await V.L(3);await X.open(S,'/tenis/blog/rakieta-do-500-zl/','Rakiety <b>do 500 zł</b>','zestawienie na Rakietomacie');await S.hold(12);await S.scrollTo(700,50);await S.hold(10);
 await V.L(4);await X.open(S,'/tenis/dobierz/','Albo <b>dobieracz</b>','5 pytań');await S.hold(8);await X.dobieracz(S,5);
 await V.L(5);await X.wyniki(S,'Rakiety <b>dla Ciebie</b>','z procentem dopasowania',30);
 await X.koniec(S,V,'n3');})();
