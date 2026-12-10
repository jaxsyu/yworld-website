/** Inlined in <head>: theme before paint + after View Transition swap. */
export const themeInlineScript = `(function(){
  function apply(){
    var t='light';
    try{var s=localStorage.getItem('yw-theme');if(s==='dark'||s==='light')t=s;}catch(e){}
    document.documentElement.setAttribute('data-theme',t);
    var m=document.querySelector('meta[name="theme-color"]');
    if(m)m.content=t==='dark'?'#12110f':'#f6f4ef';
    var btn=document.getElementById('theme-toggle');
    if(btn){
      var dark=t==='dark';
      btn.textContent=dark?'\\u2600':'\\u263e';
      btn.setAttribute('aria-label',dark?(btn.getAttribute('data-label-light')||''):(btn.getAttribute('data-label-dark')||''));
    }
  }
  apply();
  document.addEventListener('astro:after-swap',apply);
})();`;

export const clientNavScript = `(function(){
  function bindThemeToggle(){
    var btn=document.getElementById('theme-toggle');
    if(!btn||btn.getAttribute('data-yw-bound')==='1')return;
    btn.setAttribute('data-yw-bound','1');
    btn.addEventListener('click',function(){
      var root=document.documentElement;
      var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
      root.setAttribute('data-theme',next);
      try{localStorage.setItem('yw-theme',next);}catch(e){}
      var m=document.querySelector('meta[name="theme-color"]');
      if(m)m.content=next==='dark'?'#12110f':'#f6f4ef';
      var dark=next==='dark';
      btn.textContent=dark?'\\u2600':'\\u263e';
      btn.setAttribute('aria-label',dark?(btn.getAttribute('data-label-light')||''):(btn.getAttribute('data-label-dark')||''));
    });
  }

  function initAppWindow(){
    var win=document.getElementById('app-window-demo');
    if(!win||win.getAttribute('data-yw-init')==='1')return;
    win.setAttribute('data-yw-init','1');
    var tb=[].slice.call(win.querySelectorAll('.tabs button'));
    var ps=[].slice.call(win.querySelectorAll('.pane'));
    var cur=0,tm;
    function show(n){
      cur=n;
      tb.forEach(function(x,k){x.setAttribute('aria-selected',k===n?'true':'false');});
      ps.forEach(function(p,k){p.classList.toggle('on',k===n);});
    }
    function stop(){if(tm){clearInterval(tm);tm=null;}}
    function start(){
      stop();
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      tm=setInterval(function(){show((cur+1)%tb.length);},5000);
    }
    tb.forEach(function(b,k){
      b.addEventListener('click',function(){show(k);start();});
    });
    win.addEventListener('mouseenter',stop);
    win.addEventListener('mouseleave',start);
    win.addEventListener('focusin',stop);
    win.addEventListener('focusout',start);
    start();
  }

  function onPage(){
    bindThemeToggle();
    initAppWindow();
  }

  document.addEventListener('astro:page-load',onPage);
  onPage();
})();`;