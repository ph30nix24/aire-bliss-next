"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { AuthSplitShell } from "@/components/auth/AuthSplitShell";
import {
  AuthSquareCheckbox,
  AuthSubmitButton,
  HairlineInput,
  PasswordHairlineInput,
} from "@/components/auth/AuthFormPrimitives";

export function LoginClient() {
  const router = useRouter();
  const { signIn } = useAtelierStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [recoveryMode, setRecoveryMode] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (recoveryMode) {
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setRecoverySent(true);
      }, 550);
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Please enter your password (minimum 6 characters).");
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      signIn(trimmedEmail);
      setLoading(false);
      router.push("/");
    }, 650);
  };

  return (
    <AuthSplitShell
      imageSrc="/login.webp"
      imageAlt="Smoke Whisky Aire Bliss extrait on dark marble alongside vintage volumes"
      imagePositionClass="object-[35%_center]"
      photoKicker="— ATELIER ACCESS"
      photoQuote="A private wardrobe of small-batch Indian extraits."
      kicker={recoveryMode ? "— PASSWORD RECOVERY" : "— MEMBER ACCESS"}
      headlineLead={recoveryMode ? "Reset" : "Welcome"}
      headlineAccent={recoveryMode ? "Password" : "Back"}
      subtitle={
        recoveryMode
          ? "Enter your registered email address to receive an editorial reset link."
          : "Sign in to access your fragrance wardrobe, saved addresses, and orders."
      }
      footer={
        <p className="text-xs font-light text-[#9A9288]">
          New to Aire Bliss?{" "}
          <Link
            href="/signup"
            className="ml-1.5 border-b border-[#C8A96A]/70 pb-0.5 text-[11px] font-sans uppercase tracking-[0.18em] text-[#C8A96A] hover:border-[#F3EFE6] hover:text-[#F3EFE6] transition-colors"
          >
            Create an Account
          </Link>
        </p>
      }
    >
      {recoveryMode && recoverySent ? (
        <div className="space-y-6 border-t border-[#F3EFE6]/12 pt-6">
          <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
            DISPATCHED TO {email.trim().toUpperCase()}
          </p>
          <p className="text-sm font-light leading-relaxed text-[#F3EFE6]/90">
            If an atelier profile matches this address, instructions to reset
            your password have been sent to your inbox.
          </p>
          <button
            type="button"
            onClick={() => {
              setRecoveryMode(false);
              setRecoverySent(false);
              setErrorMsg(null);
            }}
            className="border-b border-[#F3EFE6]/45 pb-1 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
          >
            ← RETURN TO SIGN IN
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-7">
          <HairlineInput
            id="login-email"
            label="EMAIL ADDRESS"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="client@airebliss.in"
          />

          {!recoveryMode && (
            <>
              <PasswordHairlineInput
                id="login-password"
                label="PASSWORD"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter your password"
              />

              <div
                data-auth-reveal
                className="flex items-center justify-between gap-4 pt-0.5"
              >
                <AuthSquareCheckbox
                  id="login-remember"
                  checked={rememberMe}
                  onChange={setRememberMe}
                  label="Remember me"
                />

                <button
                  type="button"
                  onClick={() => {
                    setRecoveryMode(true);
                    setRecoverySent(false);
                    setErrorMsg(null);
                  }}
                  aria-label="Forgot Password?"
                  className="border-b border-[#F3EFE6]/30 pb-0.5 text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  FORGOT PASSWORD?
                </button>
              </div>
            </>
          )}

          {errorMsg && (
            <p
              role="alert"
              className="border-l border-[#C8A96A] pl-3 text-xs font-light text-[#E3A5B0]"
            >
              {errorMsg}
            </p>
          )}

          <div className="space-y-4 pt-1">
            <AuthSubmitButton
              loading={loading}
              label={recoveryMode ? "SEND RESET LINK →" : "SIGN IN →"}
              loadingLabel={
                recoveryMode ? "SENDING RESET LINK..." : "AUTHENTICATING..."
              }
            />

            {recoveryMode && (
              <button
                type="button"
                onClick={() => {
                  setRecoveryMode(false);
                  setErrorMsg(null);
                }}
                className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288] hover:text-[#F3EFE6] transition-colors cursor-pointer"
              >
                ← BACK TO SIGN IN
              </button>
            )}
          </div>
        </form>
      )}
    </AuthSplitShell>
  );
}
