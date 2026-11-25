/**
 * ---------------------------------------------------------------------------
 * GOOGLE ANALYTICS 4: loader
 * ---------------------------------------------------------------------------
 * OWNER: replace the placeholder below with your real GA4 Measurement ID
 * (Admin → Data streams → Web → "Measurement ID", format G-XXXXXXXXXX).
 * That single edit switches analytics on across every page.
 *
 * Nothing is loaded and no cookie is set while the ID is still the
 * placeholder, so the live site stays clean until you are ready.
 *
 * This file is in public/, so it is served at /analytics.js and is NOT
 * processed or renamed by the build, so the owner can edit it on the server
 * after deploying if that is easier.
 *
 * Full instructions: OWNER_ACTIONS.md (action 4).
 * ---------------------------------------------------------------------------
 */
(function () {
  var GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // <-- OWNER: replace this line only

  // Refuse to run while the ID is a placeholder or obviously malformed.
  if (!/^G-[A-Z0-9]{6,}$/.test(GA4_MEASUREMENT_ID) || /^G-X+$/.test(GA4_MEASUREMENT_ID)) {
    return;
  }

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_MEASUREMENT_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', GA4_MEASUREMENT_ID);

  /*
   * Enquiry-form conversions (Phase 2):
   * when a form submits successfully, call
   *   window.gtag && window.gtag('event', 'generate_lead', { form: 'contact' });
   * then mark generate_lead as a key event in GA4 and import it into Google Ads.
   */
})();
