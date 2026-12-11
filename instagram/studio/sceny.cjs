// Wspólne sceny do rolek z głosem: start, karta rakiety, ceny, parametry, dobieracz.
const C=require('./common.cjs');
const X={
 async start(S,dir,words,emo,big,sub){await S.init(dir);await S.p.evaluate(()=>{localStorage.setItem('zgodaCookies','nie');localStorage.setItem('zgodaCookiesData',String(Date.now()))});
   const V=require('./vo.cjs')(S,words,6,4);await V.L(1);await S.card(C.hook(emo,big,sub));await S.hold(20);return V;},
 async open(S,url,cap,sub,first=false){if(first){await S.cardOff();await S.go(url);S.flash=.9;S.ev.push([S.f,'whoosh']);}else await S.transition(async()=>{await S.go(url);});if(cap)S.caption(cap,sub||'');},
 async karta(S,url,cap,sub,hold=18,first=false){await X.open(S,url,cap,sub,first);await S.hold(4);
   const r=await S.rect('.produkt');await S.zoomTo(1.18,195,r.y+Math.min(r.h,360)/2,12,330);await S.hold(hold);await S.zoomOut(8);},
 async ceny(S,cap,sub,mark=true,hold=26){if(cap)S.caption(cap,sub||'');await S.scrollToEl('.oferty',70,22);const t=await S.rect('.oferty');
   await S.zoomTo(1.25,195,t.y+120,14,330);if(mark){await S.hold(8);await S.mark('.oferty tbody tr',0);}await S.hold(hold);await S.zoomOut(8);},
 async parametry(S,cap,sub,hold=30){if(cap)S.caption(cap,sub||'');await S.scrollToEl('.parametry',90,24);const p=await S.rect('.parametry');
   await S.zoomTo(1.28,195,p.y+p.h/2-20,16,330);await S.hold(hold);},
 async dobieracz(S,n=5){const groups=await S.fr.evaluate(()=>{const g=[...new Set([...document.querySelectorAll('.opcja')].map(o=>o.parentElement))];g.forEach((e,i)=>e.setAttribute('data-gr',i));return g.length});
   for(let i=0;i<Math.min(n,groups);i++){await S.fr.evaluate(i=>{const g=document.querySelector(`[data-gr="${i}"]`);const o=g.querySelectorAll('.opcja');(o[1]||o[0]).setAttribute('data-pick','1');g.scrollIntoView({block:'center'});},i);
     await S.hold(4);await S.tap(await S.rect('[data-pick="1"]'),async()=>{await S.fr.evaluate(()=>{const e=document.querySelector('[data-pick="1"]');e.click();e.removeAttribute('data-pick')})},6);}},
 async wyniki(S,cap,sub,hold=40){S.caption(cap,sub||'');S.ev.push([S.f,'ding']);await S.scrollToEl('#wyniki-dob',150,26);const w=await S.rect('#wyniki-dob');await S.zoomTo(1.25,195,w.y+150,16,330);await S.hold(hold);await S.zoomOut(8);},
 async koniec(S,V,name,tekst,glos=true){if(glos)await V.L(V.n);else await V.end();await S.transition(async()=>{await S.card(C.outro(tekst||'Link w bio 👆'));});if(glos)await V.end();await S.hold(glos?24:66);V.save(S.dir);await S.done(name);}
};
module.exports=X;
