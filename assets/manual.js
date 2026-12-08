(function(){
  var root=document.documentElement.getAttribute('data-root')||'';
  var input=document.getElementById('q'),list=document.getElementById('results'),index=null,sel=-1;
  function load(cb){if(index){cb();return;}fetch(root+'assets/search-index.json').then(function(r){return r.json();}).then(function(j){index=j;cb();});}
  function words(s){return s.toLowerCase().split(/[^a-z0-9$]+/).filter(Boolean);}
  function run(){
    var q=words(input.value);list.innerHTML='';sel=-1;if(!q.length){list.hidden=true;return;}
    var hits=[];
    index.forEach(function(e){
      var t=e.t.toLowerCase(),h=e.h.toLowerCase(),b=e.x.toLowerCase(),score=0,ok=true;
      q.forEach(function(w){var s=0;if(t.indexOf(w)>=0)s+=10;if(h.indexOf(w)>=0)s+=4;if(b.indexOf(w)>=0)s+=1;if(!s)ok=false;score+=s;});
      if(ok)hits.push([score,e]);
    });
    hits.sort(function(a,b){return b[0]-a[0];});
    hits.slice(0,12).forEach(function(p){var e=p[1],li=document.createElement('li'),a=document.createElement('a');a.href=root+e.u;a.textContent=e.t;var s=document.createElement('small');s.textContent=e.s;a.appendChild(s);li.appendChild(a);list.appendChild(li);});
    if(!hits.length){var li=document.createElement('li');li.innerHTML='<a>No results</a>';list.appendChild(li);}
    list.hidden=false;
  }
  if(input){
    input.addEventListener('input',function(){load(run);});
    input.addEventListener('focus',function(){load(function(){});});
    input.addEventListener('keydown',function(ev){
      var links=list.querySelectorAll('a[href]');
      if(ev.key==='ArrowDown'&&links.length){sel=Math.min(sel+1,links.length-1);}else if(ev.key==='ArrowUp'&&links.length){sel=Math.max(sel-1,0);}
      else if(ev.key==='Enter'&&links.length){location.href=links[Math.max(sel,0)].href;return;}else if(ev.key==='Escape'){list.hidden=true;return;}else{return;}
      ev.preventDefault();links.forEach(function(l,i){l.classList.toggle('sel',i===sel);});
    });
    document.addEventListener('click',function(ev){if(!ev.target.closest('.search'))list.hidden=true;});
    document.addEventListener('keydown',function(ev){if(ev.key==='/'&&document.activeElement!==input&&!/input|textarea/i.test(document.activeElement.tagName)){ev.preventDefault();input.focus();}});
  }
  var m=document.getElementById('menu');if(m){m.addEventListener('click',function(){document.body.classList.toggle('nav-open');});}
})();
