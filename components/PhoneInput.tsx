"use client";

import { useState } from "react";
import { phoneDigits } from "@/lib/contact-validation";

type Props = {
  id: string;
  label: string;
  error?: string;
  /** Controlled value; leave undefined to let the field keep its own state (plain FormData forms). */
  value?: string;
  /** Reports the digits typed so far (always 0–10 digits). */
  onPhoneChange?: (phone: string) => void;
};

// Phone / WhatsApp field. Accepts pasted "+91 98765 43210" or "098765 43210" and keeps the
// 10-digit mobile number; the form validates the format (see lib/contact-validation.ts).
// Renders an input named "phone", so it works in controlled and FormData forms alike.
export function PhoneInput({ id, label, error, value, onPhoneChange }: Props) {
  const [ownValue, setOwnValue] = useState("");
  const phone = value ?? ownValue;

  return (
    <div className="phone-verify">
      <label htmlFor={id}>
        {label}
        <input
          id={id}
          name="phone"
          type="tel"
          autoComplete="tel-national"
          inputMode="numeric"
          pattern="[6-9][0-9]{9}"
          placeholder="10-digit mobile number"
          value={phone}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => {
            const digits = phoneDigits(event.target.value);
            if (value === undefined) setOwnValue(digits);
            onPhoneChange?.(digits);
          }}
          required
        />
      </label>
      {error ? <span className="field-error" id={`${id}-error`} role="alert">{error}</span> : null}
    </div>
  );
}
