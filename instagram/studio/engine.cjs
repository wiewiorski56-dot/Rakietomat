const { chromium } = require('playwright'); const fs=require('fs');
const B='http://localhost:8765';
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
class Studio{
 async init(dir){this.dir=dir;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
  this.b=await chromium.launch();this.p=await this.b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
  await this.p.goto(B+'/_studio.html',{waitUntil:'networkidle'});await this.p.evaluate(()=>document.fonts.ready);
  this.f=0;this.ev=[];this.cap={t:'',s:'',f0:-99};this.Z={s:1,tx:0,ty:0};this.cardF0=null;this.cardOn=false;this.flash=0;this.ripple=null;}
 get fr(){return this.p.frame({name:'fr'})||this.p.frames()[1];}
 async go(url){await this.p.evaluate(u=>{const f=document.getElementById('fr');f.name='fr';f.src=u;},B+url);
  await this.p.waitForTimeout(300);await this.fr.waitForLoadState('networkidle');
  await this.fr.addStyleTag({content:'::-webkit-scrollbar{display:none}html{scrollbar-width:none;scroll-behavior:auto!important}html,body{overflow-x:hidden!important}.oferty td:nth-child(2),.oferty th:nth-child(2),.oferty td:nth-child(3),.oferty th:nth-child(3),.oferty td:nth-child(4),.oferty th:nth-child(4){display:none}'});
  await this.fr.evaluate(()=>document.fonts.ready);}
 caption(t,s=''){this.cap={t,s,f0:this.f};this.ev.push([this.f,'pop']);}
 async card(html){this.cardHtml=html;this.cardOn=true;this.cardF0=this.f;await this.p.evaluate(h=>{const c=document.getElementById('card');c.innerHTML=h;c.style.display='flex'},html);}
 async cardOff(){this.cardOn=false;await this.p.evaluate(()=>{document.getElementById('card').style.display='none'});}
 async shot(n=1){
  const k=Math.min(1,(this.f-this.cap.f0)/9),e=ease(k);
  const ck=this.cardOn?Math.min(1,(this.f-this.cardF0)/12):1;const cz=this.cardOn?Math.min(1,(this.f-this.cardF0)/80):0;
  await this.p.evaluate(([cap,e,Z,ck,fl,card,cz])=>{
   const c=document.querySelector('#cap .t');if(c.dataset.t!==cap.t){c.innerHTML=cap.t;c.dataset.t=cap.t;}
   const s=document.querySelector('#cap .s');s.style.display=cap.s?'block':'none';s.innerHTML=cap.s;
   const cp=document.getElementById('cap');cp.style.opacity=e;cp.style.transform=`translateY(${(1-e)*26}px) scale(${.92+.08*e})`;
   for(const id of ['stage','scr','phone']){const el=document.getElementById(id);el.scrollLeft=0;el.scrollTop=0;}document.scrollingElement.scrollTop=0;document.scrollingElement.scrollLeft=0;document.getElementById('phone').style.transform=`translate(${Z.tx}px,${Z.ty}px) scale(${Z.s})`;
   document.getElementById('flash').style.opacity=fl;
   if(card){document.getElementById('card').style.transform=`scale(${1+.05*cz})`;const kids=document.getElementById('card').children;for(let i=0;i<kids.length;i++){const kk=Math.max(0,Math.min(1,(ck*12-i*3)/9));const ee=1-Math.pow(1-kk,3);kids[i].style.opacity=ee;kids[i].style.transform=`translateY(${(1-ee)*30}px) scale(${.9+.1*ee})`;}}
  },[this.cap,e,this.Z,ck,this.flash,this.cardOn,cz]);
  if(this.ripple){const r=this.ripple;const t=(this.f-r.f0)/12;await this.fr.evaluate(([x,y,t])=>{let d=document.getElementById('__rp');if(!d){d=document.createElement('div');d.id='__rp';document.body.appendChild(d);}
    if(t>1){d.style.display='none';return;}d.style.cssText=`display:block;position:fixed;z-index:999999;left:${x}px;top:${y}px;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(239,59,74,${.45*(1-t)});border:3px solid rgba(239,59,74,${1-t});transform:scale(${.4+t*1.1});pointer-events:none`;},[r.x,r.y,t]);
    if(t>1)this.ripple=null;}
  const buf=await this.p.screenshot({type:'jpeg',quality:92});
  for(let i=0;i<n;i++){fs.writeFileSync(`${this.dir}/${String(this.f).padStart(5,'0')}.jpg`,buf);this.f++;}
  if(this.flash>0)this.flash=Math.max(0,this.flash-.25);}
 async hold(n){for(let i=0;i<n;i+=2)await this.shot(Math.min(2,n-i));}
 async scrollTo(y,frames=40){const y0=await this.fr.evaluate(()=>scrollY);for(let i=1;i<=frames;i++){const yy=y0+(y-y0)*ease(i/frames);await this.fr.evaluate(v=>scrollTo(0,v),yy);await this.shot(1);}}
 async scrollToEl(sel,offset=120,frames=40){const y=await this.fr.evaluate(([s,o])=>{const e=document.querySelector(s);return e.getBoundingClientRect().top+scrollY-o},[sel,offset]);await this.scrollTo(Math.max(0,y),frames);}
 async rect(sel,idx=0){return await this.fr.evaluate(([s,i])=>{const e=[...document.querySelectorAll(s)][i];const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}},[sel,idx]);}
 async rectText(sel,txt){return await this.fr.evaluate(([s,t])=>{const e=[...document.querySelectorAll(s)].find(x=>x.textContent.includes(t));const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}},[sel,txt]);}
 // zoom so that iframe point (x,y) appears at stage point (270,ty)
 async zoomTo(s,x,y,frames=24,ty=300){const px=9+x*.8,py=9+y*.8;const O={x:270,y:333},P={x:105+px,y:py};
  const T={tx:270-O.x-(P.x-O.x)*s,ty:ty-O.y-(P.y-O.y)*s};const Z0={...this.Z};this.ev.push([this.f,'whoosh']);
  for(let i=1;i<=frames;i++){const e=ease(i/frames);this.Z={s:Z0.s+(s-Z0.s)*e,tx:Z0.tx+(T.tx-Z0.tx)*e,ty:Z0.ty+(T.ty-Z0.ty)*e};await this.shot(1);}}
 async zoomOut(frames=20){await this.zoomTo(1,195,405,frames,333);this.Z={s:1,tx:0,ty:0};}
 async tap(r,click,holdF=10){const x=r.x+r.w/2,y=r.y+r.h/2;this.ripple={x,y,f0:this.f};this.ev.push([this.f,'tap']);await this.hold(6);if(click)await click();await this.hold(holdF);}
 async type(sel,text,fpc=3){const el=this.fr.locator(sel).first();for(const ch of text){await el.press(ch==' '?'Space':ch).catch(async()=>{await el.type(ch)});this.ev.push([this.f,'key']);await this.hold(fpc);}}
 async transition(fn){this.flash=.9;this.ev.push([this.f,'whoosh']);await fn();}
 async mark(sel,idx=0,color='#d4ec5e'){this.ev.push([this.f,'ding']);await this.fr.evaluate(([s,i,c])=>{const e=[...document.querySelectorAll(s)][i];e.style.transition='none';e.style.background=c;e.style.outline='3px solid #ef3b4a';e.style.outlineOffset='-3px';e.style.borderRadius='8px'},[sel,idx,color]);}
 async elRect(sel,txt,exact=false){return await this.fr.evaluate(([s,t,ex])=>{const e=[...document.querySelectorAll(s)].find(x=>ex?x.textContent.trim()===t:x.textContent.includes(t));e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}},[sel,txt,exact]);}
 async tapText(sel,txt,exact=false,holdF=10,click=true){const r=await this.rectNoScroll(sel,txt,exact);await this.tap(r,click?async()=>{await this.fr.evaluate(([s,t,ex])=>{[...document.querySelectorAll(s)].find(x=>ex?x.textContent.trim()===t:x.textContent.includes(t)).click()},[sel,txt,exact])}:null,holdF);}
 async rectNoScroll(sel,txt,exact=false){return await this.fr.evaluate(([s,t,ex])=>{const e=[...document.querySelectorAll(s)].find(x=>ex?x.textContent.trim()===t:x.textContent.includes(t));const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}},[sel,txt,exact]);}
 async scrollToText(sel,txt,offset=200,frames=30){const y=await this.fr.evaluate(([s,t,o])=>{const e=[...document.querySelectorAll(s)].find(x=>x.textContent.includes(t));return e.getBoundingClientRect().top+scrollY-o},[sel,txt,offset]);await this.scrollTo(Math.max(0,y),frames);}
 async typeInto(sel,idx,text,fpc=4){const el=this.fr.locator(sel).nth(idx);for(const ch of text){await el.press(ch===' '?'Space':ch).catch(async()=>{await el.pressSequentially(ch)});this.ev.push([this.f,'key']);await this.hold(fpc);}}
 async done(name){await this.b.close();fs.writeFileSync(this.dir+'/events.json',JSON.stringify({frames:this.f,ev:this.ev}));console.log(name,this.f,'frames',(this.f/30).toFixed(1)+'s');}
}
module.exports={Studio};
