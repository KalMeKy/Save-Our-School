document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation",
      );
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Fundraising data remains unpublished until the organizer enters verified details.
  const config = window.SAVE_NUTE_CONFIG;
  if (config && typeof config.raisedAmount === "number") {
    document.querySelectorAll(".goal-card").forEach((card) => {
      const amount = Math.max(0, config.raisedAmount);
      const goal = config.campaignGoal || 100000;
      const pct = Math.min(100, goal > 0 ? (amount / goal) * 100 : 0);
      const strong = card.querySelector(".goal-numbers strong");
      const track = card.querySelector(".progress-track");
      const note = card.querySelector(".small-note");
      if (strong)
        strong.textContent = `$${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })} raised`;
      if (track) {
        track.setAttribute("aria-valuenow", String(Math.round(pct)));
        track.querySelector("span").style.width = `${pct}%`;
      }
      if (note)
        note.textContent = `Verified progress: ${pct.toFixed(1)}% of the $${goal.toLocaleString("en-US")} goal.`;
    });
  }
});
