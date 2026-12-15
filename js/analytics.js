/**
 * The Chronicle Express — Analytics Readiness Module
 * Maintains a GA4/GTM-compatible window.dataLayer, persists recent events in
 * sessionStorage across page navigations, tracks scroll depth & declarative clicks,
 * and exposes a lightweight toggleable inspector drawer.
 */
(function () {
  window.dataLayer = window.dataLayer || [];
  var STORAGE_KEY = "chronicle_analytics_events_v1";

  function readHistory() {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function writeHistory(list) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-40)));
    } catch (e) {
      /* ignore storage quota errors */
    }
  }

  function getPageMeta() {
    var body = document.body;
    return {
      page_type: (body && body.dataset.pageType) || "unknown",
      page_section: (body && body.dataset.pageSection) || "general",
      page_path: window.location.pathname.split("/").pop() || "index.html",
      page_title: document.title
    };
  }

  function track(eventName, params) {
    var payload = Object.assign(
      {
        event: eventName,
        timestamp: new Date().toISOString()
      },
      getPageMeta(),
      params || {}
    );

    window.dataLayer.push(payload);

    var history = readHistory();
    history.push(payload);
    writeHistory(history);
    renderInspector();
    return payload;
  }

  /* Declarative Click Tracking via data-analytics-event */
  document.addEventListener("click", function (evt) {
    var target = evt.target.closest("[data-analytics-event]");
    if (!target) return;

    var eventName = target.dataset.analyticsEvent;
    var details = {};
    if (target.dataset.analyticsLabel) details.label = target.dataset.analyticsLabel;
    if (target.dataset.analyticsCategory) details.category = target.dataset.analyticsCategory;
    if (target.dataset.analyticsPosition) details.position = target.dataset.analyticsPosition;
    if (target.dataset.articleId) details.article_id = target.dataset.articleId;

    track(eventName, details);
  });

  /* Scroll Depth Tracking (25%, 50%, 75%, 100%) on Article & Long Pages */
  var firedMilestones = {};
  window.addEventListener(
    "scroll",
    function () {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 150) return;
      var pct = Math.min(100, Math.round((window.scrollY / docHeight) * 100));
      [25, 50, 75, 100].forEach(function (mark) {
        if (pct >= mark && !firedMilestones[mark]) {
          firedMilestones[mark] = true;
          track("scroll_depth", { depth_percent: mark });
        }
      });
    },
    { passive: true }
  );

  /* Lightweight Toggleable Inspector Widget */
  function renderInspector() {
    var countEl = document.getElementById("analytics-count");
    var logEl = document.getElementById("analytics-log");
    var history = readHistory();
    if (countEl) countEl.textContent = history.length;
    if (!logEl) return;

    logEl.innerHTML = history
      .slice()
      .reverse()
      .slice(0, 15)
      .map(function (ev) {
        var meta = [];
        if (ev.page_section) meta.push("sec:" + ev.page_section);
        if (ev.article_id) meta.push("id:" + ev.article_id);
        if (ev.label) meta.push(ev.label);
        if (ev.depth_percent) meta.push(ev.depth_percent + "%");
        if (ev.query) meta.push("q:" + ev.query);
        return (
          '<div class="analytics-event-row">' +
          '<span class="analytics-event-name">' +
          escapeHtml(ev.event) +
          "</span> " +
          "<span>" +
          escapeHtml(meta.join(" | ")) +
          "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mountInspector() {
    var wrapper = document.createElement("div");
    wrapper.className = "analytics-inspector";
    wrapper.innerHTML =
      '<div class="analytics-drawer" id="analytics-drawer" aria-hidden="true">' +
      '  <div class="analytics-drawer-head">' +
      '    <span>dataLayer Event Stream</span>' +
      '    <button type="button" id="analytics-clear" style="background:none;border:none;color:#9ca3af;cursor:pointer;font-size:0.72rem;">Clear</button>' +
      "  </div>" +
      '  <div class="analytics-log" id="analytics-log"></div>' +
      "</div>" +
      '<button type="button" class="analytics-toggle" id="analytics-toggle" aria-expanded="false">' +
      '  Analytics (<span id="analytics-count">0</span>)' +
      "</button>";

    document.body.appendChild(wrapper);

    var toggleBtn = document.getElementById("analytics-toggle");
    var drawer = document.getElementById("analytics-drawer");
    var clearBtn = document.getElementById("analytics-clear");

    toggleBtn.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
    });

    clearBtn.addEventListener("click", function () {
      writeHistory([]);
      renderInspector();
    });

    renderInspector();
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountInspector();
    var params = new URLSearchParams(window.location.search);
    var extra = {};
    if (params.get("id")) extra.article_id = params.get("id");
    if (params.get("q")) extra.query = params.get("q");
    track("page_view", extra);
  });

  window.ChronicleAnalytics = {
    track: track,
    getEvents: readHistory
  };
})();
