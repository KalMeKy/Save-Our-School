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
  raisedAmount: null,

  // DONATION PLATFORMS
  fundraising: {
    gofundme: {
      name: "GoFundMe",
      url: "PLACEHOLDER: Enter a verified GoFundMe URL",
      qr: "Images/gofundme.svg",
      enabled: true,
    },

    venmo: {
      name: "Venmo",
      url: "PLACEHOLDER: Enter a verified Venmo URL",
      qr: "Images/venmo.svg",
      enabled: true,
    },

    paypal: {
      name: "PayPal",
      url: "PLACEHOLDER: Enter a verified PayPal URL",
      qr: "Images/paypal.svg",
      enabled: true,
    },

    cashapp: {
      name: "Cash App",
      url: "PLACEHOLDER: Enter a verified Cash App URL",
      qr: "Images/cashapp.svg",
      enabled: true,
    },
  },

  // CONTACT INFORMATION
  contact: {
    email: "PLACEHOLDER: Enter a verified email address",
  },
  
  social: {
    facebook: "PLACEHOLDER: Enter a verified Facebook URL",
    instagram: "PLACEHOLDER: Enter a verified Instagram URL",
    tiktok: "PLACEHOLDER: Enter a verified TikTok URL",
  },
};
