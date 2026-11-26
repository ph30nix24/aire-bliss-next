import type { Metadata } from "next";
import { VerifyEmailClient } from "@/components/auth/VerifyEmailClient";

export const metadata: Metadata = {
  title: "Verify Email | Aire Bliss",
  description:
    "Verify your email address with a six-digit atelier code to activate your Aire Bliss profile.",
};

export default function VerifyEmailPage() {
  return <VerifyEmailClient />;
}
