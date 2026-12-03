document.addEventListener("DOMContentLoaded", () => {
  const config = window.SAVE_NUTE_CONFIG;

  // =========================================
  // MOBILE NAVIGATION
  // =========================================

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

  // =========================================
  // COPYRIGHT YEAR
  // =========================================

  document.querySelectorAll("#year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  if (!config) return;

  // =========================================
  // MONEY FORMATTING
  // =========================================

  const money = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);

  // =========================================
  // GENERAL CAMPAIGN INFORMATION
  // =========================================

  const sharedText = {
    campaignName: config.campaignName,
    schoolName: config.schoolName,
    location: config.location,
    lastUpdated: config.lastUpdated,
    email: config.contact?.email,
  };

  document.querySelectorAll("[data-site-text]").forEach((element) => {
    const value = sharedText[element.dataset.siteText];

    if (value) {
      element.textContent = value;
    }
  });

  // =========================================
  // SOCIAL MEDIA AND CONTACT LINKS
  // =========================================

  const sharedLinks = {
    facebook: config.social?.facebook,
    instagram: config.social?.instagram,
    tiktok: config.social?.tiktok,
    email: config.contact?.email ? `mailto:${config.contact.email}` : "",
  };

  document.querySelectorAll("[data-site-link]").forEach((element) => {
    const url = sharedLinks[element.dataset.siteLink];

    if (url) {
      element.href = url;
      element.hidden = false;
    } else {
      element.hidden = true;
    }
  });

  // =========================================
  // FUNDRAISING TOTALS
  // =========================================

  const goal = config.campaignGoal;
  const raised = config.raisedAmount;

  const hasVerifiedTotal =
    typeof raised === "number" &&
    Number.isFinite(raised) &&
    raised >= 0 &&
    Number.isFinite(goal) &&
    goal > 0;

  const percentage = hasVerifiedTotal
    ? Math.min(100, (raised / goal) * 100)
    : 0;

  document.querySelectorAll(".goal-card").forEach((card) => {
    const goalElement = card.querySelector("[data-site-value='goal']");
    const raisedElement = card.querySelector("[data-site-value='raised']");
    const remainingElement = card.querySelector(
      "[data-site-value='remaining']",
    );
    const progressElement = card.querySelector("[data-site-value='progress']");

    const track = card.querySelector(".progress-track");
    const fill = track?.querySelector("span");
    const note = card.querySelector("[data-progress-note]");
    // Update the goal
    if (goalElement) {
      goalElement.textContent = money(goal);
    }

    // Update the amount raised
    if (raisedElement) {
      raisedElement.textContent = hasVerifiedTotal
        ? `${money(raised)} raised`
        : "Verified fundraising totals will be shared when contribution records are available.";
    }

    // Update the remaining amount
    if (remainingElement) {
      remainingElement.textContent = hasVerifiedTotal
        ? money(Math.max(0, goal - raised))
        : "Not yet available";
    }

    // Update the progress percentage
    if (progressElement) {
      progressElement.textContent = hasVerifiedTotal
        ? `${percentage.toFixed(1)}%`
        : "Not yet available";
    }

    // Update the progress bar
    if (track) {
      track.hidden = !hasVerifiedTotal;
      track.setAttribute("aria-valuenow", String(percentage));
    }

    if (fill) {
      fill.style.width = `${percentage}%`;
    }

    // Update the progress note
    if (note) {
      note.textContent = hasVerifiedTotal
        ? `Verified progress: ${percentage.toFixed(1)}% of the ${money(goal)} goal.`
        : "Verified fundraising totals will be shared when contribution records are available.";
    }
  });

  // =========================================
  // DONATION PLATFORMS
  // =========================================

  document.querySelectorAll("[data-donation]").forEach((card) => {
    const method = config.fundraising?.[card.dataset.donation];

    if (!method || !method.enabled || !method.url || !method.qr) {
      card.hidden = true;
      return;
    }

    const link = card.querySelector("[data-donation-link]");
    const image = card.querySelector("[data-donation-qr]");

    if (link) {
      link.href = method.url;
      link.textContent = `Donate with ${method.name}`;
      link.hidden = false;
    }

    if (image) {
      image.src = method.qr;
      image.alt = `${method.name} donation QR code`;
    }

    card.hidden = false;
  });

  // =========================================
  // FEATURED CAMPAIGN ANNOUNCEMENT
  // =========================================

  document
    .querySelectorAll("[data-campaign-announcement]")
    .forEach((section) => {
      const announcement = config.announcement;

      if (!announcement?.enabled || !announcement.message) {
        section.hidden = true;
        return;
      }

      section.hidden = false;

      const title = section.querySelector("[data-announcement-title]");
      const message = section.querySelector("[data-announcement-message]");
      const date = section.querySelector("[data-announcement-date]");
      const link = section.querySelector("[data-announcement-link]");

      if (title) title.textContent = announcement.title;
      if (message) message.textContent = announcement.message;

      if (date) {
        date.textContent = announcement.date;
        date.hidden = !announcement.date;
      }

      if (link) {
        if (announcement.url) {
          link.href = announcement.url;
          link.textContent = announcement.linkText;
          link.hidden = false;
        } else {
          link.hidden = true;
        }
      }
    });
});
