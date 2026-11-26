"use client";

import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { AuthSplitShell } from "@/components/auth/AuthSplitShell";
import { AuthSubmitButton } from "@/components/auth/AuthFormPrimitives";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export function VerifyEmailClient() {
  const router = useRouter();
  const { pendingVerificationEmail, pendingVerificationName, signIn } =
    useAtelierStore();

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [resentNotice, setResentNotice] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdown]);

  const resolvedEmail = pendingVerificationEmail ?? "client@airebliss.in";
  const resolvedName = pendingVerificationName ?? undefined;

  const focusBox = (index: number) => {
    const target = inputRefs.current[index];
    if (target) {
      target.focus();
      target.select();
    }
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    const clean = rawValue.replace(/\D/g, "");
    setErrorMsg(null);
    setResentNotice(false);

    if (!clean) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    // Handle quick sequential typing or single-box paste
    if (clean.length > 1) {
      const slice = clean.slice(0, OTP_LENGTH - index).split("");
      setDigits((prev) => {
        const next = [...prev];
        slice.forEach((char, offset) => {
          next[index + offset] = char;
        });
        return next;
      });
      const nextFocus = Math.min(OTP_LENGTH - 1, index + slice.length);
      focusBox(nextFocus);
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      focusBox(index + 1);
    }
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      if (digits[index]) {
        event.preventDefault();
        setDigits((prev) => {
          const next = [...prev];
          next[index] = "";
          return next;
        });
      } else if (index > 0) {
        event.preventDefault();
        setDigits((prev) => {
          const next = [...prev];
          next[index - 1] = "";
          return next;
        });
        focusBox(index - 1);
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;

    const chars = pasted.split("");
    setDigits(() => {
      const next = Array(OTP_LENGTH).fill("");
      chars.forEach((char, idx) => {
        next[idx] = char;
      });
      return next;
    });
    setErrorMsg(null);
    focusBox(Math.min(OTP_LENGTH - 1, chars.length - 1));
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(RESEND_SECONDS);
    setResentNotice(true);
    setErrorMsg(null);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const code = digits.join("");
    if (code.length < OTP_LENGTH) {
      setErrorMsg("Please enter all six digits of your verification code.");
      const firstEmpty = digits.findIndex((d) => !d);
      focusBox(firstEmpty === -1 ? 0 : firstEmpty);
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      signIn(resolvedEmail, resolvedName);
      setLoading(false);
      router.push("/");
    }, 650);
  };

  const formattedTimer = `00:${String(countdown).padStart(2, "0")}`;

  return (
    <AuthSplitShell
      imageSrc="/email.webp"
      imageAlt="Aire Bliss crystal extrait flacon in nocturnal obsidian lighting"
      imagePositionClass="object-[28%_center]"
      photoKicker="— ATELIER ACCESS"
      photoQuote="A private wardrobe of small-batch Indian extraits."
      kicker="— MEMBER VERIFICATION"
      headlineLead="Verify Your"
      headlineAccent="Email"
      subtitle={`Enter the six-digit verification code sent to ${resolvedEmail}.`}
      footer={
        <p className="text-xs font-light text-[#9A9288]">
          Entered a different address?{" "}
          <Link
            href="/signup"
            className="ml-1.5 border-b border-[#C8A96A]/70 pb-0.5 text-[11px] font-sans uppercase tracking-[0.18em] text-[#C8A96A] hover:border-[#F3EFE6] hover:text-[#F3EFE6] transition-colors"
          >
            Return to Sign Up
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        {/* 6-Digit Architectural OTP Line */}
        <div data-auth-reveal>
          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
            VERIFICATION CODE
          </p>
          <div
            role="group"
            aria-label="Six-digit verification code"
            className="mt-3 flex items-center justify-between gap-2 sm:gap-3"
          >
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={idx === 0 ? "one-time-code" : "off"}
                maxLength={6}
                value={digit}
                aria-label={`Verification digit ${idx + 1} of ${OTP_LENGTH}`}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onFocus={(e) => e.currentTarget.select()}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                onPaste={handlePaste}
                className={`h-14 w-11 sm:w-12 rounded-none border bg-transparent text-center font-serif text-2xl text-[#F3EFE6] tabular-nums outline-none transition-colors ${
                  digit
                    ? "border-[#C8A96A]/70"
                    : "border-[#F3EFE6]/20 focus:border-[#C8A96A]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Resend Code Timer Row */}
        <div
          data-auth-reveal
          className="flex flex-wrap items-center justify-between gap-3"
        >
          {countdown > 0 ? (
            <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288] tabular-nums">
              RESEND CODE IN {formattedTimer}
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="border-b border-[#C8A96A] pb-0.5 text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A] hover:border-[#F3EFE6] hover:text-[#F3EFE6] transition-colors cursor-pointer"
            >
              RESEND CODE
            </button>
          )}

          {resentNotice && (
            <span className="text-[11px] font-light text-[#C8A96A]">
              Fresh code dispatched.
            </span>
          )}
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="border-l border-[#C8A96A] pl-3 text-xs font-light text-[#E3A5B0]"
          >
            {errorMsg}
          </p>
        )}

        <AuthSubmitButton
          loading={loading}
          label="VERIFY & CONTINUE →"
          loadingLabel="VERIFYING CODE..."
        />
      </form>
    </AuthSplitShell>
  );
}
