import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { PHONE_DISPLAY } from '@/lib/phone';

// FormSubmit alias for admin@southerncontainersolutions.com (keeps the address out of page source).
const SITE_LEADS_EMAIL = process.env.NEXT_PUBLIC_LEADS_EMAIL || '46534883ed966760ff09726b3387e24e';

const SAVE_TIMEOUT_MS = 8000;
const EMAIL_FALLBACK_TIMEOUT_MS = 20000;

export const LEAD_SUCCESS_MESSAGE =
  "Thanks, we got your request. We'll get back to you within one business day.";

export const LEAD_ERROR_MESSAGE = `Something went wrong sending your request. Please call us at ${PHONE_DISPLAY} or email info@southerncontainersolutions.com.`;

const SUBJECT_MAX_LENGTH = 120;

/**
 * Subject line for lead emails: "New lead: <form type> - <name or email> - <product>".
 * Must differ between leads; the inbox drops repeats that share a subject.
 */
export function buildLeadSubject(formType, { name, email, product } = {}) {
  const who = name?.trim() || email?.trim();
  const subject = [`New lead: ${formType}`, who, product?.trim()].filter(Boolean).join(' - ');
  return subject.length > SUBJECT_MAX_LENGTH ? `${subject.slice(0, SUBJECT_MAX_LENGTH - 3)}...` : subject;
}

async function postFormSubmit(recipient, payload) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _captcha: false, ...payload }),
    keepalive: true,
  });
  if (!res.ok) {
    console.error(`FormSubmit to ${recipient} returned`, res.status);
    return false;
  }
  return true;
}

/**
 * Sends the full table email for a lead: FormSubmit → SITE_LEADS_EMAIL.
 * Throws if the email fails.
 */
export async function sendSiteLeadEmail(subject, fields) {
  const emailOk = await postFormSubmit(SITE_LEADS_EMAIL, {
    _subject: subject,
    _template: 'table',
    ...(fields.email ? { _replyto: fields.email } : {}),
    ...fields,
  }).catch((err) => {
    console.error('Lead email failed:', err);
    return false;
  });

  if (!emailOk) {
    throw new Error('Primary lead email failed to send.');
  }
}

function timeout(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/**
 * Saves a lead to Firestore 'scs_leads' and sends the email alert.
 * Resolves true as soon as the Firestore save succeeds (the email continues in the background).
 * If the save fails or takes longer than 8s, waits up to 20s for the email instead.
 * Resolves false only when both the save and the email fail.
 */
export async function submitLead({ lead, subject, emailFields }) {
  let saved = false;
  const save = addDoc(collection(db, 'scs_leads'), { ...lead, submittedAt: serverTimestamp() }).then(() => {
    saved = true;
    return 'saved';
  });

  const saveResult = await Promise.race([save, timeout(SAVE_TIMEOUT_MS, 'timeout')]).catch((err) => {
    console.error('Lead save failed:', err);
    return 'failed';
  });
  if (saveResult === 'timeout') {
    save.catch((err) => console.error('Lead save failed:', err));
  }

  const emailSent = sendSiteLeadEmail(subject, emailFields).then(
    () => true,
    (err) => {
      console.error('Lead email failed:', err);
      return false;
    },
  );

  if (saveResult === 'saved') return true;

  const emailOk = await Promise.race([emailSent, timeout(EMAIL_FALLBACK_TIMEOUT_MS, false)]);
  return emailOk || saved;
}
