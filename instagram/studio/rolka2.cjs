const {Studio}=require('./engine.cjs');const C=require('./common.cjs');
(async()=>{const S=new Studio();await S.init('/tmp/studio/f_rolka2');
 await S.card(C.hook('🤔','Nie wiesz,<br><b>jaką rakietę</b><br>kupić?'));await S.hold(54);
 await S.transition(async()=>{await S.card(C.brand('Dobierz ją<br><b>w 60 sekund</b>','5 krótkich pytań i gotowe'));});await S.hold(50);
 await S.cardOff();await S.go('/padel/dobierz/');S.flash=.9;S.ev.push([S.f,'whoosh']);
 const Q=[['1. Jak długo grasz?','Gram od pół roku',false,'Jak długo <b>grasz?</b>'],['2. Ile chcesz wydać?','do 800 zł',false,'Ile chcesz <b>wydać?</b>'],['3. Jak grasz?','Gram wszystko po trochu',false,'Jak <b>grasz?</b>'],['4. Czy boli','Nie',true,'Boli Cię <b>łokieć?</b>'],['5. Jaką wagę','Nie wiem / bez znaczenia',false,'Jaka <b>waga?</b>']];
 let first=true;
 for(const [h,opt,ex,cap] of Q){S.caption(cap,first?'dobieracz rakiety do padla':'');
  await S.scrollToText('h2,h3,legend',h,first?150:120,first?30:22);
  if(first){const r=await S.rectNoScroll('h2,h3,legend',h);await S.zoomTo(1.25,195,r.y+120,16,300);first=false;}
  await S.hold(10);
  const opts=await S.fr.evaluate(([h,opt,ex])=>{const H=[...document.querySelectorAll('h2,h3,legend')].find(x=>x.textContent.includes(h));let n=H.nextElementSibling;while(n&&!n.querySelector('.opcja'))n=n.nextElementSibling;const box=n||H.parentElement;const e=[...box.querySelectorAll('.opcja')].find(x=>ex?x.textContent.trim()===opt:x.textContent.includes(opt));e.setAttribute('data-pick','1');return true},[h,opt,ex]);
  await S.tap(await S.rect('[data-pick="1"]'),async()=>{await S.fr.evaluate(()=>{const e=document.querySelector('[data-pick="1"]');e.click();e.removeAttribute('data-pick')})},14);
 }
 await S.zoomOut(12);
 S.caption('Gotowe!<br><b>Rakiety dla Ciebie</b>','dopasowanie w %');S.ev.push([S.f,'ding']);
 await S.scrollToEl('#wyniki-dob',150,36);await S.hold(10);
 const w=await S.rect('#wyniki-dob');await S.zoomTo(1.35,w.x+w.w/2,w.y+150,22,330);await S.hold(56);
 S.caption('Wiesz też,<br><b>dlaczego pasuje</b>');await S.mark('#wyniki-dob .wynik',0,'#fff7c2');await S.hold(44);
 const r1=await S.rect('#wyniki-dob .wynik',0);const href=await S.fr.evaluate(()=>document.querySelector('#wyniki-dob .wynik').getAttribute('href'));
 await S.tap(r1,null,6);await S.zoomOut(10);
 await S.transition(async()=>{await S.go(href);});S.caption('I od razu<br><b>porównujesz ceny</b>');await S.hold(16);
 await S.scrollToEl('.oferty',70,40);const t=await S.rect('.oferty');await S.zoomTo(1.25,195,t.y+175,20,330);await S.mark('.oferty tbody tr',0);await S.hold(50);await S.zoomOut(10);
 await S.transition(async()=>{await S.card(C.outro('Dobieracz dla tenisa, padla i squasha'));});await S.hold(60);
 await S.done('rolka2');})();
