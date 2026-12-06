// Synchronizacja filmu z głosem lektora: L(n) zaczyna linijkę n, przedłuża poprzednią scenę, jeśli głos jest dłuższy.
// Napisy (po 3-5 słów) rysowane w przeglądarce; wynik: <dir>/vo.json {starts:[klatki]} dla miksu audio.
const fs=require('fs');
module.exports=function(S,wordsFile,lead=6,gap=10){
  const L=JSON.parse(fs.readFileSync(wordsFile));const starts=[];const subs=[];
  const chunks=l=>{const out=[];let cur=[];for(const w of l.w){cur.push(w);const t=w[2];if(cur.length>=5||(cur.length>=3&&/[.,:?!…]$/.test(t))){out.push(cur);cur=[];}}if(cur.length)out.push(cur);return out;};
  const orig=S.shot.bind(S);let shown=null;
  S.shot=async function(n=1){for(let i=0;i<n;i++){const t=this.f;let txt='';for(const s of subs){if(t>=s.a&&t<s.b){txt=s.t;break;}}
    if(txt!==shown){shown=txt;await this.p.evaluate(x=>{let d=document.getElementById('__sub');if(!d){d=document.createElement('div');d.id='__sub';d.style.cssText='position:absolute;left:30px;right:30px;bottom:74px;z-index:7;text-align:center;pointer-events:none';document.body.appendChild(d);}
      d.innerHTML=x?'<span style="display:inline-block;background:rgba(22,18,26,.86);color:#fff;font:700 25px/1.25 Outfit,sans-serif;padding:9px 16px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.35)">'+x+'</span>':'';},txt);}
    await orig(1);}};
  const api={n:L.length,L:async n=>{if(n>1){const p=L[n-2];const need=Math.round(p.dur*30)+lead+gap;const el=S.f-starts[n-2];if(el<need)await S.hold(need-el);}
      const f0=S.f;starts[n-1]=f0;const l=L[n-1];
      for(const c of chunks(l)){subs.push({a:f0+lead+Math.round(c[0][0]*30)-2,b:f0+lead+Math.round(c[c.length-1][1]*30)+4,t:c.map(w=>w[2]).join(' ')});}
      for(let i=0;i<subs.length-1;i++)if(subs[i+1].a<subs[i].b)subs[i].b=subs[i+1].a;},
    end:async()=>{const n=L.length;const need=Math.round(L[n-1].dur*30)+lead+gap;const el=S.f-starts[n-1];if(el<need)await S.hold(need-el);},
    save:dir=>fs.writeFileSync(dir+"/vo.json",JSON.stringify({starts,lead}))};return api;
};
