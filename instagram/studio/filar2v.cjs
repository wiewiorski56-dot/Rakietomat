const {Studio}=require('./engine.cjs');const C=require('./common.cjs');
(async()=>{const S=new Studio();await S.init('/tmp/studio/f_filar2v');const V=require('./vo.cjs')(S,'/tmp/vo2h/words.json',6,4);await V.L(1);
 await S.card(C.hook('🎯','Nie wiesz,<br><b>co wybrać?</b>','Część 2: dobierz i graj'));await S.hold(24);
 await V.L(2);await S.cardOff();await S.go('/padel/dobierz/');S.flash=.9;S.ev.push([S.f,'whoosh']);
 S.caption('1. Dobieracz:<br><b>5 pytań</b>','poziom, budżet, styl gry');await S.hold(30);
 const Q=[['1. Jak długo grasz?','Gram od pół roku',false],['2. Ile chcesz wydać?','do 800 zł',false],['3. Jak grasz?','Gram wszystko po trochu',false],['4. Czy boli','Nie',true],['5. Jaką wagę','Nie wiem / bez znaczenia',false]];
 let first=true;
 for(const [hh,opt,ex] of Q){await S.scrollToText('h2,h3,legend',hh,first?150:120,first?28:18);
  if(first){const r=await S.rectNoScroll('h2,h3,legend',hh);await S.zoomTo(1.22,195,r.y+120,14,300);first=false;}
  await S.hold(6);await S.fr.evaluate(([h,opt,ex])=>{const H=[...document.querySelectorAll('h2,h3,legend')].find(x=>x.textContent.includes(h));let n=H.nextElementSibling;while(n&&!n.querySelector('.opcja'))n=n.nextElementSibling;const e=[...(n||H.parentElement).querySelectorAll('.opcja')].find(x=>ex?x.textContent.trim()===opt:x.textContent.includes(opt));e.setAttribute('data-pick','1')},[hh,opt,ex]);
  await S.tap(await S.rect('[data-pick="1"]'),async()=>{await S.fr.evaluate(()=>{const e=document.querySelector('[data-pick="1"]');e.click();e.removeAttribute('data-pick')})},8);}
 await V.L(3);await S.zoomOut(10);S.caption('Rakiety <b>dla Ciebie</b>','z procentem dopasowania');S.ev.push([S.f,'ding']);
 await S.scrollToEl('#wyniki-dob',150,30);const w=await S.rect('#wyniki-dob');await S.zoomTo(1.3,195,w.y+150,20,330);await S.hold(56);await S.zoomOut(10);
 await V.L(4);await S.transition(async()=>{await S.go('/padel/blog/');});S.caption('2. Poradniki:<br><b>Twój poziom i budżet</b>','od pierwszych gier do turniejów');await S.hold(36);await V.L(5);await S.scrollToText('h2','budżetu',120,50);await S.hold(20);const bl=await S.rectText('a','500 zł');await S.tap(bl,null,4);
 await S.transition(async()=>{await S.go('/padel/blog/rakieta-do-500-zl/');});S.caption('Najlepsze rakiety<br><b>do 500 zł</b>','i do 300, 800, 1000, 1500 zł');await S.hold(24);await S.scrollTo(700,70);await S.hold(30);
 await V.L(6);await S.transition(async()=>{await S.go('/padel/poradnik/');});S.caption('3. Zrozum <b>sprzęt</b>','kształt, pianka, karbon, waga');await S.hold(30);
 const kr=await S.rectText('a','Karbon 3K');await S.tap(kr,null,4);await S.scrollToEl('#r2',110,36);await S.hold(50);
 await V.L(7);await S.transition(async()=>{await S.go('/padel/zawodowcy/');});S.caption('4. Czym grają <b>najlepsi</b>','Tapia, Coello, Galán i inni');await S.hold(30);await S.scrollTo(420,60);await S.hold(40);
 await V.L(8);await S.transition(async()=>{await S.card(C.outro('Wszystko za darmo · link w bio 👆'));});await V.end();await S.hold(20);
 V.save(S.dir);await S.done('filar2v');})();
