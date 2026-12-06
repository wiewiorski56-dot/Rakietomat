// Nowa rolka 8: tenis, padel, squash – wszystko w jednym miejscu (głos Michała)
const {Studio}=require('./engine.cjs');const C=require('./common.cjs');
(async()=>{const S=new Studio();await S.init('/tmp/studio/f_nowa8');await S.p.evaluate(()=>localStorage.setItem('zgodaCookies','nie'));const V=require('./vo.cjs')(S,'/tmp/vn8/words.json',6,4);
 await V.L(1);await S.card(C.hook('🎾','Tenis, padel<br>czy <b>squash?</b>','Wszystko w jednym miejscu'));await S.hold(24);
 await V.L(2);await S.cardOff();await S.go('/');S.flash=.9;S.ev.push([S.f,'whoosh']);
 S.caption('Ponad <b>500 rakiet</b>','w jednej porównywarce');await S.hold(10);
 await S.scrollToText('span','rakiet w bazie',300,26);const st=await S.rectText('span','rakiet w bazie');await S.zoomTo(1.3,195,st.y+40,16,330);await S.hold(20);await S.zoomOut(10);
 await V.L(3);
 await S.transition(async()=>{await S.go('/tenis/');});S.caption('<b>Tenis</b>','zielony kort, żółta piłka');await S.hold(30);
 await S.transition(async()=>{await S.go('/padel/');});S.caption('<b>Padel</b>','niebieskie szkło');await S.hold(30);
 await S.transition(async()=>{await S.go('/squash/');});S.caption('<b>Squash</b>','pomarańczowa energia');await S.hold(30);
 await V.L(4);
 await S.transition(async()=>{await S.go('/padel/rakieta/bullpadel-vertex-05-2026/');});S.caption('Ceny z <b>polskich sklepów</b>','najtaniej zawsze na górze');
 await S.scrollToEl('.oferty',70,24);const t=await S.rect('.oferty');await S.zoomTo(1.25,195,t.y+120,16,330);await S.mark('.oferty tbody tr',0);await S.hold(20);await S.zoomOut(8);
 await S.transition(async()=>{await S.go('/tenis/dobierz/');});S.caption('<b>Dobieracz</b>','5 pytań i masz swoją rakietę');await S.hold(26);
 await S.transition(async()=>{await S.go('/squash/blog/');});S.caption('<b>Poradniki</b>','poziom, budżet, sprzęt');await S.hold(26);
 await V.L(5);await S.transition(async()=>{await S.card(C.brand('Wszystko<br><b>bezpłatnie</b>','bez rejestracji ✌️'));});await S.hold(20);
 await V.L(6);await S.card(C.outro('Link w bio 👆'));await V.end();await S.hold(30);
 V.save(S.dir);await S.done('nowa8');})();
