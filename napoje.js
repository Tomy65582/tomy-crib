(()=>{
const HASH='59f3084359067e47dde2cdd5d72de8013e6a444e8e6fbbc6f3132eb89bd0fa48';
// [název, typ sklenice, barva]
const MENU={
'Shoty':[['Vodka shot','s','#dbeefa'],['Captain Morgan shot','s','#b8651b'],['Jagger orange shot','s','#d9720f'],['Jaggerbomb','b','#7a3b12']],
'Drinky':[['Avanti','d','#e0475b'],['Cuba Libre','d','#6b2d14'],['Malibu pineapple','d','#ffc93c'],['Vodka džus','d','#ff9419']],
'Pivo':[['Pivo','p','#f2ab00']],
'Nealko':[['Křídla','c','#1f57c3'],['Voda','d','#a8dcf5']]};
const SHAPE={
s:c=>`<path d="M20 26h24l-4 30H24z" fill="${c}"/><path d="M17 14h30l-6 44H23z"/>`,
d:c=>`<path d="M19 22h26l-4 34H23z" fill="${c}"/><path d="M16 12h32l-5 46H21zM38 24l8-20"/>`,
b:c=>`<path d="M16 34h32l-3 22H19z" fill="${c}"/><path d="M14 22h36l-5 36H19zM25 6h14l-3 24h-8z"/>`,
p:c=>`<path d="M16 22h26v34H16z" fill="${c}"/><path d="M14 16h30v42H14zM44 25h8v22h-8"/><path d="M14 18q5-14 14-6 12-8 16 6z" fill="#fff"/>`,
c:c=>`<rect x="20" y="8" width="24" height="50" rx="5" fill="${c}"/><path d="M20 18h24M24 36l8-6 8 6" stroke="#fff"/>`};
const css=`#nl-btn{position:fixed;right:14px;bottom:calc(90px + env(safe-area-inset-bottom));z-index:9998;background:#fff;color:#14181f;border:2px solid #14181f;border-radius:99px;padding:12px 18px;font:700 15px system-ui;box-shadow:0 4px 0 #14181f}
#nl{position:fixed;inset:0;z-index:9999;background:#fff;color:#14181f;font:16px system-ui;overflow:auto;padding:calc(16px + env(safe-area-inset-top)) 16px 40px}
#nl[hidden]{display:none}#nl>div{max-width:560px;margin:auto}
#nl h1{font-size:34px;margin:12px 0 4px}#nl h2{font-size:22px;margin:28px 0 10px;border-bottom:3px solid #14181f;padding-bottom:4px}
#nl ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}
#nl li{text-align:center;font-weight:600}#nl svg{width:84px;height:84px;display:block;margin:0 auto 6px;fill:none;stroke:#14181f;stroke-width:2.5;stroke-linejoin:round}
#nl small{display:block;color:#14803c;font-weight:700}
#nl input,#nl button{font:inherit;padding:12px;border:2px solid #14181f;border-radius:8px;background:#fff;color:#14181f}
#nl .x{float:right}#nl form{display:grid;gap:10px;margin-top:40px}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.body.insertAdjacentHTML('beforeend','<button id="nl-btn" type="button">🍹 Nápojový lístek</button><div id="nl" hidden></div>');
const box=document.getElementById('nl');
const show=html=>{box.innerHTML='<div><button type="button" class="x">Zavřít</button>'+html+'</div>';box.querySelector('.x').onclick=()=>box.hidden=true;box.hidden=false};
const menu=()=>show('<h1>Nápojový lístek</h1><p>Všechno zadarmo. Alkohol jen od 18 let.</p>'+Object.entries(MENU).map(([k,v])=>'<h2>'+k+'</h2><ul>'+v.map(([n,t,c])=>'<li><svg viewBox="0 0 64 64" aria-hidden="true">'+SHAPE[t](c)+'</svg>'+n+'<small>Zdarma</small></li>').join('')+'</ul>').join(''));
document.getElementById('nl-btn').onclick=()=>{
show('<form><h1>Zadej heslo</h1><input type="password" aria-label="Heslo" required><button>Otevřít lístek</button><p role="alert"></p></form>');
box.querySelector('form').onsubmit=async e=>{e.preventDefault();
const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(e.target.querySelector('input').value));
const h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
if(h===HASH)menu();else e.target.querySelector('p').textContent='Špatné heslo.'}};
})();
