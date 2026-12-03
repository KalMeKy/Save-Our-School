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
  lastUpdated: "",

  // FUNDRAISING
  campaignGoal: 10000,

  // PLACEHOLDER: Enter a verified total raised.
  // Keep null until contribution records are available.
  raisedAmount: null,

  // DONATION PLATFORMS
  fundraising: {
    gofundme: {
      name: "GoFundMe",
      url: "",
      qr: "Images/gofundme.svg",
      enabled: false,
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
      enabled: false,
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
    enabled: false,
    title: "",
    message: "",
    date: "",
    url: "",
    linkText: "Learn more",
  },

  // CONTACT INFORMATION
  contact: {
    email: "",
  },

  // SOCIAL MEDIA
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
};
