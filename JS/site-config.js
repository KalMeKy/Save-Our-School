/*
=========================================
SAVE NUTE - CENTRAL CAMPAIGN SETTINGS

Update regularly changing information here.

PLACEHOLDER comments are for site maintenance.
Do not activate unverified donation methods.
=========================================
*/

window.SAVE_NUTE_CONFIG = {
  // GENERAL CAMPAIGN INFORMATION
  campaignName: "Save Nute",
  schoolName: "Nute Middle High School",
  location: "Milton, New Hampshire",
  lastUpdated: "12/03/2026",

  // FUNDRAISING
  campaignGoal: 10000,

  // PLACEHOLDER: Enter a verified total raised.
  // Keep null until contribution records are available.
  raisedAmount: 500,

  // DONATION PLATFORMS
  fundraising: {
    gofundme: {
      name: "GoFundMe",
      url: "",
      qr: "Images/gofundme.svg",
      enabled: true,
    },

    venmo: {
      name: "Venmo",
      url: "",
      qr: "Images/venmo.svg",
      enabled: false,
    },

    paypal: {
      name: "PayPal",
      url: "",
      qr: "Images/paypal.svg",
      enabled: true,
    },

    cashapp: {
      name: "Cash App",
      url: "",
      qr: "Images/cashapp.svg",
      enabled: false,
    },
  },

  // FEATURED ANNOUNCEMENT
  announcement: {
    enabled: true,
    title: "Test title",
    message: "This is a test message for the featured announcement.",
    date: "12/03/2026",
    url: "https://example.com",
    linkText: "Learn more",
  },

  // CONTACT INFORMATION
  contact: {
    email: "save.nute@example.com",
  },

  // SOCIAL MEDIA
  social: {
    facebook: "facebook.com/SaveNute",
    instagram: "instagram.com/SaveNute",
    tiktok: "tiktok.com/@SaveNute",
  },
};
