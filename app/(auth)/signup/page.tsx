import type { Metadata } from "next";
import { SignupClient } from "@/components/auth/SignupClient";

export const metadata: Metadata = {
  title: "Create Account | Aire Bliss",
  description:
    "Join the Aire Bliss atelier for access to private extrait releases, saved addresses, and bespoke allocations.",
};

export default function SignupPage() {
  return <SignupClient />;
}
