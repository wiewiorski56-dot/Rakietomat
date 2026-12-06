const LOGO='<div class="logo"><img src="/_logo.png"></div>';
module.exports={
 hook:(emo,big,sub)=>`<div class="emo">${emo}</div><div class="big">${big}</div>`+(sub?`<div class="sub">${sub}</div>`:''),
 brand:(big,sub)=>`${LOGO}<div class="big">${big}</div>`+(sub?`<div class="sub">${sub}</div>`:''),
 outro:(sub)=>`${LOGO}<div class="big">Sprawdź,<br><b>zanim kupisz</b></div><div class="url">rakietomat.pl</div><div class="sub">${sub||'Link w bio 👆'}</div>`};
