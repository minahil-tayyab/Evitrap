import { FORM_ENDPOINT, OFFER_NAME } from '../data/content'

/**
 * Campaign lead payload. Keeps the site's own structure (same fields,
 * same offer name, same endpoint) and appends the three campaign fields.
 *
 * window.location is read at CALL time (i.e. at submit), never at module
 * load, so custom1/custom2 always reflect the page the visitor actually
 * submitted from.
 */
export function buildLeadPayload({ firstName, lastName, email }, phone) {
  return {
    firstName,
    lastName,
    email,
    phone,
    offerName: OFFER_NAME,
    custom1: window.location.hostname,
    custom2: window.location.href,
    custom3: 'a',
  }
}

/** POSTs the lead JSON to the site's own endpoint. */
export function submitLead(payload) {
  return fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}
