(()=>{document.body.insertAdjacentHTML("beforeend","<style>\n#niar-vote{box-sizing:border-box;width:min(calc(100% - 28px),425px);max-width:none;max-height:calc(100% - 28px);padding:0;border:1px solid #ebcbb8;border-radius:27px;overflow:auto;background:#fffcf4;color:#422329;box-shadow:0 24px 90px #29071165;text-align:center;font-family:system-ui,sans-serif}\n#niar-vote::backdrop{background:#32101bc4;backdrop-filter:blur(4px)}\n#niar-vote[open]{animation:niar-vote-in .28s cubic-bezier(.2,.8,.2,1) both}\n#niar-vote-shell{position:relative;padding:clamp(17px,5vw,29px);min-height:0}\n#niar-vote-shell:before{content:\"\";position:absolute;inset:7px;pointer-events:none;border:1px solid #eadac7;border-radius:20px}\n#niar-vote-close{position:absolute;top:14px;right:14px;height:44px;width:44px;padding:0;background:#f6eadf;color:#672b38;font:400 25px/1 system-ui;z-index:1}\n#niar-vote-close:hover{background:#ecd8ca}\n.niar-vote-mark{display:grid;place-items:center;margin:0 auto 9px;width:43px;height:43px;border-radius:50%;background:#f7e7df;color:#a2344b;font:25px/1 Georgia}\n#niar-vote-title{margin:0 32px;color:#5c2432;font:italic normal clamp(27px,7vw,38px)/1.13 Georgia,serif;letter-spacing:-.035em}\n.niar-vote-options{display:grid;gap:8px;margin:18px 0 0}\n.niar-vote-options button{display:block;width:100%;min-height:44px;padding:9px 12px;background:#923047;color:#fffaf0;border:1px solid transparent;border-radius:12px;font:650 clamp(12px,3.5vw,14px)/1.25 system-ui,sans-serif}\n.niar-vote-options button:not(:disabled):hover{background:#762236}\n.niar-vote-options button:disabled{opacity:1;cursor:default;transform:none}\n.niar-vote-emoji{white-space:nowrap;font-family:Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif}\n#niar-vote-reaction{display:grid;place-items:center;min-height:min(30vh,220px);padding:12px 0 2px;isolation:isolate}\n#niar-vote-reaction[hidden]{display:none}\n#niar-vote-reaction svg{width:min(64vw,262px,42vh);height:auto;display:block;overflow:visible;filter:drop-shadow(0 14px 19px #9d315953);animation:niar-vote-heart .53s cubic-bezier(.15,.75,.28,1.35) both}\n@keyframes niar-vote-in{from{opacity:0;transform:translateY(9px) scale(.98)}to{opacity:1;transform:none}}\n@keyframes niar-vote-heart{from{opacity:0;transform:scale(.18) rotate(-10deg)}to{opacity:1;transform:none}}\n@media(prefers-reduced-motion:reduce){#niar-vote[open],#niar-vote-reaction svg{animation:none}}\n</style>\n<dialog id=\"niar-vote\" lang=\"pt-BR\" aria-labelledby=\"niar-vote-title\">\n  <div id=\"niar-vote-shell\">\n    <button id=\"niar-vote-close\" type=\"button\" aria-label=\"Close\" autofocus>×</button>\n    <div id=\"niar-vote-question\">\n      <span class=\"niar-vote-mark\" aria-hidden=\"true\">♥</span>\n      <h2 id=\"niar-vote-title\">Am I amazing or not?</h2>\n      <div class=\"niar-vote-options\">\n        <button type=\"button\">Definitely <span class=\"niar-vote-emoji\" aria-hidden=\"true\">💖✨</span></button>\n        <button type=\"button\">You're a model, Wellyson!!! <span class=\"niar-vote-emoji\" aria-hidden=\"true\">💖✨</span></button>\n        <button type=\"button\">You're the most handsome guy in the world!!! <span class=\"niar-vote-emoji\" aria-hidden=\"true\">💖✨</span></button>\n        <button type=\"button\" disabled>None of the above <span class=\"niar-vote-emoji\" aria-hidden=\"true\">💖✨</span></button>\n      </div>\n    </div>\n    <div id=\"niar-vote-reaction\" role=\"img\" aria-label=\"Giant heart\" hidden>\n      <svg viewBox=\"0 0 160 150\" aria-hidden=\"true\" focusable=\"false\">\n        <defs><linearGradient id=\"niar-vote-pink\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#f17589\"/><stop offset=\".58\" stop-color=\"#c54260\"/><stop offset=\"1\" stop-color=\"#9c2f49\"/></linearGradient></defs>\n        <path d=\"M80 142C71 135 10 95 6 60-1 7 55-8 80 28c25-36 81-21 74 32-4 35-65 75-74 82Z\" fill=\"url(#niar-vote-pink)\"/>\n        <path d=\"M19 52c-1-17 12-28 23-30\" fill=\"none\" stroke=\"#ffbec9\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".77\"/>\n      </svg>\n    </div>\n  </div>\n</dialog>\n");
(()=>{
  const dialog=document.getElementById('niar-vote');
  const close=document.getElementById('niar-vote-close');
  const question=document.getElementById('niar-vote-question');
  const reaction=document.getElementById('niar-vote-reaction');
  let remaining=8000, visibleSince=0, timeout;
  const countVisible=()=>{
    clearTimeout(timeout);
    if(visibleSince){remaining-=performance.now()-visibleSince;visibleSince=0;}
    if(document.hidden)return;
    visibleSince=performance.now();
    timeout=setTimeout(()=>{
      if(document.hidden){countVisible();return;}
      document.removeEventListener('visibilitychange',countVisible);
      dialog.showModal();
    },Math.max(0,remaining)+1);
  };
  document.addEventListener('visibilitychange',countVisible);
  countVisible();
  close.addEventListener('click',()=>dialog.close());
  question.querySelectorAll('button:not(:disabled)').forEach(button=>{
    button.addEventListener('click',()=>{
      reaction.hidden=false;
      dialog.removeAttribute('aria-labelledby');
      dialog.setAttribute('aria-label','Giant heart');
      close.focus();
      question.hidden=true;
    });
  });
})();
})();
