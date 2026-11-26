import type { Metadata } from "next";
import { LoginClient } from "@/components/auth/LoginClient";

export const metadata: Metadata = {
  title: "Member Sign In | Aire Bliss",
  description:
    "Sign in to access your Aire Bliss fragrance wardrobe, saved addresses, and private small-batch allocations.",
};

export default function LoginPage() {
  return <LoginClient />;
}
