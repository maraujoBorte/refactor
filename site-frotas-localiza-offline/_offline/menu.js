// Menu simplificado da cópia offline. Não é código do site: só devolve a navegação do cabeçalho, que no site depende de JavaScript.
(function(){
  var s=document.currentScript, raiz=s.getAttribute('data-raiz')||'./';
  var MENUS=[{"rotulo": "Como funciona", "links": [{"texto": "Vantagens", "href": "vantagens-de-terceirizar.html"}, {"texto": "Sistemas de gestão", "href": "sistemas-de-gestao.html"}, {"texto": "Categorias de veículos", "href": "index.html#categorias"}, {"texto": "Como funciona (visão geral)", "href": "como-funciona.html"}]}, {"rotulo": "Conteúdo", "links": [{"texto": "Blog", "href": "blog.html"}, {"texto": "Sobre a Localiza", "href": "porque-a-localiza.html"}, {"texto": "Sustentabilidade", "href": "sustentabilidade.html"}]}, {"rotulo": "Área do cliente", "links": [{"texto": "MyFleet", "href": "https://frotas.localiza.com/novomyfleet/login"}, {"texto": "App meucarro", "href": "https://meucarro.localiza.com/"}, {"texto": "Perguntas frequentes", "href": "https://frotas.localiza.com/ajudaempresas"}]}, {"rotulo": "Fale conosco", "links": [{"texto": "0800 979 1010", "href": "tel:0800 979 1010"}]}];
  function absoluto(h){return /^(https?:|tel:|mailto:|#)/.test(h)}
  var aberto=null;
  function fechar(){ if(aberto){aberto.remove();aberto=null} }
  var botoes=document.querySelectorAll('[role="button"][aria-label^="Toggle"]');
  Array.prototype.forEach.call(botoes,function(b){
    var rotulo=(b.innerText||'').trim().toLowerCase();
    var m=MENUS.filter(function(x){return x.rotulo.toLowerCase()===rotulo})[0];
    if(!m) return;
    b.addEventListener('click',function(ev){ ev.stopPropagation(); var era=aberto&&aberto.__b===b; fechar(); if(era) return;
      var r=b.getBoundingClientRect(); var p=document.createElement('div'); p.__b=b; p.setAttribute('data-copia-offline','menu');
      p.style.cssText='position:fixed;left:'+Math.max(8,r.left)+'px;top:'+(r.bottom+8)+'px;z-index:2147483646;background:#fff;color:#12241B;border:1px solid #D5DDD8;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.18);padding:8px;min-width:240px;font:500 15px/1.3 Arial,sans-serif';
      m.links.forEach(function(l){ var a=document.createElement('a'); a.textContent=l.texto; a.href=absoluto(l.href)?l.href:raiz+l.href;
        a.style.cssText='display:block;padding:10px 12px;border-radius:8px;color:#12241B;text-decoration:none';
        a.onmouseenter=function(){a.style.background='#F3F7F4'}; a.onmouseleave=function(){a.style.background=''}; p.appendChild(a) });
      var n=document.createElement('div'); n.textContent='Menu simplificado da cópia offline'; n.style.cssText='padding:8px 12px 4px;font-size:12px;color:#5B6B63;border-top:1px solid #E4EAE6;margin-top:6px'; p.appendChild(n);
      p.addEventListener('click',function(e){e.stopPropagation()});
      document.body.appendChild(p); aberto=p; });
    b.addEventListener('keydown',function(ev){ if(ev.key==='Enter'||ev.key===' '){ev.preventDefault(); b.click()} });
  });
  document.addEventListener('click',fechar);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')fechar()});
  window.addEventListener('scroll',fechar,{passive:true});
})();
