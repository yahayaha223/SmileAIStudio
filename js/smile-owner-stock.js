(() => {
  'use strict';
  const t=document.getElementById('stock-study-template'), button=document.getElementById('btn-home-stock-study');
  if (!t || !button) return;
  let dialog,body,abort;
  function element(parent,tag,value){const n=document.createElement(tag);if(value)n.textContent=value;parent.append(n);return n;}
  button.addEventListener('click',async () => {
    if(!dialog){
      dialog=element(document.body,'dialog');dialog.id='smile-owner-stock';
      const heading=element(dialog,'h2','株の学習記録');heading.id='smile-owner-stock-title';dialog.setAttribute('aria-labelledby',heading.id);
      const close=element(dialog,'button','閉じる');close.type='button';close.addEventListener('click',()=>dialog.close());
      body=element(dialog,'div');body.setAttribute('aria-live','polite');
      dialog.addEventListener('close',()=>{abort?.abort();body.replaceChildren();button.focus();});
    }
    if(dialog.open)return;
    body.replaceChildren();
    const status=element(body,'p','学習記録を確認しています…');
    dialog.showModal();
    const controller=new AbortController();abort=controller;
    try{
      const section=t.content.cloneNode(true);
      await window.SmileStockPreview(section,controller.signal);
      if(!controller.signal.aborted&&dialog.open)body.replaceChildren(section);
    }catch{if(!controller.signal.aborted)status.textContent='学習記録を表示できません。本人のログインと接続を確認してください。';}
  });
})();