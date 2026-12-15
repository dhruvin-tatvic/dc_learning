/**
 * The Chronicle Express — Main Application Interactions
 * Handles navigation state, breaking ticker, story rendering, bookmarks,
 * section filters, article detail view, live search, newsletter, and forms.
 */
(function () {
  var BOOKMARK_KEY = "chronicle_saved_ids_v1";
  var POLL_KEY = "chronicle_poll_vote_v1";
  var COMMENTS_KEY = "chronicle_comments_v1";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    var toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  /* Bookmarks / Reading List */
  function getBookmarks() {
    try {
      return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function setBookmarks(ids) {
    try {
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(ids));
    } catch (e) {
      /* ignore */
    }
    updateSavedBadge();
  }

  function isSaved(id) {
    return getBookmarks().indexOf(id) !== -1;
  }

  function toggleBookmark(id) {
    var list = getBookmarks();
    var idx = list.indexOf(id);
    var savedNow;
    if (idx === -1) {
      list.push(id);
      savedNow = true;
      showToast("Saved to your reading list");
    } else {
      list.splice(idx, 1);
      savedNow = false;
      showToast("Removed from reading list");
    }
    setBookmarks(list);
    if (window.ChronicleAnalytics) {
      window.ChronicleAnalytics.track("bookmark_toggle", {
        article_id: id,
        label: savedNow ? "saved" : "removed"
      });
    }
    return savedNow;
  }

  function updateSavedBadge() {
    var count = getBookmarks().length;
    document.querySelectorAll("[data-saved-count]").forEach(function (el) {
      el.textContent = count;
    });
  }

  /* Lightweight Inline SVG Thumbnail Generator (zero external image weight) */
  function renderThumbSvg(article) {
    var c1 = (article.palette && article.palette[0]) || "#1e293b";
    var c2 = (article.palette && article.palette[1]) || "#c8102e";
    var cat = (article.category || "NEWS").toUpperCase();
    return (
      '<div class="thumb-box">' +
      '  <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
      escapeHtml(article.title) +
      '">' +
      '    <defs><linearGradient id="g-' +
      escapeHtml(article.id) +
      '" x1="0" y1="0" x2="1" y2="1">' +
      '      <stop offset="0%" stop-color="' +
      c1 +
      '"/>' +
      '      <stop offset="100%" stop-color="' +
      c2 +
      '"/>' +
      "    </linearGradient></defs>" +
      '    <rect width="320" height="200" fill="url(#g-' +
      escapeHtml(article.id) +
      ')"/>' +
      '    <circle cx="270" cy="40" r="54" fill="rgba(255,255,255,0.08)"/>' +
      '    <rect x="20" y="136" width="120" height="6" rx="3" fill="rgba(255,255,255,0.45)"/>' +
      '    <rect x="20" y="150" width="80" height="5" rx="2" fill="rgba(255,255,255,0.28)"/>' +
      "  </svg>" +
      '  <span class="thumb-label">' +
      escapeHtml(article.subtopic || cat) +
      "</span>" +
      "</div>"
    );
  }

  function articleUrl(id) {
    return "article.html?id=" + encodeURIComponent(id);
  }

  function renderStoryCard(article, positionLabel) {
    var saved = isSaved(article.id);
    return (
      '<article class="story-card">' +
      '  <a href="' +
      articleUrl(article.id) +
      '" data-analytics-event="article_click" data-article-id="' +
      escapeHtml(article.id) +
      '" data-analytics-category="' +
      escapeHtml(article.category) +
      '" data-analytics-position="' +
      escapeHtml(positionLabel || "grid") +
      '">' +
      renderThumbSvg(article) +
      '    <h3 class="story-card-title">' +
      escapeHtml(article.title) +
      "</h3>" +
      "  </a>" +
      '  <p class="story-card-excerpt">' +
      escapeHtml(article.deck) +
      "</p>" +
      '  <div class="card-footer">' +
      '    <div class="story-meta"><span>' +
      escapeHtml(article.date) +
      "</span><span>&bull;</span><span>" +
      escapeHtml(article.readTime) +
      "</span></div>" +
      '    <button type="button" class="bookmark-btn ' +
      (saved ? "saved" : "") +
      '" data-bookmark-id="' +
      escapeHtml(article.id) +
      '">' +
      (saved ? "Saved" : "Save") +
      "</button>" +
      "  </div>" +
      "</article>"
    );
  }

  /* Header Navigation & Date */
  function initShell() {
    var dateEl = document.getElementById("header-date");
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    }

    var toggle = document.getElementById("nav-toggle");
    var navLinks = document.getElementById("nav-links");
    if (toggle && navLinks) {
      toggle.addEventListener("click", function () {
        var open = navLinks.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }

    /* Global delegate for bookmark buttons */
    document.addEventListener("click", function (evt) {
      var btn = evt.target.closest("[data-bookmark-id]");
      if (!btn) return;
      var id = btn.dataset.bookmarkId;
      var nowSaved = toggleBookmark(id);
      document.querySelectorAll('[data-bookmark-id="' + id + '"]').forEach(function (b) {
        b.classList.toggle("saved", nowSaved);
        b.textContent = nowSaved ? "Saved" : "Save";
      });
      if (document.body.dataset.pageType === "search") {
        renderSavedList();
      }
    });

    /* Newsletter form in footer or sidebar */
    document.querySelectorAll("[data-newsletter-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var emailInput = form.querySelector('input[type="email"]');
        var feedback = form.querySelector(".form-feedback");
        var email = (emailInput && emailInput.value.trim()) || "";
        if (!email || email.indexOf("@") === -1) {
          if (feedback) {
            feedback.className = "form-feedback error";
            feedback.textContent = "Please enter a valid email address.";
          }
          return;
        }
        if (feedback) {
          feedback.className = "form-feedback success";
          feedback.textContent = "Subscribed " + email + " to the Morning Brief.";
        }
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("newsletter_signup", {
            label: form.dataset.newsletterForm || "footer"
          });
        }
        form.reset();
      });
    });

    updateSavedBadge();
  }

  /* Breaking News Ticker */
  function initTicker() {
    var linkEl = document.getElementById("breaking-link");
    var prevBtn = document.getElementById("breaking-prev");
    var nextBtn = document.getElementById("breaking-next");
    if (!linkEl || !window.CHRONICLE_DATA) return;

    var items = window.CHRONICLE_DATA.breakingNews;
    var index = 0;

    function show(i) {
      index = (i + items.length) % items.length;
      var item = items[index];
      linkEl.textContent = item.text;
      linkEl.href = articleUrl(item.id);
      linkEl.dataset.articleId = item.id;
    }

    show(0);
    if (prevBtn) prevBtn.addEventListener("click", function () { show(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { show(index + 1); });
  }

  /* Home Page Hydration */
  function initHomePage() {
    if (!window.CHRONICLE_DATA) return;
    var articles = window.CHRONICLE_DATA.articles;

    var leadBox = document.getElementById("home-lead-story");
    if (leadBox) {
      var lead = articles[0];
      leadBox.innerHTML =
        '<div class="lead-story-grid">' +
        '  <div>' +
        '    <span class="story-kicker">Top Story &bull; ' +
        escapeHtml(lead.subtopic) +
        "</span>" +
        '    <h2 class="lead-headline"><a href="' +
        articleUrl(lead.id) +
        '" data-analytics-event="article_click" data-article-id="' +
        escapeHtml(lead.id) +
        '" data-analytics-position="home_hero">' +
        escapeHtml(lead.title) +
        "</a></h2>" +
        '    <p class="lead-summary">' +
        escapeHtml(lead.deck) +
        "</p>" +
        '    <div class="story-meta"><span>By ' +
        escapeHtml(lead.author) +
        "</span><span>&bull;</span><span>" +
        escapeHtml(lead.date) +
        "</span><span>&bull;</span><span>" +
        escapeHtml(lead.readTime) +
        "</span></div>" +
        "  </div>" +
        '  <a href="' +
        articleUrl(lead.id) +
        '" data-analytics-event="article_click" data-article-id="' +
        escapeHtml(lead.id) +
        '" data-analytics-position="home_hero_thumb">' +
        renderThumbSvg(lead) +
        "  </a>" +
        "</div>";
    }

    var latestGrid = document.getElementById("home-latest-grid");
    if (latestGrid) {
      var secondary = articles.filter(function (a) {
        return a.id !== "ind-101" && (a.category === "india" || a.category === "business");
      }).slice(0, 4);
      latestGrid.innerHTML = secondary
        .map(function (a, idx) {
          return renderStoryCard(a, "home_latest_" + (idx + 1));
        })
        .join("");
    }

    var explainedGrid = document.getElementById("home-explained-grid");
    if (explainedGrid) {
      var explained = articles.filter(function (a) { return a.category === "explained"; }).slice(0, 3);
      explainedGrid.innerHTML = explained
        .map(function (a, idx) {
          return renderStoryCard(a, "home_explained_" + (idx + 1));
        })
        .join("");
    }

    var opinionGrid = document.getElementById("home-opinion-grid");
    if (opinionGrid) {
      var opinions = articles.filter(function (a) { return a.category === "opinion"; }).slice(0, 3);
      opinionGrid.innerHTML = opinions
        .map(function (a, idx) {
          return renderStoryCard(a, "home_opinion_" + (idx + 1));
        })
        .join("");
    }

    renderMostRead("most-read-list");
    initPollWidget("home-poll-widget");
  }

  function renderMostRead(targetId) {
    var listEl = document.getElementById(targetId);
    if (!listEl || !window.CHRONICLE_DATA) return;
    var ranked = window.CHRONICLE_DATA.articles
      .filter(function (a) { return typeof a.mostReadRank === "number"; })
      .sort(function (a, b) { return a.mostReadRank - b.mostReadRank; });
    listEl.innerHTML = ranked
      .map(function (a) {
        return (
          '<li><a href="' +
          articleUrl(a.id) +
          '" data-analytics-event="article_click" data-article-id="' +
          escapeHtml(a.id) +
          '" data-analytics-position="most_read">' +
          escapeHtml(a.title) +
          "</a></li>"
        );
      })
      .join("");
  }

  /* Section Pages (India, Business, Explained, Opinion) */
  function initSectionPage() {
    var category = document.body.dataset.pageSection;
    var container = document.getElementById("section-articles-grid");
    if (!container || !window.CHRONICLE_DATA) return;

    var allCategoryArticles = window.CHRONICLE_DATA.articles.filter(function (a) {
      return a.category === category;
    });

    var activeTopic = "All";
    var sortSelect = document.getElementById("section-sort");
    var tabsContainer = document.getElementById("section-filter-tabs");

    if (tabsContainer) {
      var topics = ["All"];
      allCategoryArticles.forEach(function (a) {
        if (a.subtopic && topics.indexOf(a.subtopic) === -1) topics.push(a.subtopic);
      });
      tabsContainer.innerHTML = topics
        .map(function (t) {
          return (
            '<button type="button" class="filter-tab ' +
            (t === "All" ? "active" : "") +
            '" data-topic="' +
            escapeHtml(t) +
            '">' +
            escapeHtml(t) +
            "</button>"
          );
        })
        .join("");

      tabsContainer.addEventListener("click", function (evt) {
        var btn = evt.target.closest("[data-topic]");
        if (!btn) return;
        activeTopic = btn.dataset.topic;
        tabsContainer.querySelectorAll(".filter-tab").forEach(function (b) {
          b.classList.toggle("active", b.dataset.topic === activeTopic);
        });
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("filter_select", {
            category: category,
            label: activeTopic
          });
        }
        renderList();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", renderList);
    }

    function renderList() {
      var filtered = allCategoryArticles.filter(function (a) {
        return activeTopic === "All" || a.subtopic === activeTopic;
      });
      if (sortSelect && sortSelect.value === "quick") {
        filtered = filtered.slice().sort(function (a, b) {
          return parseInt(a.readTime, 10) - parseInt(b.readTime, 10);
        });
      }
      container.innerHTML = filtered
        .map(function (a, idx) {
          return renderStoryCard(a, category + "_grid_" + (idx + 1));
        })
        .join("");
    }

    /* Business market strip if present */
    var marketStrip = document.getElementById("market-strip");
    if (marketStrip && window.CHRONICLE_DATA.markets) {
      marketStrip.innerHTML = window.CHRONICLE_DATA.markets
        .map(function (m) {
          return (
            '<div class="market-card">' +
            '  <div class="market-name">' +
            escapeHtml(m.name) +
            "</div>" +
            '  <div class="market-val">' +
            escapeHtml(m.value) +
            "</div>" +
            '  <div class="market-chg ' +
            escapeHtml(m.direction) +
            '">' +
            escapeHtml(m.change) +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    renderList();
    renderMostRead("most-read-list");
  }

  /* Article Reader Page */
  function initArticlePage() {
    if (!window.CHRONICLE_DATA) return;
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || window.CHRONICLE_DATA.articles[0].id;
    var article =
      window.CHRONICLE_DATA.articles.find(function (a) {
        return a.id === id;
      }) || window.CHRONICLE_DATA.articles[0];

    document.title = article.title + " — The Chronicle Express";

    var breadcrumbCat = document.getElementById("article-breadcrumb-cat");
    if (breadcrumbCat) {
      breadcrumbCat.textContent = article.category.toUpperCase();
      breadcrumbCat.href = article.category + ".html";
    }

    setText("article-kicker", article.category.toUpperCase() + " • " + article.subtopic);
    setText("article-headline", article.title);
    setText("article-deck", article.deck);
    setText("article-byline", "By " + article.author + " (" + article.role + ") • " + article.date + " • " + article.readTime);

    var thumbContainer = document.getElementById("article-hero-thumb");
    if (thumbContainer) thumbContainer.innerHTML = renderThumbSvg(article);

    var takeawaysList = document.getElementById("article-takeaways-list");
    if (takeawaysList && article.takeaways) {
      takeawaysList.innerHTML = article.takeaways
        .map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; })
        .join("");
    }

    var bodyEl = document.getElementById("article-body");
    if (bodyEl) {
      bodyEl.innerHTML = article.body
        .map(function (p) { return "<p>" + escapeHtml(p) + "</p>"; })
        .join("");
    }

    /* Bookmark button on article toolbar */
    var saveBtn = document.getElementById("article-bookmark-btn");
    if (saveBtn) {
      saveBtn.dataset.bookmarkId = article.id;
      var saved = isSaved(article.id);
      saveBtn.classList.toggle("saved", saved);
      saveBtn.textContent = saved ? "Saved" : "Save";
    }

    /* Font size controls */
    var fontSize = 1.08;
    var incBtn = document.getElementById("font-inc");
    var decBtn = document.getElementById("font-dec");
    if (incBtn && bodyEl) {
      incBtn.addEventListener("click", function () {
        fontSize = Math.min(1.36, +(fontSize + 0.08).toFixed(2));
        bodyEl.style.fontSize = fontSize + "rem";
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("engagement_action", { label: "font_increase", article_id: article.id });
        }
      });
    }
    if (decBtn && bodyEl) {
      decBtn.addEventListener("click", function () {
        fontSize = Math.max(0.92, +(fontSize - 0.08).toFixed(2));
        bodyEl.style.fontSize = fontSize + "rem";
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("engagement_action", { label: "font_decrease", article_id: article.id });
        }
      });
    }

    /* Share / Copy Link */
    var shareBtn = document.getElementById("share-link-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).catch(function () {});
        }
        showToast("Article link copied");
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("share_click", {
            article_id: article.id,
            label: "copy_link"
          });
        }
      });
    }

    /* Reading progress bar */
    var progressBar = document.getElementById("reading-progress");
    if (progressBar) {
      window.addEventListener(
        "scroll",
        function () {
          var docH = document.documentElement.scrollHeight - window.innerHeight;
          var pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
          progressBar.style.width = pct + "%";
        },
        { passive: true }
      );
    }

    /* Related articles */
    var relatedGrid = document.getElementById("related-articles-grid");
    if (relatedGrid) {
      var related = window.CHRONICLE_DATA.articles
        .filter(function (a) { return a.id !== article.id; })
        .sort(function (a, b) {
          return (b.category === article.category ? 1 : 0) - (a.category === article.category ? 1 : 0);
        })
        .slice(0, 2);
      relatedGrid.innerHTML = related
        .map(function (a, idx) { return renderStoryCard(a, "related_" + (idx + 1)); })
        .join("");
    }

    renderMostRead("most-read-list");
    initCommentsWidget(article.id);
    initPollWidget("article-poll-widget");
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  /* Reader Poll Widget */
  function initPollWidget(containerId) {
    var box = document.getElementById(containerId);
    if (!box || !window.CHRONICLE_DATA) return;
    var poll = window.CHRONICLE_DATA.polls;
    var votedId = null;
    try {
      votedId = localStorage.getItem(POLL_KEY);
    } catch (e) {}

    function render() {
      var total = poll.options.reduce(function (sum, o) {
        return sum + o.votes + (votedId === o.id ? 1 : 0);
      }, 0);

      box.innerHTML =
        '<h3 style="margin:0 0 10px;font-family:var(--font-serif);font-size:1.05rem;">Reader Poll</h3>' +
        '<p style="margin:0 0 12px;font-size:0.92rem;font-weight:600;">' +
        escapeHtml(poll.defaultQuestion) +
        "</p>" +
        poll.options
          .map(function (o) {
            var count = o.votes + (votedId === o.id ? 1 : 0);
            var pct = total ? Math.round((count / total) * 100) : 0;
            return (
              '<button type="button" class="poll-option" data-poll-opt="' +
              escapeHtml(o.id) +
              '">' +
              "<span>" +
              escapeHtml(o.label) +
              (votedId === o.id ? " &check;" : "") +
              "</span>" +
              (votedId ? "<strong>" + pct + "%</strong>" : "") +
              "</button>"
            );
          })
          .join("") +
        (votedId
          ? '<div style="font-size:0.78rem;color:var(--text-muted);">' + total + " total responses recorded.</div>"
          : "");
    }

    box.addEventListener("click", function (evt) {
      var btn = evt.target.closest("[data-poll-opt]");
      if (!btn) return;
      votedId = btn.dataset.pollOpt;
      try {
        localStorage.setItem(POLL_KEY, votedId);
      } catch (e) {}
      if (window.ChronicleAnalytics) {
        window.ChronicleAnalytics.track("engagement_action", { label: "poll_vote:" + votedId });
      }
      render();
    });

    render();
  }

  /* Article Comments Widget */
  function initCommentsWidget(articleId) {
    var form = document.getElementById("comment-form");
    var listEl = document.getElementById("comments-list");
    if (!form || !listEl) return;

    function loadComments() {
      try {
        var all = JSON.parse(localStorage.getItem(COMMENTS_KEY) || "{}");
        return all[articleId] || [];
      } catch (e) {
        return [];
      }
    }

    function saveComment(entry) {
      try {
        var all = JSON.parse(localStorage.getItem(COMMENTS_KEY) || "{}");
        all[articleId] = (all[articleId] || []).concat([entry]);
        localStorage.setItem(COMMENTS_KEY, JSON.stringify(all));
      } catch (e) {}
    }

    function renderComments() {
      var items = loadComments();
      if (items.length === 0) {
        listEl.innerHTML = '<p style="font-size:0.88rem;color:var(--text-muted);margin:10px 0 0;">Be the first reader to add a perspective on this report.</p>';
        return;
      }
      listEl.innerHTML = items
        .map(function (c) {
          return (
            '<div class="comment-item">' +
            '  <div style="font-size:0.8rem;font-weight:700;">' +
            escapeHtml(c.name) +
            ' <span style="font-weight:400;color:var(--text-muted);">&bull; ' +
            escapeHtml(c.time) +
            "</span></div>" +
            '  <p style="margin:5px 0 0;font-size:0.9rem;">' +
            escapeHtml(c.text) +
            "</p>" +
            "</div>"
          );
        })
        .join("");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameInput = document.getElementById("comment-name");
      var textInput = document.getElementById("comment-text");
      var name = (nameInput.value || "").trim();
      var text = (textInput.value || "").trim();
      if (!name || !text) return;

      saveComment({
        name: name,
        text: text,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
      if (window.ChronicleAnalytics) {
        window.ChronicleAnalytics.track("engagement_action", {
          label: "comment_submit",
          article_id: articleId
        });
      }
      form.reset();
      showToast("Comment posted");
      renderComments();
    });

    renderComments();
  }

  /* Search & Saved Stories Page */
  function renderSavedList() {
    var savedGrid = document.getElementById("saved-articles-grid");
    if (!savedGrid || !window.CHRONICLE_DATA) return;
    var ids = getBookmarks();
    var items = window.CHRONICLE_DATA.articles.filter(function (a) {
      return ids.indexOf(a.id) !== -1;
    });
    if (items.length === 0) {
      savedGrid.innerHTML = '<p style="color:var(--text-muted);">No saved stories yet. Click <strong>Save</strong> on any article card to build your reading list.</p>';
      return;
    }
    savedGrid.innerHTML = items
      .map(function (a, idx) { return renderStoryCard(a, "saved_" + (idx + 1)); })
      .join("");
  }

  function initSearchPage() {
    if (!window.CHRONICLE_DATA) return;
    var input = document.getElementById("search-input");
    var catSelect = document.getElementById("search-category");
    var form = document.getElementById("search-form");
    var resultsEl = document.getElementById("search-results-grid");
    var countEl = document.getElementById("search-count");

    var params = new URLSearchParams(window.location.search);
    if (params.get("q") && input) input.value = params.get("q");

    function runSearch(logAnalytics) {
      var q = ((input && input.value) || "").trim().toLowerCase();
      var cat = (catSelect && catSelect.value) || "all";

      var matches = window.CHRONICLE_DATA.articles.filter(function (a) {
        var catOk = cat === "all" || a.category === cat;
        if (!catOk) return false;
        if (!q) return true;
        var hay = (a.title + " " + a.deck + " " + a.subtopic + " " + a.author).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      if (countEl) {
        countEl.textContent = matches.length + " story match" + (matches.length === 1 ? "" : "es");
      }

      if (resultsEl) {
        resultsEl.innerHTML =
          matches.length > 0
            ? matches.map(function (a, i) { return renderStoryCard(a, "search_" + (i + 1)); }).join("")
            : '<p style="color:var(--text-muted);">No stories matched your search. Try keywords like <em>grid</em>, <em>RBI</em>, <em>metro</em>, or <em>DPI</em>.</p>';
      }

      if (logAnalytics && window.ChronicleAnalytics) {
        window.ChronicleAnalytics.track("search_query", {
          query: q || "(empty)",
          category: cat,
          results_count: matches.length
        });
      }
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        runSearch(true);
      });
    }
    if (catSelect) {
      catSelect.addEventListener("change", function () { runSearch(true); });
    }

    runSearch(false);
    renderSavedList();
  }

  /* Subscribe Page */
  function initSubscribePage() {
    var billingToggle = document.getElementById("billing-cycle-toggle");
    var priceEls = document.querySelectorAll("[data-monthly-price]");
    var planButtons = document.querySelectorAll("[data-select-plan]");
    var selectedPlanInput = document.getElementById("selected-plan-input");
    var form = document.getElementById("subscribe-form");
    var feedback = document.getElementById("subscribe-feedback");

    var isAnnual = true;

    function updatePrices() {
      priceEls.forEach(function (el) {
        var m = el.dataset.monthlyPrice;
        var y = el.dataset.annualPrice;
        el.innerHTML = isAnnual
          ? "₹" + escapeHtml(y) + ' <span style="font-size:0.85rem;font-weight:500;color:var(--text-muted);">/ year</span>'
          : "₹" + escapeHtml(m) + ' <span style="font-size:0.85rem;font-weight:500;color:var(--text-muted);">/ month</span>';
      });
    }

    if (billingToggle) {
      billingToggle.addEventListener("change", function () {
        isAnnual = billingToggle.checked;
        updatePrices();
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("subscription_step", {
            label: isAnnual ? "cycle_annual" : "cycle_monthly"
          });
        }
      });
      updatePrices();
    }

    planButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var planName = btn.dataset.selectPlan;
        document.querySelectorAll(".plan-card").forEach(function (c) {
          c.classList.toggle("selected", c.dataset.planName === planName);
        });
        if (selectedPlanInput) selectedPlanInput.value = planName;
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("subscription_step", {
            label: "select_plan:" + planName
          });
        }
      });
    });

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = (document.getElementById("sub-name").value || "").trim();
        var email = (document.getElementById("sub-email").value || "").trim();
        var plan = (selectedPlanInput && selectedPlanInput.value) || "All-Access Digital";
        if (!name || !email || email.indexOf("@") === -1) {
          feedback.className = "form-feedback error";
          feedback.textContent = "Please provide your full name and a valid email address.";
          return;
        }
        feedback.className = "form-feedback success";
        feedback.textContent =
          "Welcome, " +
          name +
          "! Your 14-day trial for " +
          plan +
          " (" +
          (isAnnual ? "Annual" : "Monthly") +
          ") has been registered (demo mode).";
        if (window.ChronicleAnalytics) {
          window.ChronicleAnalytics.track("subscription_step", {
            label: "submit:" + plan
          });
        }
        form.reset();
      });
    }
  }

  /* About & News Tip Form */
  function initAboutPage() {
    var form = document.getElementById("contact-form");
    var feedback = document.getElementById("contact-feedback");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("tip-name").value || "").trim();
      var email = (document.getElementById("tip-email").value || "").trim();
      var msg = (document.getElementById("tip-message").value || "").trim();
      if (!name || !email || !msg) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Please complete all required fields before submitting.";
        return;
      }
      feedback.className = "form-feedback success";
      feedback.textContent = "Thank you, " + name + ". Our editorial desk has logged your submission (Ref #" + Math.floor(1000 + Math.random() * 9000) + ").";
      if (window.ChronicleAnalytics) {
        window.ChronicleAnalytics.track("engagement_action", { label: "news_tip_submit" });
      }
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initShell();
    initTicker();

    var pageType = document.body.dataset.pageType;
    if (pageType === "home") initHomePage();
    if (pageType === "section") initSectionPage();
    if (pageType === "article") initArticlePage();
    if (pageType === "search") initSearchPage();
    if (pageType === "subscribe") initSubscribePage();
    if (pageType === "about") initAboutPage();
  });
})();
