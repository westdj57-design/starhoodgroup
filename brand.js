/* STAR HOOD GROUP — brand motion, decoration and "most watched" notifications */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Zither Organ's most-watched YouTube songs, one per section, in site order */
  var HITS = [
    {id:'NxgWa3fMClg', t:'NIBUTSE BYINSHI MANA', v:'1.3M'},
    {id:'5ae6x9cnNXo', t:'YESU WEE', v:'1M'},
    {id:'Vcj6gpt1jMA', t:'NDI OKAY', v:'744K'},
    {id:'SoJBQUait7Y', t:'UYU MWAKA', v:'318K'},
    {id:'RawUTw0bGaE', t:'UZATSINDA', v:'285K'},
    {id:'EuwwS8cJcU8', t:'BESTO', v:'237K'},
    {id:'E36HGiNVZWY', t:'UZABAZE', v:'236K'}
  ];
  var PAGES = {'/':0,'/index.html':0,'/about.html':0,'/books.html':1,'/artists.html':2,'/music.html':3,'/shop.html':4,'/team.html':5,'/contact.html':6};

  /* starfield in dark heroes */
  function stars(el, n){
    if(!el || el.querySelector('.stars')) return;
    var box = document.createElement('div'); box.className = 'stars'; box.setAttribute('aria-hidden','true');
    for(var i=0;i<n;i++){
      var s = document.createElement('i');
      s.style.left = (Math.random()*100)+'%'; s.style.top = (Math.random()*100)+'%';
      s.style.setProperty('--s', (5+Math.random()*11).toFixed(1)+'px');
      s.style.setProperty('--d', (3+Math.random()*4).toFixed(2)+'s');
      s.style.setProperty('--dl', (Math.random()*5).toFixed(2)+'s');
      s.style.setProperty('--o', (.35+Math.random()*.55).toFixed(2));
      box.appendChild(s);
    }
    var sh = document.createElement('span'); sh.className = 'shoot'; box.appendChild(sh);
    el.insertBefore(box, el.firstChild);
  }
  document.querySelectorAll('.home,.page-head,.cta,.site-footer').forEach(function(el){ stars(el, el.classList.contains('home') ? 26 : 12); });

  /* heading letter animation (restores the gold gradient when done) */
  function split(h){
    if(reduce || !h || h.dataset.split) return;
    h.dataset.split = 1;
    var txt = h.textContent, i = 0, html = '';
    txt.split(' ').forEach(function(word, wi){
      html += '<span class="w">';
      for(var c of word){ html += '<span class="ch" style="--i:'+(i++)+'">'+c.replace(/&/,'&amp;').replace(/</,'&lt;')+'</span>'; }
      html += '</span>' + (wi < txt.split(' ').length-1 ? ' ' : '');
    });
    var keep = h.style.cssText;
    h.classList.add('split'); h.style.color = '#ffd98a'; h.style.background = 'none'; h.style.webkitTextFillColor = '#ffd98a';
    h.setAttribute('aria-label', txt); h.innerHTML = html;
    setTimeout(function(){ h.textContent = txt; h.classList.remove('split'); h.style.cssText = keep; h.removeAttribute('aria-label'); }, i*38 + 900);
  }
  document.querySelectorAll('.page-head h1,.home h1').forEach(split);

  /* scroll reveal for content, including content rendered later by site.js */
  var SEL = 'main section.block h2, main section.block .section-head, main section.block p, .division, .artist-card, .release, .tile, .q, .ct-card, .promise, .help h2, main [class*="card"], main [class*="svc"], main [class*="grp"], main .cta, main .vm-card, main figure';
  var io = ('IntersectionObserver' in window) && !reduce ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ var el=e.target; el.classList.add('in'); io.unobserve(el); setTimeout(function(){ el.classList.remove('rv','in'); el.style.removeProperty('--rd'); }, 1300); } });
  }, {rootMargin:'0px 0px -8% 0px', threshold:.06}) : null;
  function scan(){
    if(!io) return;
    var n = 0;
    document.querySelectorAll(SEL).forEach(function(el){
      if(el.dataset.rv || el.closest('.page-head,#pay,#vp,.np,dialog,.hit') ) return;
      if(el.parentElement && el.parentElement.closest('[data-rv]')) return; /* animate outer block only */
      el.dataset.rv = 1; el.classList.add('rv');
      el.style.setProperty('--rd', ((n++ % 4) * 70) + 'ms');
      io.observe(el);
    });
  }
  scan();
  var t; new MutationObserver(function(){ clearTimeout(t); t = setTimeout(scan, 60); }).observe(document.body, {childList:true, subtree:true});
  /* safety: never leave anything hidden */
  setTimeout(function(){ document.querySelectorAll('.rv:not(.in)').forEach(function(el){ var r = el.getBoundingClientRect(); if(r.top < innerHeight){ el.classList.add('in'); setTimeout(function(){ el.classList.remove('rv','in'); }, 1300); } }); }, 2500);

  /* glow that follows the pointer on home tiles */
  document.querySelectorAll('.tile').forEach(function(tile){
    tile.addEventListener('pointermove', function(e){ var r = tile.getBoundingClientRect(); tile.style.setProperty('--mx', (e.clientX-r.left)+'px'); tile.style.setProperty('--my', (e.clientY-r.top)+'px'); });
  });

  /* "most watched" song notification for this section */
  var idx = PAGES[location.pathname.replace(/\/+$/,'/') ] ;
  if(idx === undefined && /\/$/.test(location.pathname)) idx = 0;
  if(idx === undefined) return;
  var h = HITS[idx], key = 'shg-hit-' + idx;
  try { if(sessionStorage.getItem(key)) return; } catch(e){}
  var rank = idx + 1;
  var label = rank === 1 ? 'Most watched song' : '#' + rank + ' most watched';
  var url = 'https://www.youtube.com/watch?v=' + h.id;
  var box = document.createElement('aside');
  box.className = 'hit'; box.setAttribute('role','status'); box.setAttribute('aria-label', label + ': ' + h.t);
  box.innerHTML = '<a class="th" href="'+url+'" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/'+h.id+'/mqdefault.jpg" alt="" loading="lazy"><span>#'+rank+'</span></a>'
    + '<div class="tx"><small>'+label+' · '+h.v+' views</small><strong>'+h.t+' — Zither Organ</strong>'
    + '<a href="'+url+'" target="_blank" rel="noopener"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z"/></svg>Watch it on YouTube</a></div>'
    + '<button class="x" aria-label="Close">&times;</button>';
  function close(){ box.classList.remove('show'); try{ sessionStorage.setItem(key, 1); }catch(e){} setTimeout(function(){ box.remove(); }, 700); }
  box.querySelector('.x').addEventListener('click', close);
  box.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ try{ sessionStorage.setItem(key, 1); }catch(e){} }); });
  setTimeout(function(){
    if(document.querySelector('.np')) document.body.classList.add('has-np');
    document.body.appendChild(box);
    void box.offsetWidth; setTimeout(function(){ box.classList.add('show'); }, 30);
    setTimeout(function(){ if(box.isConnected) box.classList.remove('show'); }, 16000);
  }, 3500);
})();
