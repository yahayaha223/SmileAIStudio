'use strict';
{
 const f=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2,minimumFractionDigits:0});
 const jp=(n,s='円')=>(n>0?'+':'')+f.format(n)+s;
 const pct=n=>f.format(Math.round(n*10)/10)+'%';
 const date=d=>d.slice(5).replace('-','/');
 const ns='http://www.w3.org/2000/svg';
 const svg=(tag,attrs,txt)=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(txt)el.textContent=txt;return el;};
 const yPad=14;
 function graph(scope,id,points,{lo,hi,fmt},secondary=[]){
  const root=scope.querySelector(id);
  if(!points.length)return;
  const x=i=>58+i*278/Math.max(1,points.length-1)+(points.length===1?139:0);
  const y=v=>yPad+(hi-v)*104/Math.max(hi-lo,1);
  for(const v of new Set([lo,0,hi].filter(v=>v>=lo&&v<=hi))){
   root.append(svg('line',{x1:58,x2:337,y1:y(v),y2:y(v),class:'study-gridline'}));
   root.append(svg('text',{x:52,y:y(v)+3,'text-anchor':'end',class:'study-axis'},fmt(v)));
  }
  function draw(rows,cls,addLabels){let prev=null;
  rows.forEach(({day,value},i)=>{
   if(value===null){prev=null;return;}
   if(prev)root.append(svg('line',{x1:prev.x,x2:x(i),y1:prev.y,y2:y(value),class:'study-line'+cls}));
   root.append(svg('circle',{cx:x(i),cy:y(value),r:4,class:'study-point'+cls}));
   if(addLabels&&(i===0||i===points.length-1||points.length<=5))root.append(svg('text',{x:x(i),y:139,'text-anchor':'middle',class:'study-axis'},day));
   prev={x:x(i),y:y(value)};
  });}
  draw(points,'',true);draw(secondary,' secondary',false);
 }
 async function show(root,signal){
  const $=s=>root.querySelector(s);
  const r=await fetch('/api/stock-study',{cache:'no-store',credentials:'same-origin',signal});
  if(!r.ok)throw Error();
  const d=await r.json(), rows=d.rows;
  const judged=rows.filter(x=>Number.isInteger(x.wins)&&Number.isInteger(x.losses)&&x.wins+x.losses>0);
  const trades=judged.reduce((n,x)=>n+x.wins+x.losses,0),wins=judged.reduce((n,x)=>n+x.wins,0);
  const last=rows.filter(x=>Number.isFinite(x.balance)).at(-1);
  const diff=x=>Math.round((x.balance-d.startingBalance)*100)/100;
  $('#stock-status').textContent=d.source+' '+date(d.asOfDay)+'まで。'+judged.length+' / '+d.plannedDays+' 営業日を記録。';
  if(trades)$('#stock-hit').textContent=pct(wins/trades*100)+'（'+wins+'勝'+(trades-wins)+'敗・'+trades+'件）';
  if(last)$('#stock-profit').textContent=jp(diff(last));
  const pp=rows.map(x=>({day:date(x.day),value:judged.includes(x)?x.wins/(x.wins+x.losses)*100:null}));
  const lp=rows.map(x=>({day:date(x.day),value:Number.isFinite(x.balance)?diff(x):null}));
  const small=d.comparison??{}, smallRows=Array.isArray(small.rows)?small.rows:[];
  const daySet=[...new Set([...rows,...smallRows].map(x=>x.day))].sort();
  const compareDays=d.sharedBaseline?.day?daySet.filter(day=>day>=d.sharedBaseline.day):daySet;
  const toReturn=(list,b)=>compareDays.map(day=>{const row=list.find(x=>x.day===day);return {day:date(day),value:Number.isFinite(row?.balance)&&b>0?(row.balance/b-1)*100:null};});
  const p1=toReturn(rows,d.sharedBaseline?.main??d.startingBalance),p2=toReturn(smallRows,d.sharedBaseline?.small??small.startingBalance);
  const ranges=[0,...[...p1,...p2].map(x=>x.value).filter(Number.isFinite)];
  $('#stock-small-status').textContent=smallRows.some(x=>Number.isFinite(x.balance))?'記録あり':small.state==='notStarted'?'未開始・成績なし':'未取得';
  $('#stock-small-rules').textContent=small.assumption??'売買条件は未取得です。';
  const number=(n,v='未取得')=>Number.isFinite(n)?n:v;
  for(const x of [...smallRows].reverse()){
   const li=document.createElement('li'), confirmed=Number.isFinite(x.balance);
   li.textContent=date(x.day)+'：'+(confirmed?number(x.wins)+'勝 / '+number(x.losses)+'敗 / 引分 '+number(x.ties)+' / 見送り '+number(x.skipped)+' ／ 仮想損益 '+(Number.isFinite(x.net)?jp(x.net):'未取得')+' ／ 残高 '+f.format(x.balance)+'円 ／ 最大下落 '+(Number.isFinite(x.drawdown)?pct(x.drawdown):'未取得'):x.state==='pending'?'判定待ち':'未取得')+(typeof x.skipReason==='string'?' ／ '+x.skipReason:'');
   $('#stock-small-rows').append(li);
  }
  graph(root,'#stock-comparison-chart',p1,{lo:Math.min(...ranges),hi:Math.max(...ranges),fmt:pct},p2);
  const net=lp.map(x=>x.value).filter(Number.isFinite);
  graph(root,'#stock-hitrate-chart',pp,{lo:0,hi:100,fmt:pct});
  graph(root,'#stock-profit-chart',lp,{lo:Math.min(0,...net),hi:Math.max(0,...net),fmt:n=>f.format(n)});
  for(const x of [...rows].reverse()){
   const li=document.createElement('li'), a=document.createElement('a'), span=document.createElement('span');
   a.textContent=date(x.day)+' の記録';
   span.textContent=(judged.includes(x)?x.wins+'勝'+x.losses+'敗（'+pct(x.wins/(x.wins+x.losses)*100)+'）':x.state==='pending'?'判定待ち':'未取得')+' ／ 仮想損益 '+(Number.isFinite(x.net)?jp(x.net):'未取得')+' ／ 累計 '+(Number.isFinite(x.balance)?jp(diff(x)):'未取得');
   li.append(a,span);$('#stock-rows').append(li);
  }
 }
 window.SmileStockPreview = show;
}
