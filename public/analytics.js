// public/analytics.js
//
// Vercel Web Analytics — 몇 명이 어느 화면을 봤는지 셉니다(익명).
// 결과는 Vercel 대시보드 → 프로젝트 → Analytics 에서 봅니다.
//
// Next 화면(/, /class, /login)은 app/layout.tsx 의 <Analytics/> 가 세고,
// 이 파일은 public/ 의 HTML 두 장(exhibition · studio-ai)을 셉니다.
//
// 전시장은 주소 뒤 #/g/<학생주소> 로 바뀌는데, Vercel 은 # 뒤를 보지 않아
// 그대로 두면 모든 전시장이 "로비" 하나로 묶입니다. 그래서 # 이 바뀔 때마다
// /exhibition/g/<학생주소> 라는 이름으로 직접 한 번씩 셉니다.
//
// 이 PC·교실 서버·오프라인(file:) 에서는 아무것도 하지 않습니다.
(function () {
  var host = location.hostname;
  if (location.protocol === "file:" || host === "localhost" ||
      /^(127\.|10\.|192\.168\.|211\.52\.)/.test(host)) return;

  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(Array.prototype.slice.call(arguments));
  };

  var base = location.pathname.replace(/\.html$/, "") || "/";
  var classView = new URLSearchParams(location.search).get("class") === "1";
  var last = "";

  function view() {
    var m = location.hash.replace(/^#/, "").match(/^\/g\/([\w-]+)/);
    var path, route;
    if (m) { path = base + "/g/" + m[1]; route = base + "/g/[handle]"; }
    else   { path = route = base + (classView ? "/class" : ""); }
    if (path === last) return;   // #/ 를 다시 눌러도 로비를 두 번 세지 않습니다
    last = path;
    window.va("pageview", { route: route, path: path });
  }

  var s = document.createElement("script");
  s.src = "/_vercel/insights/script.js";
  s.defer = true;
  s.dataset.sdkn = "@vercel/analytics";
  s.dataset.disableAutoTrack = "1";   // 위의 view() 가 직접 셉니다
  document.head.appendChild(s);

  view();
  window.addEventListener("hashchange", view);
})();
