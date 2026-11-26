"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Check, Eye, EyeOff, Loader2 } from "lucide-react";

interface HairlineInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  rightSlot?: ReactNode;
}

/**
 * Architectural bottom-border-only input field with tracked uppercase micro-label.
 */
export function HairlineInput({
  id,
  label,
  rightSlot,
  className = "",
  ...inputProps
}: HairlineInputProps) {
  return (
    <div data-auth-reveal>
      <label
        htmlFor={id}
        className="block text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]"
      >
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          {...inputProps}
          className={`w-full bg-transparent border-0 border-b border-[#F3EFE6]/20 focus:border-[#C8A96A] rounded-none px-0 py-3 text-sm text-[#F3EFE6] placeholder:text-[#9A9288]/60 outline-none transition-colors ${
            rightSlot ? "pr-10" : ""
          } ${className}`}
        />
        {rightSlot && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2">
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
}

interface PasswordHairlineInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label?: string;
}

/**
 * Architectural password field with monochrome visibility toggle.
 */
export function PasswordHairlineInput({
  id,
  label = "PASSWORD",
  ...inputProps
}: PasswordHairlineInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <HairlineInput
      id={id}
      label={label}
      type={visible ? "text" : "password"}
      {...inputProps}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="p-1.5 text-[#9A9288] hover:text-[#F3EFE6] transition-colors cursor-pointer"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" strokeWidth={1.35} />
          ) : (
            <Eye className="h-4 w-4" strokeWidth={1.35} />
          )}
        </button>
      }
    />
  );
}

interface AuthSquareCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

/**
 * Sharp 1px square checkbox styled to the Aire Bliss editorial grid.
 */
export function AuthSquareCheckbox({
  id,
  checked,
  onChange,
  label,
}: AuthSquareCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="group inline-flex items-center gap-3 text-xs font-light text-[#9A9288] hover:text-[#F3EFE6] transition-colors cursor-pointer select-none"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-colors ${
          checked
            ? "border-[#C8A96A] bg-[#C8A96A] text-[#0D0B09]"
            : "border-[#F3EFE6]/30 bg-transparent group-hover:border-[#C8A96A]/70"
        }`}
      >
        {checked && <Check className="h-3 w-3" strokeWidth={2.2} />}
      </span>
      <span>{label}</span>
    </label>
  );
}

interface AuthSubmitButtonProps {
  loading: boolean;
  label: string;
  loadingLabel: string;
  disabled?: boolean;
}

/**
 * Sharp full-width ivory CTA button with #C8A96A hover accent and spinner state.
 */
export function AuthSubmitButton({
  loading,
  label,
  loadingLabel,
  disabled = false,
}: AuthSubmitButtonProps) {
  return (
    <button
      data-auth-reveal
      type="submit"
      disabled={loading || disabled}
      className="w-full rounded-none bg-[#F3EFE6] py-4 text-[11px] font-sans font-medium uppercase tracking-[0.22em] text-[#0D0B09] transition-colors duration-300 hover:bg-[#C8A96A] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
    >
      {loading ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.7} />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </button>
  );
}
