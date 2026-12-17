import { EnquiryErrors, EnquiryValues } from "@/types/plant";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ENQUIRY_FIELD_LABELS: Record<keyof EnquiryValues, string> = {
  fullName: "Full name",
  email: "Email address",
  phone: "Phone number",
  message: "Message",
};

/**
 * Validates a single field using the exact required messages.
 */
export function validateEnquiryField(
  field: keyof EnquiryValues,
  value: string
): string | undefined {
  const trimmed = value.trim();
  const label = ENQUIRY_FIELD_LABELS[field];

  if (!trimmed) {
    return `${label} is required`;
  }

  if (field === "email" && !EMAIL_REGEX.test(trimmed)) {
    return "Enter a valid email address, e.g. name@example.com";
  }

  if (field === "phone") {
    const digits = trimmed.replace(/\D/g, "");
    if (digits.length < 7) {
      return "Enter a valid phone number (at least 7 digits)";
    }
  }

  if (field === "message" && trimmed.length < 10) {
    return "Tell us a little more (at least 10 characters)";
  }

  return undefined;
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  (Object.keys(values) as Array<keyof EnquiryValues>).forEach((field) => {
    const error = validateEnquiryField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  });
  return errors;
}
