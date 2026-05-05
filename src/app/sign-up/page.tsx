import type { Metadata } from "next";

import { AuthNav } from "@/components/auth/auth-nav";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Sign Up | CodeForge",
  description: "Create your CodeForge account.",
};

export default function SignUpPage() {
  return (
    <>
      <AuthNav />
      <main className="relative min-h-screen overflow-hidden px-5 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top,_rgba(255,79,162,0.18),_transparent_60%)]" />
        <div className="absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-[#ff4fa2]/10 blur-[140px]" />

        <div className="relative mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl items-center justify-center">
          <SignUpForm />
        </div>
      </main>
    </>
  );
}
