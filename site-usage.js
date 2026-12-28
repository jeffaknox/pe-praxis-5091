"use strict";

(() => {
  const approvedHosts = ["teacherlicensureexams.com", "www.teacherlicensureexams.com"];
  const config = window.PraxisAccountConfig;
  const preferenceKey = "tle-usage-disabled";
  const ratings = [
    ["rating_helpful", "Helpful"],
    ["rating_somewhat_helpful", "Somewhat Helpful"],
    ["rating_needs_explanation", "Needs More Explanation"]
  ];
  const quizControl = "[data-nes-topic-answer], [data-check-answer], [data-nes-answer]";
  const extraRoutes = ["quiz", "results", "nes/review/exam", "nes/review/diagnostic", "nes/review/mixed",
    "nes/session/exam", "nes/session/diagnostic", "nes/session/mixed"];
  let knownPages, lastRoute, usedQuiz = false;
  let disabled = readSetting(preferenceKey) === "1";
  const ratedHere = new Set();

  function readSetting(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function writeSetting(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Keep the browser's current-page preference. */ }
  }

  function browserPrivacyEnabled() {
    return navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || window.doNotTrack === "1";
  }

  function enabled() {
    return approvedHosts.includes(location.hostname) && !disabled && !browserPrivacyEnabled() &&
      /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(config?.url ?? "") &&
      /^sb_publishable_[\w-]+$/.test(config?.publishableKey ?? "");
  }

  function pageFor(route = location.hash.slice(1) || "licensure") {
    if (route === "account" || route.startsWith("account/")) return "";
    if (!knownPages) knownPages = new Set([...buildSiteSearchIndex().entries.map(entry => entry.path), ...extraRoutes]);
    if (knownPages.has(route)) return route;
    const base = route.replace(/\/(session|results|missed)$/, "");
    return knownPages.has(base) && (/\/(practice|full-exam|diagnostic)$/.test(base)) ? base : "";
  }

  async function record(event, route) {
    if (!enabled()) return false;
    const page = pageFor(route);
    if (!page) return false;
    try {
      const response = await fetch(config.url.replace(/\/$/, "") + "/rest/v1/rpc/record_tle_usage", {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
        headers: { apikey: config.publishableKey, "Content-Type": "application/json" },
        body: JSON.stringify({ event_name: event, page_path: page })
      });
      return response.ok && (await response.json()) === true;
    } catch {
      return false;
    }
  }

  function localRatingExists(page) {
    return ratedHere.has(page) || readSetting("tle-lesson-rated:" + page) === "1";
  }

  function renderRating(page) {
    const main = document.getElementById("main");
    const lessonQuiz = page.startsWith("nes/lesson/") ? quizControl : "[data-nes-topic-quiz], #concept-check";
    if (!main || !main.querySelector(lessonQuiz) || main.querySelector("[data-tle-rating]")) return;
    const panel = document.createElement("section");
    panel.className = "panel subsection";
    panel.dataset.tleRating = "";
    panel.setAttribute("aria-labelledby", "tle-rating-heading");
    panel.innerHTML = '<h2 id="tle-rating-heading">Was This Lesson Helpful?</h2>' +
      '<div class="actions" role="group" aria-label="Rate this lesson">' +
      ratings.map(([event, label]) => '<button class="button" type="button" data-rating="' + event + '">' + label + '</button>').join("") +
      '</div><p class="meta" role="status"></p>';
    const status = panel.querySelector('[role="status"]');
    const buttons = Array.from(panel.querySelectorAll("button"));
    const previouslyRated = localRatingExists(page);
    buttons.forEach(button => {
      button.disabled = previouslyRated;
      button.addEventListener("click", async () => {
        buttons.forEach(control => { control.disabled = true; });
        if (!await record(button.dataset.rating, page)) {
          status.textContent = "Your rating could not be recorded. Try again.";
          buttons.forEach(control => { control.disabled = false; });
          return;
        }
        ratedHere.add(page);
        writeSetting("tle-lesson-rated:" + page, "1");
        status.textContent = "Your rating was recorded.";
      });
    });
    if (previouslyRated) status.textContent = "You have already rated this lesson in this browser.";
    const navigation = main.querySelector(".study-topic-navigation");
    if (navigation) navigation.before(panel);
    else main.append(panel);
  }

  function pageRendered(route) {
    if (!enabled()) return;
    if (lastRoute !== route) {
      lastRoute = route;
      usedQuiz = false;
      void record("page_view", route);
    }
    const page = pageFor(route);
    if (page && page === route) renderRating(page);
  }

  const privacyToggle = document.querySelector("[data-tle-privacy]");
  function updatePrivacyToggle() {
    if (!privacyToggle) return;
    privacyToggle.textContent = browserPrivacyEnabled() ? "Usage Counting Is Off in This Browser"
      : disabled ? "Turn Usage Counting On" : "Turn Usage Counting Off";
    privacyToggle.disabled = browserPrivacyEnabled();
  }
  privacyToggle?.addEventListener("click", () => {
    disabled = !disabled;
    writeSetting(preferenceKey, disabled ? "1" : "0");
    updatePrivacyToggle();
    if (disabled) document.querySelector("[data-tle-rating]")?.remove();
    else pageRendered(location.hash.slice(1) || "licensure");
  });
  updatePrivacyToggle();

  document.addEventListener("click", event => {
    if (!enabled()) return;
    if (event.target.closest("#site-search-trigger")) void record("search_opened");
    if (event.target.closest("[data-science-calculator-open]")) void record("calculator_opened");
    if (!usedQuiz && event.target.closest(quizControl)) {
      usedQuiz = true;
      void record("lesson_quiz_used");
    }
  }, true);

  window.tleUsage = {
    pageRendered,
    assessment(stage, page, fullExam = false) {
      const type = page === "diagnostic" || page.endsWith("/diagnostic") ? "diagnostic"
        : fullExam || page === "exam-practice" || page.endsWith("/full-exam") ? "full_exam" : "practice";
      void record(type + "_" + stage, page);
    }
  };
  pageRendered(location.hash.slice(1) || "licensure");
})();
