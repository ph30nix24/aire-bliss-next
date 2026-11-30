"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import {
  HairlineInput,
  PasswordHairlineInput,
} from "@/components/auth/AuthFormPrimitives";
import { GENDER_OPTIONS, type MemberGender } from "@/lib/account";

export function ProfileDetailsSection() {
  const { memberProfile, updateMemberProfile } = useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const [fullName, setFullName] = useState(memberProfile.fullName);
  const [email, setEmail] = useState(memberProfile.email);
  const [phone, setPhone] = useState(memberProfile.phone);
  const [gender, setGender] = useState<MemberGender>(memberProfile.gender);

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handleProfileSubmit = (event: FormEvent) => {
    event.preventDefault();
    setProfileError(null);
    setProfileSaved(false);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setProfileError("Please enter your full name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setProfileError("Please enter a valid email address.");
      return;
    }
    if (trimmedPhone && trimmedPhone.replace(/\D/g, "").length < 7) {
      setProfileError("Please enter a valid phone number.");
      return;
    }

    setSavingProfile(true);
    window.setTimeout(() => {
      updateMemberProfile({
        fullName: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        gender,
      });
      setSavingProfile(false);
      setProfileSaved(true);
    }, 350);
  };

  const togglePasswordSection = () => {
    setPasswordOpen((prev) => !prev);
    setPasswordError(null);
    setPasswordSaved(false);
    window.setTimeout(() => refreshScrollTrigger(), 80);
  };

  const handlePasswordSubmit = (event: FormEvent) => {
    event.preventDefault();
    setPasswordError(null);
    setPasswordSaved(false);

    if (!currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("New password must contain at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setSavingPassword(true);
    window.setTimeout(() => {
      setSavingPassword(false);
      setPasswordSaved(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }, 400);
  };

  return (
    <section aria-labelledby="account-profile-heading" className="max-w-2xl">
      <div>
        <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#C8A96A]">
          01 / PERSONAL LEDGER
        </p>
        <h2
          id="account-profile-heading"
          className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-[#F3EFE6]"
        >
          Profile Details
        </h2>
        <p className="mt-2.5 text-sm font-light leading-relaxed text-[#9A9288]">
          Maintain your private atelier identity, correspondence address, and
          security preferences.
        </p>
      </div>

      {/* Primary Editorial Form */}
      <form
        onSubmit={handleProfileSubmit}
        noValidate
        className="mt-10 space-y-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          <HairlineInput
            id="account-full-name"
            label="FULL NAME"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (profileError) setProfileError(null);
              if (profileSaved) setProfileSaved(false);
            }}
            placeholder="Anuj Mehta"
          />

          <HairlineInput
            id="account-email"
            label="EMAIL ADDRESS"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (profileError) setProfileError(null);
              if (profileSaved) setProfileSaved(false);
            }}
            placeholder="anuj@airebliss.in"
          />
        </div>

        <HairlineInput
          id="account-phone"
          label="PHONE NUMBER"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (profileError) setProfileError(null);
            if (profileSaved) setProfileSaved(false);
          }}
          placeholder="+91 98204 51290"
        />

        {/* Minimal Hairline Gender Selector */}
        <div>
          <p
            id="account-gender-label"
            className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]"
          >
            GENDER
          </p>
          <div
            role="radiogroup"
            aria-labelledby="account-gender-label"
            className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            {GENDER_OPTIONS.map((option) => {
              const selected = gender === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setGender(option);
                    if (profileSaved) setProfileSaved(false);
                  }}
                  className={`flex items-center justify-between rounded-none border px-4 py-3 text-left text-[11px] font-sans uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    selected
                      ? "border-[#C8A96A] bg-[#161310] text-[#F3EFE6]"
                      : "border-[#F3EFE6]/15 bg-transparent text-[#9A9288] hover:border-[#F3EFE6]/35 hover:text-[#F3EFE6]"
                  }`}
                >
                  <span>{option}</span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-none border ${
                      selected
                        ? "border-[#C8A96A] bg-[#C8A96A]"
                        : "border-[#F3EFE6]/30 bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {profileError && (
          <p
            role="alert"
            className="border-l border-[#C8A96A] pl-3 text-xs font-light text-[#E3A5B0]"
          >
            {profileError}
          </p>
        )}

        {profileSaved && (
          <p
            role="status"
            className="inline-flex items-center gap-2 border-l border-[#C8A96A] pl-3 text-xs font-light text-[#C8A96A]"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Your atelier profile details have been saved.</span>
          </p>
        )}

        <div className="pt-1">
          <button
            type="submit"
            disabled={savingProfile}
            className="rounded-none bg-[#F3EFE6] px-8 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.22em] text-[#0D0B09] transition-colors duration-300 hover:bg-[#C8A96A] inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
          >
            {savingProfile ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.7} />
                <span>SAVING CHANGES...</span>
              </>
            ) : (
              <span>SAVE CHANGES</span>
            )}
          </button>
        </div>
      </form>

      {/* Secondary Change Password Hairline Toggle Section */}
      <div className="mt-14 border-t border-[#F3EFE6]/12 pt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
              SECURITY CREDENTIALS
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#F3EFE6]">
              Password &amp; Access
            </h3>
            <p className="mt-1 text-xs font-light text-[#9A9288]">
              Update the private passphrase linked to your Aire Bliss account.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={passwordOpen}
            onClick={togglePasswordSection}
            className="self-start sm:self-center shrink-0 rounded-none border border-[#F3EFE6]/20 px-5 py-3 text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
          >
            {passwordOpen ? "CLOSE" : "CHANGE PASSWORD"}
          </button>
        </div>

        {passwordOpen && (
          <form
            onSubmit={handlePasswordSubmit}
            noValidate
            className="mt-8 border-t border-[#F3EFE6]/10 pt-8 space-y-7"
          >
            <PasswordHairlineInput
              id="account-current-password"
              label="CURRENT PASSWORD"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                if (passwordError) setPasswordError(null);
                if (passwordSaved) setPasswordSaved(false);
              }}
              placeholder="Enter current password"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
              <PasswordHairlineInput
                id="account-new-password"
                label="NEW PASSWORD"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                  if (passwordSaved) setPasswordSaved(false);
                }}
                placeholder="Minimum 8 characters"
              />

              <PasswordHairlineInput
                id="account-confirm-password"
                label="CONFIRM NEW PASSWORD"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                  if (passwordSaved) setPasswordSaved(false);
                }}
                placeholder="Re-enter new password"
              />
            </div>

            {passwordError && (
              <p
                role="alert"
                className="border-l border-[#C8A96A] pl-3 text-xs font-light text-[#E3A5B0]"
              >
                {passwordError}
              </p>
            )}

            {passwordSaved && (
              <p
                role="status"
                className="inline-flex items-center gap-2 border-l border-[#C8A96A] pl-3 text-xs font-light text-[#C8A96A]"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Your password has been updated.</span>
              </p>
            )}

            <div>
              <button
                type="submit"
                disabled={savingPassword}
                className="rounded-none border border-[#C8A96A] bg-transparent px-7 py-3.5 text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#0D0B09] transition-colors inline-flex items-center gap-2.5 cursor-pointer disabled:opacity-65"
              >
                {savingPassword ? (
                  <>
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      strokeWidth={1.7}
                    />
                    <span>UPDATING...</span>
                  </>
                ) : (
                  <span>UPDATE PASSWORD →</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
