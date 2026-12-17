/**
 * Renders: Form field wrapper with label, control slot, and accessible error text.
 * Receives: `id`, `label`, optional `error`, optional `required`, and `children`.
 * Calls: Nothing.
 * State: Stateless.
 */

import { ReactNode } from "react";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export function Field({
  id,
  label,
  error,
  required = true,
  children,
}: FieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-semibold uppercase tracking-wider text-[#2a422c] -mr-[0.05em]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[#b5563a]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="mt-1.5">{children}</div>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-[#b5563a]">
          {error}
        </p>
      )}
    </div>
  );
}
