(function () {
  "use strict";
  var dialog, content, title, abort, trigger;
  function append(parent, tag, value) {
    var node = document.createElement(tag);
    if (value != null) node.textContent = value;
    parent.appendChild(node);
    return node;
  }
  function init() {
    dialog = append(document.body, "dialog");
    dialog.id = "smile-owner-progress";
    dialog.setAttribute("aria-labelledby","smile-owner-progress-title");
    var menu = append(dialog,"header");
    title = append(menu,"h2","案件の進行状況");
    title.id = "smile-owner-progress-title";
    title.tabIndex = -1;
    var close = append(menu,"button","閉じる");
    close.type = "button";
    close.onclick = function () { dialog.close(); };
    var jobs = append(dialog,"button","既存のAI依頼一覧を開く");
    jobs.type = "button";
    jobs.onclick = function () {
      var open = dialog.openExisting;
      dialog.restoreTrigger = false;
      dialog.close();
      open();
    };
    content = append(dialog,"section");
    content.setAttribute("aria-live","polite");
    dialog.addEventListener("close",function () {
      if (dialog.open) return;
      if (abort) abort.abort();
      content.replaceChildren();
      if (dialog.restoreTrigger && trigger && trigger.isConnected) trigger.focus();
    });
  }
  function showProjects(payload) {
    content.replaceChildren();
    if (!payload || payload.ok !== true) throw new Error("not ok");
    if (payload.state === "not_connected") {
      append(content,"p","案件の進捗データは未連携です。既存の依頼一覧は上のボタンから開けます。");
      return;
    }
    if (payload.state !== "recorded" || !Array.isArray(payload.projects)) throw new Error("invalid response");
    append(content,"p","確認記録に基づく進捗です。自動同期ではありません。");
    payload.projects.forEach(function (p) {
      var card=append(content,"article");
      append(card,"h3",p.name);
      append(card,"p",p.status || "状態未確認");
      var measured = Number.isInteger(p.total) && p.total>0 && Number.isInteger(p.completed) && p.completed>=0 && p.completed<=p.total;
      if (measured) {
        var label = Math.round(p.completed / p.total * 100) + "%（" + p.completed + "/" + p.total + "工程）";
        append(card,"p",(p.scope || "確認工程") + "： " + label);
        var bar=append(card,"progress");
        bar.max=p.total; bar.value=p.completed;
        bar.setAttribute("aria-label", p.name + " " + label);
      } else {
        append(card,"p","進捗率：未算出");
      }
      append(card,"p","確認済み： " + (p.done || "未確認"));
      append(card,"p","次の工程： " + (p.next || "未確認"));
      append(card,"p","止まっている理由： " + (p.blocker || "記録なし"));
      var time=p.checkedAt && new Date(p.checkedAt);
      append(card,"p","確認日時： " + (time && !isNaN(time) ? new Intl.DateTimeFormat("ja-JP",{
        timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"
      }).format(time) + " JST" : p.checkedDate ? p.checkedDate + "（時刻未記録）" : "未確認"));
    });
  }
  async function load(request) {
    var timedOut=false;
    var timer=setTimeout(function(){timedOut=true;request.abort();},8000);
    try {
      var response=await fetch("/api/owner-progress",{method:"GET",credentials:"same-origin",cache:"no-store",signal:request.signal});
      if (request.signal.aborted) return;
      if (response.status === 401 || response.status === 403) {
        content.textContent="案件の進捗を表示するには、オーナーとしてログインしてください。";
        return;
      }
      if (!response.ok) throw new Error("unavailable");
      var payload=await response.json();
      if (!request.signal.aborted) showProjects(payload);
    } catch (_) {
      if (abort === request && dialog.open && (!request.signal.aborted || timedOut))
        content.textContent="進捗を取得できませんでした。通信を確認して開き直してください。";
    } finally { clearTimeout(timer); }
  }
  window.SmileOwnerProgress={open:function(openExisting) {
    if (!dialog) init();
    if (dialog.open) return;
    trigger=document.activeElement;
    dialog.openExisting=openExisting;
    dialog.restoreTrigger=true;
    content.textContent="進捗を読み込んでいます…";
    dialog.showModal();
    title.focus();
    if (abort) abort.abort();
    abort=new AbortController();
    load(abort);
  }};
}());
