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

  if (!config) {
    console.error("SAVE_NUTE_CONFIG was not found. Check site-config.js.");
    return;
  }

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

    if (value !== undefined && value !== null && value !== "") {
      element.textContent = value;
    }
  });

  // =========================================
  // CONTACT AND SOCIAL LINKS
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

  const goal = Number(config.campaignGoal);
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

    if (goalElement) {
      goalElement.textContent = money(goal);
    }

    if (raisedElement) {
      raisedElement.textContent = hasVerifiedTotal
        ? `${money(raised)} raised`
        : "Verified fundraising totals will be shared when contribution records are available.";
    }

    if (remainingElement) {
      remainingElement.textContent = hasVerifiedTotal
        ? money(Math.max(0, goal - raised))
        : "Not yet available";
    }

    if (progressElement) {
      progressElement.textContent = hasVerifiedTotal
        ? `${percentage.toFixed(1)}%`
        : "Not yet available";
    }

    if (track) {
      track.hidden = !hasVerifiedTotal;
      track.setAttribute("aria-valuenow", String(percentage));
    }

    if (fill) {
      fill.style.width = `${percentage}%`;
    }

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

    if (!method || !method.enabled) {
      card.hidden = true;
      return;
    }

    const link = card.querySelector("[data-donation-link]");
    const image = card.querySelector("[data-donation-qr]");

    if (link) {
      if (method.url) {
        link.href = method.url;
        link.textContent = `Donate with ${method.name}`;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    }

    if (image) {
      if (method.qr) {
        image.src = method.qr;
        image.alt = `${method.name} donation QR code`;
        image.hidden = false;
      } else {
        image.hidden = true;
      }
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

      if (title) {
        title.textContent = announcement.title || "";
      }

      if (message) {
        message.textContent = announcement.message;
      }

      if (date) {
        date.textContent = announcement.date || "";
        date.hidden = !announcement.date;
      }

      if (link) {
        if (announcement.url) {
          link.href = announcement.url;
          link.textContent = announcement.linkText || "Learn more";
          link.hidden = false;
        } else {
          link.hidden = true;
        }
      }
    });

  console.log("Save Nute website configuration loaded successfully.");
});
