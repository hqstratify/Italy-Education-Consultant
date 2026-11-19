/**
 * GA4 event helpers.
 *
 * `gtag` is installed by /analytics.js, which stays dormant until the owner
 * sets a real measurement ID (see OWNER_ACTIONS.md action 4). Every call here
 * is therefore guarded — tracking must never be able to break a form
 * submission, whether analytics is switched on, blocked by an ad blocker, or
 * still on the placeholder ID.
 */

/**
 * Records an enquiry as a GA4 conversion (brief 2.1 H).
 *
 * `generate_lead` is GA4's standard lead event. After the first events
 * arrive, mark it as a key event in GA4 and import it into Google Ads as a
 * conversion.
 *
 * @param {string} formId which form submitted, e.g. 'profile_check_homepage'
 */
export function trackLead(formId) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        form_id: formId,
        currency: 'INR',
        value: 0,
      });
    }
  } catch {
    // Analytics must never break a submission.
  }
}
