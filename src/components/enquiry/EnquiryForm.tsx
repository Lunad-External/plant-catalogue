"use client";

/**
 * Renders: Reusable plant enquiry form with accessible validation and ~900ms async simulation.
 * Receives: Optional `attachedPlantName` (non-editable when present) and `onDone` callback.
 * Calls: useFormValidation() for state, validation, and submit handling.
 * State: Form values, errors, submitting, and submitted state inside useFormValidation.
 */

import Link from "next/link";
import { Field } from "@/components/enquiry/Field";
import { useFormValidation } from "@/components/enquiry/useFormValidation";

interface EnquiryFormProps {
  attachedPlantName?: string;
  onDone?: () => void;
}

export function EnquiryForm({ attachedPlantName, onDone }: EnquiryFormProps) {
  const initialMsg = attachedPlantName
    ? `Please share availability and delivery details for ${attachedPlantName}.`
    : "";

  const {
    values,
    errors,
    isSubmitting,
    isSubmitted,
    registerRef,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  } = useFormValidation(initialMsg);

  if (isSubmitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-md border border-[#c8d8c9] bg-[#eef4ee] p-5 text-sm text-[#2a422c]"
      >
        <p className="font-semibold">Enquiry received</p>
        <p className="mt-2 text-[#4a4a44]">
          Thank you, <span className="font-medium text-[#2a422c]">{values.fullName}</span>. We
          have logged your enquiry
          {attachedPlantName ? ` for ${attachedPlantName}` : ""} and will reply
          to <span className="font-medium text-[#2a422c]">{values.email}</span> within one
          working day.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="rounded-md border border-[#2a422c] bg-white px-4 py-2 text-xs font-medium text-[#2a422c] transition-colors duration-150 ease-out hover:bg-[#faf9f4]"
          >
            Send another enquiry
          </button>
          {onDone ? (
            <button
              type="button"
              onClick={onDone}
              className="rounded-md bg-[#2a422c] px-4 py-2 text-xs font-medium text-[#faf9f4] transition-colors duration-150 ease-out hover:bg-[#3f6b45]"
            >
              Close
            </button>
          ) : (
            <Link
              href="/"
              className="rounded-md bg-[#2a422c] px-4 py-2 text-xs font-medium text-[#faf9f4] transition-colors duration-150 ease-out hover:bg-[#3f6b45]"
            >
              Back to catalogue
            </Link>
          )}
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#2a422c] placeholder:text-[#8c8c82] focus:outline-none focus:ring-2";
  const validBorder =
    "border-[#e6e4dd] focus:border-[#2a422c] focus:ring-[#2a422c]/15";
  const errorBorder =
    "border-[#b5563a] focus:border-[#b5563a] focus:ring-[#b5563a]/15";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {attachedPlantName && (
        <div className="rounded-md border border-[#e6e4dd] bg-white px-3.5 py-2.5">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-[#4a4a44]">
            Plant selected
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-[#2a422c]">
            {attachedPlantName}
          </span>
        </div>
      )}

      <Field id="enquiry-fullName" label="Full name" error={errors.fullName}>
        <input
          id="enquiry-fullName"
          ref={registerRef("fullName")}
          type="text"
          value={values.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          onBlur={() => handleBlur("fullName")}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "enquiry-fullName-error" : undefined}
          placeholder="Nadia Al Mansoori"
          className={`${inputBase} ${errors.fullName ? errorBorder : validBorder}`}
        />
      </Field>

      <Field id="enquiry-email" label="Email address" error={errors.email}>
        <input
          id="enquiry-email"
          ref={registerRef("email")}
          type="email"
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "enquiry-email-error" : undefined}
          placeholder="name@example.com"
          className={`${inputBase} ${errors.email ? errorBorder : validBorder}`}
        />
      </Field>

      <Field id="enquiry-phone" label="Phone number" error={errors.phone}>
        <input
          id="enquiry-phone"
          ref={registerRef("phone")}
          type="tel"
          value={values.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          onBlur={() => handleBlur("phone")}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
          placeholder="+91 98765 43210"
          className={`${inputBase} ${errors.phone ? errorBorder : validBorder}`}
        />
      </Field>

      <Field id="enquiry-message" label="Message" error={errors.message}>
        <textarea
          id="enquiry-message"
          ref={registerRef("message")}
          rows={4}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          placeholder="Let us know quantity, preferred pot size, or delivery area."
          className={`${inputBase} ${errors.message ? errorBorder : validBorder}`}
        />
      </Field>

      <div className="pt-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-[#2a422c] px-5 py-2.5 text-sm font-medium text-[#faf9f4] transition-colors duration-150 ease-out hover:bg-[#3f6b45] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
