/* Central site settings. Edit this file before publishing. */
const SITE_CONFIG = {
  /* Contact numbers. While these contain X, the buttons show a
     "number not yet configured" message and never dial. */
  whatsappNumber: '8801XXXXXXXXX', // digits only, no +
  phoneNumber: '+8801XXXXXXXXX',
  whatsappMessage: 'Hello GVN Consortium, I would like to know more about your services.',

  /* Office details. Text in [brackets] is shown as a placeholder. */
  email: '[Official email address]',
  address: '[Office address], Dhaka, Bangladesh',
  hours: '[Office hours to be confirmed]',
  /* Office days (0 = Sunday ... 6 = Saturday) and 24-hour times in Dhaka.
     When all are filled in, the site shows "Open now" or "Closed now".
     Example: { days: [0, 1, 2], open: '09:00', close: '17:00' } */
  officeHours: { days: [], open: '', close: '' },

  /* Full page addresses. An empty one shows a "not added yet" message. */
  social: {
    facebook: '', // https://www.facebook.com/your-page
    linkedin: ''  // https://www.linkedin.com/company/your-page
  },

  /* Visa success rate, supplied by the company. Keep the records behind it,
     and state what it is based on, e.g. "120 of 133 decisions, 2023 to 2026". */
  visaSuccess: {
    rate: 90,
    basis: '[Based on: number of decisions and period]'
  },

  mapEmbedUrl: '', // Google Maps > Share > Embed a map: paste only the src address

  /* Campaign measurement. Loads only after the visitor accepts it. */
  ga4Id: '', // e.g. G-XXXXXXXXXX
  metaPixelId: ''
};
