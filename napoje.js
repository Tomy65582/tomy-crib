(()=>{
const HASH='59f3084359067e47dde2cdd5d72de8013e6a444e8e6fbbc6f3132eb89bd0fa48';
// kresby: sklenice, tekutina, ozdoby
let n=0;
const ice=(x,y,r)=>`<rect x="${x}" y="${y}" width="15" height="15" rx="4" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-width="1.5" transform="rotate(${r} ${x+7} ${y+7})"/>`;
const straw=c=>`<path d="M54 80L70 14h16" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const slice=(x,y,o,i)=>`<circle cx="${x}" cy="${y}" r="13" fill="${o}"/><circle cx="${x}" cy="${y}" r="9.5" fill="${i}"/><path d="M${x-9} ${y}h18M${x} ${y-9}v18M${x-6} ${y-6}l12 12M${x+6} ${y-6}l-12 12" stroke="#fff" stroke-width="1.2"/>`;
const bub=(c='#fff')=>[[42,92,2.5],[58,80,1.8],[47,70,1.4],[62,96,2],[38,76,1.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".75"/>`).join('');
const glass=(d,c1,c2,top,inner='')=>{const i='nl'+(++n);return `<defs><clipPath id="${i}c"><path d="${d}"/></clipPath><linearGradient id="${i}g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><path d="${d}" fill="#eef6fb"/><g clip-path="url(#${i}c)"><rect y="${top}" width="100" height="120" fill="url(#${i}g)"/><ellipse cx="50" cy="${top}" rx="40" ry="3" fill="#fff" opacity=".4"/>${inner}</g><path d="${d}" fill="none" stroke="#35424f" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 ${top-8}L40 ${top+28}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`};
const TALL='M27 30h46l-6 80H33z', SHOT='M31 48h38l-6 56H37z', BASE='<path d="M38 99h24" stroke="#35424f" stroke-width="6" opacity=".25"/>';
const shot=(a,b,x='')=>glass(SHOT,a,b,60)+BASE+x;
const tall=(a,b,inner,front='',back='')=>back+glass(TALL,a,b,44,inner)+front;
const MENU={
'Shoty':[
['Vodka shot',shot('#eaf7ff','#b9dcf2',slice(68,48,'#7cb342','#d7ee9a'))],
['Captain Morgan shot',shot('#e8a14a','#8a4210',slice(68,48,'#f08c00','#ffc25c'))],
['Jagger orange shot',shot('#7a3416','#2a0f08',slice(68,48,'#f57c00','#ffb04d'))],
['Jaggerbomb',glass('M20 40h60l-8 70H28z','#ffd54a','#e89a00',66,'<path d="M38 56h24l-4 38H42z" fill="#3b160a" stroke="#fff" stroke-width="2"/>'+bub())+'<path d="M50 12v14M34 20l7 10M66 20l-7 10" stroke="#e89a00" stroke-width="4" stroke-linecap="round"/>']],
'Drinky':[
['Avanti',tall('#ff7a8a','#b3123b',ice(34,48,-12)+ice(52,56,18)+bub(),slice(72,32,'#d81b60','#ff8fb1'),straw('#222'))],
['Cuba Libre',tall('#8d3b17','#2e0f05',ice(33,47,10)+ice(52,52,-20)+ice(42,70,30)+bub('#e9b98f'),slice(29,32,'#5a9e2f','#cbe86b'),straw('#d32f2f'))],
['Malibu pineapple',tall('#fff3a0','#ffb300',ice(36,50,15)+ice(52,66,-15),'<path d="M14 44l22-8-2-20z" fill="#ffca28" stroke="#c67c00" stroke-width="2"/><path d="M34 17l-10-12M34 17V2M34 17l12-10" stroke="#388e3c" stroke-width="4" stroke-linecap="round"/>',straw('#26a69a'))],
['Vodka džus',tall('#ffc13b','#f4640a',ice(34,49,-10)+ice(50,62,22),slice(72,32,'#ef6c00','#ffb74d'),straw('#1e88e5'))]],
'Pivo':[
['Pivo','<path d="M70 50h9q9 0 9 10v20q0 10-9 10h-9" fill="none" stroke="#35424f" stroke-width="6"/>'+glass('M24 32h48v78H24z','#ffcd2e','#d17f00',40,bub()+'<path d="M36 50v52M48 50v52M60 50v52" stroke="#fff" stroke-width="3" opacity=".3"/>')+'<path d="M22 38c-10-10 2-22 13-17 4-14 24-13 27-1 12-5 22 10 10 18-6 5-10-2-14 4-5 7-12 2-16 0-8 4-14 2-20-4z" fill="#fffdf4" stroke="#35424f" stroke-width="2.5"/>']],
'Nealko':[
['Křídla','<rect x="31" y="16" width="38" height="94" rx="9" fill="#1f57c3" stroke="#35424f" stroke-width="2.5"/><path d="M31 27h38M31 100h38" stroke="#cfd8e3" stroke-width="5"/><path d="M50 62q-14-20-30-14 6 5 4 9 8-1 8 6 8-2 18 7 10-9 18-7 0-7 8-6-2-4 4-9-16-6-30 14z" fill="#fff" stroke="#35424f" stroke-width="1.5"/><path d="M39 34v60" stroke="#fff" stroke-width="4" opacity=".35"/>'],
['Voda',tall('#d6f1ff','#7cc6ee',ice(34,48,-14)+ice(52,54,16)+ice(43,72,35)+bub(),slice(72,32,'#fbc02d','#fff176'))]]};
const css=`#nl-btn{position:fixed;right:14px;bottom:calc(90px + env(safe-area-inset-bottom));z-index:9998;background:#fff;color:#14181f;border:2px solid #14181f;border-radius:99px;padding:12px 18px;font:700 15px system-ui;box-shadow:0 4px 0 #14181f}
#nl{position:fixed;inset:0;z-index:9999;background:#fff;color:#14181f;font:16px system-ui;overflow:auto;padding:calc(16px + env(safe-area-inset-top)) 16px 40px}
#nl[hidden]{display:none}#nl>div{max-width:560px;margin:auto}
#nl h1{font-size:34px;margin:12px 0 4px}#nl h2{font-size:22px;margin:28px 0 10px;border-bottom:3px solid #14181f;padding-bottom:4px}
#nl ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:16px}
#nl li{display:flex;flex-direction:column;border:2px solid #14181f;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 5px 0 #14181f;text-align:center;font-weight:700}
#nl svg{display:block;width:100%;height:150px;padding:12px 0;box-sizing:border-box;background:#f2f6fa}
#nl li span{display:grid;place-items:center;flex:1;min-height:44px;padding:4px 8px;border-top:2px solid #14181f}
#nl input,#nl button{font:inherit;padding:12px;border:2px solid #14181f;border-radius:8px;background:#fff;color:#14181f}
#nl .x{float:right}#nl form{display:grid;gap:10px;margin-top:40px}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.body.insertAdjacentHTML('beforeend','<button id="nl-btn" type="button">🍹 Nápojový lístek</button><div id="nl" hidden></div>');
const box=document.getElementById('nl');
const show=html=>{box.innerHTML='<div><button type="button" class="x">Zavřít</button>'+html+'</div>';box.querySelector('.x').onclick=()=>box.hidden=true;box.hidden=false};
const menu=()=>show('<h1>Nápojový lístek</h1><p>Všechno zadarmo. Alkohol jen od 18 let.</p>'+Object.entries(MENU).map(([k,v])=>'<h2>'+k+'</h2><ul>'+v.map(([name,pic])=>'<li><svg viewBox="0 0 100 120" aria-hidden="true">'+pic+'</svg><span>'+name+'</span></li>').join('')+'</ul>').join(''));
document.getElementById('nl-btn').onclick=()=>{
show('<form><h1>Zadej heslo</h1><input type="password" aria-label="Heslo" required><button>Otevřít lístek</button><p role="alert"></p></form>');
box.querySelector('form').onsubmit=async e=>{e.preventDefault();
const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(e.target.querySelector('input').value));
const h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
if(h===HASH)menu();else e.target.querySelector('p').textContent='Špatné heslo.'}};
})();
