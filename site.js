(()=>{
  'use strict';
  const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
  const root=document.documentElement, zh=()=>root.lang==='zh-CN', dark=()=>root.dataset.theme==='dark';
  const save=(k,v)=>{try{localStorage.setItem('lyu-'+k,v)}catch{}};
  function labels(){
    $('#theme').setAttribute('aria-label',zh()?(dark()?'切换浅色模式':'切换深色模式'):(dark()?'Use light theme':'Use dark theme'));
    $('#theme').title=$('#theme').getAttribute('aria-label');
    $('#menu').setAttribute('aria-label',zh()?'导航菜单':'Menu');
    $('#nav').setAttribute('aria-label',zh()?'栏目':'Sections');
    $('.filters')?.setAttribute('aria-label',zh()?'筛选投稿论文':'Filter submissions');
    $('#figure-open').setAttribute('aria-label',zh()?'放大 VERPO 示意图':'Enlarge VERPO figure');
    $$('[data-close]').forEach(b=>b.setAttribute('aria-label',zh()?'关闭':'Close'));
    document.title=zh()?'闾诚宇 · Chengyu Lyu | 同济大学':'Chengyu Lyu · 闾诚宇 | Tongji University';
  }
  const menu=$('#menu'),nav=$('#nav');
  function toggle(on){menu.setAttribute('aria-expanded',String(on));nav.classList.toggle('open',on)}
  menu.onclick=()=>toggle(!nav.classList.contains('open'));
  document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
  const sections=$$('main section');
  function current(){
    let active=sections[0];
    for(const s of sections)if(s.getBoundingClientRect().top<=125)active=s;
    if(scrollY>0 && innerHeight+scrollY>=root.scrollHeight-2){
      // Several links can scroll to the same position at the bottom of a tall screen.
      const target=sections.find(s=>'#'+s.id===location.hash);
      active=target && target.getBoundingClientRect().top>=$('.top').getBoundingClientRect().bottom-1
        ? target : sections[sections.length-1];
    }
    for(const a of $$('#nav a'))if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  }
  addEventListener('scroll',current,{passive:true});addEventListener('resize',current);addEventListener('load',current);
  addEventListener('hashchange',current);
  $('#language').onclick=()=>{
    const elem=sections.find(s=>s.getBoundingClientRect().bottom>90),y=elem?.getBoundingClientRect().top;
    root.lang=zh()?'en':'zh-CN';save('lang',root.lang);labels();
    if(elem&&scrollY>90)scrollBy({top:elem.getBoundingClientRect().top-y,behavior:'instant'});
    current();
  };
  $('#theme').onclick=()=>{root.dataset.theme=dark()?'light':'dark';save('theme',root.dataset.theme);labels()};
  labels();current();
  for(const b of $$('[data-filter]'))b.onclick=()=>{
    $$('[data-filter]').forEach(f=>f.setAttribute('aria-pressed',String(f===b)));
    for(const group of $$('.venue-group'))group.hidden=b.dataset.filter!=='all'&&group.dataset.group!==b.dataset.filter;
    current();
  };
  for(const dlg of $$('dialog')){
    $('#'+dlg.id+'-open').onclick=()=>{$('#notice').textContent='';dlg.showModal()};
    dlg.querySelector('[data-close]').onclick=()=>dlg.close();
    dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
  }
  $('#copy').onclick=async()=>{
    const t=$('#citation');
    let ok=false;
    try{await navigator.clipboard.writeText(t.textContent);ok=true}
    catch{let range=document.createRange();range.selectNodeContents(t);const s=window.getSelection();s.removeAllRanges();s.addRange(range);try{ok=document.execCommand('copy')}catch{}if(ok)s.removeAllRanges()}
    $('#notice').textContent=ok?(zh()?'已复制':'Copied'):(zh()?'请手动复制选中文字':'Copy the selected text manually');
  };
})();
