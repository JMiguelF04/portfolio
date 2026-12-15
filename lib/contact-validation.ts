export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  company: { max: 120 },
  message: { min: 10, max: 5000 },
} as const;

/** Submissions sent faster than this after the form loaded are treated as bots. */
export const MIN_FILL_TIME_MS = 3000;
/** Messages with more links than this are rejected as likely spam. */
export const MAX_LINKS_IN_MESSAGE = 3;

export type ContactField = "name" | "email" | "company" | "message";

export interface ContactInput {
  name: string;
  email: string;
  company: string;
  message: string;
}

export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LINK_PATTERN = /(https?:\/\/|www\.)/gi;

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeContactInput(raw: Record<string, unknown>): ContactInput {
  return {
    name: asTrimmedString(raw.name),
    email: asTrimmedString(raw.email).toLowerCase(),
    company: asTrimmedString(raw.company),
    message: asTrimmedString(raw.message),
  };
}

export function validateContactInput(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const { name, email, company, message } = input;

  if (name.length < CONTACT_LIMITS.name.min) {
    errors.name = "Please enter your name.";
  } else if (name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Name must be at most ${CONTACT_LIMITS.name.max} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email.";
  } else if (email.length > CONTACT_LIMITS.email.max || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (company.length > CONTACT_LIMITS.company.max) {
    errors.company = `Company must be at most ${CONTACT_LIMITS.company.max} characters.`;
  }

  if (message.length < CONTACT_LIMITS.message.min) {
    errors.message = `Message must be at least ${CONTACT_LIMITS.message.min} characters.`;
  } else if (message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Message must be at most ${CONTACT_LIMITS.message.max} characters.`;
  } else if ((message.match(LINK_PATTERN) ?? []).length > MAX_LINKS_IN_MESSAGE) {
    errors.message = `Please include at most ${MAX_LINKS_IN_MESSAGE} links.`;
  }

  return errors;
}
