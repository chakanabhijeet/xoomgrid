import { contactData } from "@/lib/data";

export const MAX_NAME = 100;
export const MAX_EMAIL = 150;
export const MAX_PHONE = 20;
export const MAX_COMPANY = 120;
export const MAX_MSG = 1500;

const EMAIL_RX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
const NAME_CHARS_RX = /^[\p{L}\s.'-]+$/u;
const LETTER_RX = /\p{L}/gu;
const ALNUM_RX = /[\p{L}\d]/gu;
const PHONE_CHARS_RX = /^[+\d\s()-]+$/;

export function validateContactField(field, value, context = {}) {
  switch (field) {
    case "name": {
      const v = String(value || "").replace(/\s+/g, " ").trim();
      if (!v) return "Please enter your full name.";
      if (v.length < 2) return "Name must be at least 2 characters.";
      if (v.length > MAX_NAME) return `Name must be ${MAX_NAME} characters or fewer.`;
      if (!NAME_CHARS_RX.test(v) || (v.match(LETTER_RX) || []).length < 2) {
        return "Enter a valid name using letters, spaces, dots, hyphens or apostrophes.";
      }
      return undefined;
    }

    case "email": {
      const v = String(value || "").trim();
      if (!v) return "Please enter your email address.";
      if (v.length > MAX_EMAIL || v.includes("..") || !EMAIL_RX.test(v)) {
        return "Please enter a valid email address (e.g. you@company.com).";
      }
      return undefined;
    }

    case "phone": {
      const v = String(value || "").trim();
      if (!v) return "Please enter your mobile / phone number.";
      if (!PHONE_CHARS_RX.test(v)) {
        return "Phone number can only contain digits, +, spaces, hyphens or parentheses.";
      }
      const digits = v.replace(/\D/g, "");
      if (digits.length < 10) {
        return "Mobile / phone number must be at least 10 digits.";
      }
      if (digits.length > 15) {
        return "Phone number cannot exceed 15 digits.";
      }
      if (/^(\d)\1+$/.test(digits)) {
        return "Please enter a real phone number.";
      }
      return undefined;
    }

    case "company": {
      const v = String(value || "").replace(/\s+/g, " ").trim();
      if (!v) return undefined; // optional when left blank
      if (v.length < 2) return "Company name must be at least 2 characters.";
      if (v.length > MAX_COMPANY) {
        return `Company name must be ${MAX_COMPANY} characters or fewer.`;
      }
      if ((v.match(ALNUM_RX) || []).length < 2) {
        return "Please enter a valid company or organisation name.";
      }
      return undefined;
    }

    case "services": {
      const arr = Array.isArray(value) ? value : [];
      if (arr.length > 12) return "Too many services selected.";
      const invalid = arr.some((s) => !contactData.services.includes(s));
      if (invalid) return "Please select valid services from the list.";
      return undefined;
    }

    case "budget": {
      const v = String(value || "").trim();
      if (!v) return undefined;
      if (!contactData.budgets.includes(v)) {
        return "Please select a valid budget range.";
      }
      return undefined;
    }

    case "timeline": {
      const v = String(value || "").trim();
      if (!v) return undefined;
      if (!contactData.timelines.includes(v)) {
        return "Please select a valid timeline.";
      }
      return undefined;
    }

    case "message": {
      const v = String(value || "").trim();
      if (!v) return "Please enter your project details.";
      if (v.length < 10) {
        return "Please describe your project in at least 10 characters.";
      }
      if (v.length > MAX_MSG) {
        return `Project details must be ${MAX_MSG} characters or fewer.`;
      }
      if ((v.match(ALNUM_RX) || []).length < 5) {
        return "Please enter a meaningful project description.";
      }
      const noSpaces = v.replace(/\s+/g, "");
      if (noSpaces.length >= 10 && /^(.)\1+$/u.test(noSpaces)) {
        return "Please describe your project in actual words.";
      }
      return undefined;
    }

    default:
      return context ? undefined : undefined;
  }
}

export function validateContactForm(values, services = []) {
  const errors = {};
  const fields = {
    name: values?.name,
    email: values?.email,
    phone: values?.phone,
    company: values?.company,
    services,
    budget: values?.budget,
    timeline: values?.timeline,
    message: values?.message,
  };

  for (const [key, val] of Object.entries(fields)) {
    const err = validateContactField(key, val);
    if (err) errors[key] = err;
  }

  return errors;
}
