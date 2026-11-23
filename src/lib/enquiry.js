/**
 * Single client-side submit path for every enquiry form on the site
 * (homepage profile check, contact page, and all location pages).
 *
 * Throws on failure so each form can show its own error state — which points
 * the visitor at the phone number — rather than claiming a delivery that did
 * not happen. See api/enquiry.js for the server side.
 */
export async function sendEnquiry(values) {
  const res = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    let detail = '';
    try {
      detail = (await res.json())?.error || '';
    } catch {
      /* non-JSON response (e.g. a static host with no function runtime) */
    }
    throw new Error(detail || `Enquiry failed (${res.status})`);
  }

  return true;
}
