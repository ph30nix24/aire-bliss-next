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

export function SignupClient() {
  const router = useRouter();
  const { setPendingVerification } = useAtelierStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptLedger, setAcceptLedger] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      setPendingVerification(trimmedEmail, trimmedName);
      setLoading(false);
      router.push("/verify-email");
    }, 650);
  };

  return (
    <AuthSplitShell
      imageSrc="/signup.webp"
      imageAlt="Aire Bliss botanical fragrance flacons resting in warm golden sunlight"
      imagePositionClass="object-[68%_center]"
      photoKicker="— ATELIER ACCESS"
      photoQuote="A private wardrobe of small-batch Indian extraits."
      kicker="— MEMBER ACCESS"
      headlineLead="Join the"
      headlineAccent="Atelier"
      subtitle="Create your atelier profile to curate signature extraits, saved addresses, and small-batch dispatches."
      footer={
        <p className="text-xs font-light text-[#9A9288]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="ml-1.5 border-b border-[#C8A96A]/70 pb-0.5 text-[11px] font-sans uppercase tracking-[0.18em] text-[#C8A96A] hover:border-[#F3EFE6] hover:text-[#F3EFE6] transition-colors"
          >
            Sign In
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <HairlineInput
          id="signup-name"
          label="FULL NAME"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="Aarav Mehta"
        />

        <HairlineInput
          id="signup-email"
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

        <PasswordHairlineInput
          id="signup-password"
          label="PASSWORD"
          autoComplete="new-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="Minimum 8 characters"
        />

        <div data-auth-reveal className="pt-0.5">
          <AuthSquareCheckbox
            id="signup-ledger"
            checked={acceptLedger}
            onChange={setAcceptLedger}
            label="Receive private batch releases & olfactory journal notes"
          />
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="border-l border-[#C8A96A] pl-3 text-xs font-light text-[#E3A5B0]"
          >
            {errorMsg}
          </p>
        )}

        <div className="pt-1">
          <AuthSubmitButton
            loading={loading}
            label="CREATE ACCOUNT →"
            loadingLabel="CREATING PROFILE..."
          />
        </div>
      </form>
    </AuthSplitShell>
  );
}
