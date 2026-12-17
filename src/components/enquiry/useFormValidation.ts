"use client";

/**
 * Custom hook managing enquiry form values, blur/submit validation,
 * focus-first-invalid behavior, and async submission state.
 */

import { FormEvent, useRef, useState } from "react";
import { EnquiryErrors, EnquiryValues } from "@/types/plant";
import { validateEnquiry, validateEnquiryField } from "@/lib/validation";

const FIELD_ORDER: Array<keyof EnquiryValues> = [
  "fullName",
  "email",
  "phone",
  "message",
];

export function useFormValidation(initialMessage = "") {
  const [values, setValues] = useState<EnquiryValues>({
    fullName: "",
    email: "",
    phone: "",
    message: initialMessage,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fieldRefs = useRef<
    Partial<Record<keyof EnquiryValues, HTMLInputElement | HTMLTextAreaElement | null>>
  >({});

  function registerRef(field: keyof EnquiryValues) {
    return (el: HTMLInputElement | HTMLTextAreaElement | null) => {
      fieldRefs.current[field] = el;
    };
  }

  function handleChange(field: keyof EnquiryValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear error as soon as the user corrects a field
    if (errors[field]) {
      const nextError = validateEnquiryField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  }

  function handleBlur(field: keyof EnquiryValues) {
    // Only re-validate on blur if the field has already shown an error
    if (errors[field]) {
      const nextError = validateEnquiryField(field, values[field]);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateEnquiry(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = FIELD_ORDER.find((key) => validationErrors[key]);
      if (firstInvalid) {
        fieldRefs.current[firstInvalid]?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulated async submission (~900 ms)
    await new Promise((resolve) => window.setTimeout(resolve, 900));

    setIsSubmitting(false);
    setIsSubmitted(true);
  }

  function resetForm() {
    setValues({
      fullName: "",
      email: "",
      phone: "",
      message: initialMessage,
    });
    setErrors({});
    setIsSubmitted(false);
  }

  return {
    values,
    errors,
    isSubmitting,
    isSubmitted,
    registerRef,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}
