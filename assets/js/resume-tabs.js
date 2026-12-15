// Switch between resume and bio-data inside the same document.
(function () {
  "use strict";
  const resumeView = document.getElementById("resume-view");
  const bioView = document.getElementById("biodata-view");
  const tabs = document.querySelectorAll(".resume-nav [data-view]");
  if (!resumeView || !bioView || !tabs.length) return;

  function setView(view, updateAddress) {
    const isBio = view === "biodata";
    resumeView.hidden = isBio;
    bioView.hidden = !isBio;
    tabs.forEach(function (tab) {
      const selected = tab.dataset.view === view;
      tab.classList.toggle("is-current", selected);
      if (selected) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    if (updateAddress) {
      const hash = isBio ? "#biodata-view" : "#resume-view";
      history.pushState({ view: view }, "", window.location.pathname + window.location.search + hash);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function (event) {
      event.preventDefault();
      setView(tab.dataset.view, true);
    });
  });

  function syncFromAddress() {
    setView(window.location.hash === "#biodata-view" || window.location.hash === "#biodata" ? "biodata" : "resume", false);
  }
  window.addEventListener("popstate", syncFromAddress);
  window.addEventListener("hashchange", syncFromAddress);
  if (window.location.hash === "#biodata-view" || window.location.hash === "#biodata") {
    setView("biodata", false);
  }
})();
