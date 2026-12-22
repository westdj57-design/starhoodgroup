(function(){
const IC={tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2.3 1.8 3.9 4 4.1v3.1c-1.5 0-2.9-.5-4-1.3V15a6 6 0 1 1-6-6h.5v3.2a2.9 2.9 0 1 0 2.4 2.8V3h3.1z"/></svg>',
instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/></svg>',
youtube:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.3v5.4l4.6-2.7L10 9.3z"/></svg>',
facebook:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M14 8.5V7c0-.9.5-1.5 1.5-1.5H17V2.5h-2.5C12 2.5 10.5 4.2 10.5 6.8v1.7H8v3h2.5V21.5H14v-10h2.6l.4-3H14z"/></svg>'};
IC.mail='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>';
IC.whatsapp='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.25.7-1.43 1.33-1.98 1.38-.53.05-1.02.24-3.43-.71-2.9-1.14-4.74-4.1-4.88-4.29-.14-.19-1.17-1.56-1.17-2.97s.74-2.11 1-2.4c.26-.29.57-.36.76-.36l.55.01c.18 0 .41-.07.64.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.45.12.62-.07.17-.19.71-.83.9-1.12.19-.29.38-.24.64-.14.26.1 1.66.78 1.95.93.29.14.48.21.55.33.07.12.07.69-.18 1.39z"/></svg>';
const NM={tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',facebook:'Facebook'};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const url=u=>{u=String(u||'').trim();return /^(https?:|mailto:|\/)/.test(u)?esc(u):''};
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
function md(t){let h='',list=false;String(t||'').split(/\n/).forEach(l=>{l=l.trim();
 if(/^[-•]\s+/.test(l)){if(!list){h+='<ul>';list=true}h+='<li>'+inline(l.replace(/^[-•]\s+/,''))+'</li>';return}
 if(list){h+='</ul>';list=false}
 if(!l)return; if(/^##\s+/.test(l)){h+='<h3>'+inline(l.replace(/^##\s+/,''))+'</h3>';return}
 h+='<p>'+inline(l)+'</p>'});if(list)h+='</ul>';return h}
const img=(src,cls,label)=>src?`<div class="${cls}"><img src="${url(src)}" alt="${esc(label)}" loading="lazy"></div>`:`<div class="${cls} ph">${esc(label)}</div>`;
const empty=t=>`<p class="empty">${t}</p>`;
function artists(list,el){el.innerHTML=list.map((a,k)=>{
 const ph=(a.photos||[]).filter(Boolean);
 const slides=ph.length?`<div class="slides">${ph.map((p,i)=>`<img src="${url(p)}" alt="${esc(a.name)}" class="${i?'':'on'}">`).join('')}</div>${ph.length>1?`<div class="dots">${ph.map((p,i)=>`<button class="${i?'':'on'}" aria-label="Photo ${i+1}"></button>`).join('')}</div>`:'<div style="height:18px"></div>'}`:`<div class="slides ph">${esc(a.name)} photo</div><div style="height:18px"></div>`;
 const soc=['tiktok','instagram','youtube','facebook'].filter(s=>url(a[s])).map(s=>`<a class="social-btn" href="${url(a[s])||'#'}" target="_blank" rel="noopener">${IC[s]}${NM[s]}</a>`).join('');
 const bk=BOOK.email||BOOK.whatsapp?`<div class="book-row">${BOOK.email?`<a class="book-btn" href="mailto:${esc(BOOK.email)}?subject=${encodeURIComponent('Booking request: '+a.name)}&body=${encodeURIComponent('Hello Star Hood Group,\n\nI would like to book '+a.name+'.\n\nEvent:\nDate:\nLocation:\n\nThank you.')}">${IC.mail}Book ${esc(a.name)}</a>`:''}${BOOK.whatsapp?`<a class="wa-btn" href="https://wa.me/${String(BOOK.whatsapp).replace(/\D/g,'')}?text=${encodeURIComponent('Hello Star Hood Group, I would like to book '+a.name+'.')}" target="_blank" rel="noopener" aria-label="Book ${esc(a.name)} on WhatsApp" title="WhatsApp">${IC.whatsapp}</a>`:''}</div>`:''; return `${k?'<div class="artist-sep"></div>':''}<div class="artist-feature"><div class="bio"><span class="eyebrow dark">Star Hood Group artist</span><h2>${esc(a.name)}</h2>${a.role?`<div class="role">${esc(a.role)}</div>`:''}${md(a.bio)}</div><div class="slider">${slides}<div class="social-grid">${soc}</div>${bk}</div></div>`}).join('')||empty('Artists coming soon.');
 el.querySelectorAll('.slider').forEach(sl=>{const s=[...sl.querySelectorAll('.slides img')],d=[...sl.querySelectorAll('.dots button')];if(s.length<2)return;let i=0,t;
  const go=n=>{s[i].classList.remove('on');d[i].classList.remove('on');i=n;s[i].classList.add('on');d[i].classList.add('on')};
  const run=()=>{clearInterval(t);t=setInterval(()=>go((i+1)%s.length),4000)};d.forEach((b,n)=>b.onclick=()=>{go(n);run()});run()})}
function books(list,el){el.innerHTML=list.length?'<div class="grid-3">'+list.map(b=>`<a class="book" href="${url(b.link)||'#'}"${b.link?' target="_blank" rel="noopener"':''}>${img(b.cover,'cover','Book cover')}<h3>${esc(b.title)}</h3><span>${esc(b.author)}</span>${b.description?`<p class="desc">${esc(b.description)}</p>`:''}</a>`).join('')+'</div>':empty('Books coming soon.')}
function music(list,el){el.innerHTML=list.length?'<div class="grid-3">'+list.map(m=>{const L=[['spotify','Spotify'],['apple','Apple Music'],['youtube','YouTube'],['audiomack','Audiomack'],['boomplay','Boomplay']].filter(x=>m[x[0]]).map(x=>`<a href="${url(m[x[0]])}" target="_blank" rel="noopener">${x[1]}</a>`).join('');
 return `<article class="release">${img(m.cover,'cover','Cover art')}<div class="body"><h3>${esc(m.title)}</h3><div class="meta">${esc([m.artist,m.year].filter(Boolean).join(' · '))}</div><div class="listen">${L}</div></div></article>`}).join('')+'</div>':empty('New music coming soon.')}
function shop(list,el){el.innerHTML=list.length?'<div class="grid-3">'+list.map(m=>`<article class="release">${img(m.cover,'cover','Cover art')}<div class="body"><h3>${esc(m.title)}</h3><div class="meta">${esc(m.artist)}</div><div class="price">${esc(m.price)}</div><a href="${url(m.buy)||'/contact.html'}" class="btn-pill buy"${m.buy?' target="_blank" rel="noopener"':''}>Buy now</a></div></article>`).join('')+'</div>':empty('Music for sale coming soon.')}
let BOOK={};
const R={'artists-list':['artists',artists],'books-list':['books',books],'music-list':['music',music],'shop-list':['shop',shop]};
const targets=Object.keys(R).filter(id=>document.getElementById(id));
if(targets.length)fetch('/data/site.json?t='+Date.now()).then(r=>r.json()).then(d=>{BOOK=d.booking||{};return d}).then(d=>targets.forEach(id=>R[id][1](d[R[id][0]]||[],document.getElementById(id)))).catch(()=>targets.forEach(id=>document.getElementById(id).innerHTML=empty('Could not load content.')));
const t=document.querySelector('.menu-toggle'),n=document.getElementById('main-nav');if(t)t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
