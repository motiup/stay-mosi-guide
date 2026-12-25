/* =====================================================================
   스테이 모시 웰컴 가이드 · 방문/클릭 통계 (analytics.js)
   ---------------------------------------------------------------------
   ▶ 통계를 켜려면 아래 두 줄 중 "하나만" 고쳐서 ID를 넣으면 끝입니다.

       1) 구글 애널리틱스(GA4)  : GA4_ID  = "G-XXXXXXXXXX"
       2) GoatCounter (무료)    : GOATCOUNTER_CODE = "mycode"
          → https://mycode.goatcounter.com 로 방문 통계를 봅니다.

   ▶ 둘 다 비워 두면(기본값) 아무것도 전송하지 않고,
     콘솔 오류도 나지 않습니다. 사이트는 평소대로 동작합니다.
   ▶ ID를 넣으면 이 파일만 수정해서 저장(Commit)하면 1~2분 뒤부터 수집됩니다.
   ===================================================================== */

var GA4_ID = "";              // 예: "G-1A2B3C4D5E"
var GOATCOUNTER_CODE = "";    // 예: "staymosi"  (goatcounter.com 에서 만든 사이트 코드)

(function () {
  try {
    // ---------- 1) GA4 자동 로드 ----------
    if (GA4_ID) {
      var gs = document.createElement("script");
      gs.async = true;
      gs.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
      document.head.appendChild(gs);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", GA4_ID);
    }

    // ---------- 2) GoatCounter 자동 로드 ----------
    if (GOATCOUNTER_CODE) {
      window.goatcounter = window.goatcounter || {};
      var cs = document.createElement("script");
      cs.async = true;
      cs.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
      cs.src = "https://gc.zgo.at/count.js";
      document.head.appendChild(cs);
    }
  } catch (e) {}
})();

/* ---------------------------------------------------------------------
   공통 이벤트 기록 함수
   trackEvent("이벤트이름", { 키: 값, ... })
   - GA4가 켜져 있으면 gtag("event", 이름, 값들)로 보냅니다.
   - GoatCounter가 켜져 있으면 이벤트로 셉니다(예: map_click/naver).
   - 아무것도 안 켜져 있어도 조용히 넘어갑니다(오류 없음).
   --------------------------------------------------------------------- */
function trackEvent(name, params) {
  try {
    if (!name) return;

    var data = {};
    var k;
    if (params) {
      for (k in params) {
        if (Object.prototype.hasOwnProperty.call(params, k)) data[k] = params[k];
      }
    }
    var lang = (document.documentElement && document.documentElement.getAttribute("data-lang")) || "";
    if (lang && data.lang === undefined) data.lang = lang;

    // GA4
    if (GA4_ID && typeof window.gtag === "function") {
      window.gtag("event", name, data);
    }

    // GoatCounter (이벤트)
    if (GOATCOUNTER_CODE && window.goatcounter && typeof window.goatcounter.count === "function") {
      var suffix = "";
      if (name === "map_click" && data.map) suffix = "/" + data.map;
      else if (name === "filter_click" && data.filter) suffix = "/" + data.filter;
      else if (name === "lang_change" && data.to) suffix = "/" + data.to;
      var path = (name + suffix).replace(/\s+/g, "_");
      var title = name;
      if (data.place) title += " · " + data.place;
      else if (data.to) title += " · " + data.to;
      else if (data.filter) title += " · " + data.filter;
      window.goatcounter.count({ path: path, title: String(title).slice(0, 190), event: true });
    }
  } catch (e) {}
}

(function () {
  function closest(el, sel) {
    try { return el && el.closest ? el.closest(sel) : null; } catch (e) { return null; }
  }

  function currentLang() {
    return (document.documentElement && document.documentElement.getAttribute("data-lang")) ||
      (window.state && window.state.lang) || "";
  }

  function mapProvider(href) {
    var h = String(href || "");
    if (/naver\.(com|me)/i.test(h)) return "naver";
    if (/google\.[a-z.]+/i.test(h) || /maps\.google\./i.test(h)) return "google";
    return "";
  }

  function placeNameOf(card) {
    if (!card) return "";
    var lang = currentLang();
    var el = null;
    try { el = card.querySelector('.place-name .i18n[data-l="' + lang + '"]'); } catch (e) {}
    if (!el) el = card.querySelector(".place-name");
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }

  function guessCopyKind(btn) {
    var kind = btn.getAttribute("data-copy-kind") || "";
    if (kind) return kind;
    var v = btn.getAttribute("data-copy") || "";
    if (v.indexOf("@") !== -1) return "email";
    if (v.indexOf("31D99DK4") !== -1) return "wifi";
    if (v.indexOf("중앙대로") !== -1) return "address";
    return "other";
  }

  try {
    document.addEventListener("click", function (e) {
      try {
        var t = e && e.target;
        if (!t || !t.closest) return;

        // 1) 호스트 전화 (tel: 링크 클릭)
        var telA = closest(t, 'a[href^="tel:"]');
        if (telA) {
          trackEvent("tel_click", { source: "tel_link" });
          return;
        }

        // 2) 지도 버튼 클릭 (어느 장소 · naver / google)
        var a = closest(t, "a[href]");
        if (a) {
          var href = a.getAttribute("href") || "";
          var provider = mapProvider(href);
          if (provider) {
            var card = closest(a, ".place-card");
            if (card) {
              var idx = card.getAttribute("data-idx") || "";
              var cat = card.getAttribute("data-cat") || "";
              trackEvent("map_click", {
                place: placeNameOf(card),
                place_idx: idx,
                map: provider,
                category: cat
              });
            } else {
              trackEvent("map_click", {
                place: "stay_mosi_address",
                place_idx: "address",
                map: provider,
                category: "address"
              });
            }
            return;
          }
        }

        // 3) 복사 버튼 (주소 / 와이파이 / 이메일)
        var copyBtn = closest(t, '[data-action="copy"]');
        if (copyBtn) {
          var kind = guessCopyKind(copyBtn);
          if (kind === "address") trackEvent("copy_address", { source: "address_card" });
          else if (kind === "wifi") trackEvent("copy_wifi", { source: "wifi_card" });
          else if (kind === "email") trackEvent("copy_email", { source: "contact_card" });
          else trackEvent("copy_other", {});
          return;
        }

        // 4) 언어 변경
        var lopt = closest(t, ".lang-opt");
        if (lopt) {
          var to = lopt.getAttribute("data-lang") || "";
          var from = currentLang();
          if (to && to !== from) {
            trackEvent("lang_change", { lang: to, from_lang: from, to: to });
          }
          return;
        }

        // 5) 로컬 추천 필터
        var fbtn = closest(t, ".filter-btn");
        if (fbtn) {
          var raw = fbtn.getAttribute("data-cat") || "";
          var cur = (window.state && window.state.cat) || "";
          if (raw && raw !== cur) {
            var filter = raw === "spot" ? "night" : raw;
            trackEvent("filter_click", { filter: filter, category: raw });
          }
          return;
        }
      } catch (err) {}
    }, true);
  } catch (e) {}
})();
