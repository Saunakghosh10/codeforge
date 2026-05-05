"use client";

import Link from "next/link";
import { AlertTriangle, Code2, Eye, EyeOff, Mail, PanelsTopLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, KeyboardEvent, useMemo, useState } from "react";

type Errors = {
  email?: string;
  password?: string;
  banner?: string;
};

function validateEmail(email: string) {
  return /\S+@\S+\.\S+/.test(email);
}

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState<"idle" | "email" | "github" | "google">(
    "idle",
  );
  const [errors, setErrors] = useState<Errors>({});

  const isBusy = loading !== "idle";

  const submitLabel = useMemo(() => {
    if (loading === "github") return "Connecting to GitHub...";
    if (loading === "google") return "Connecting to Google...";
    if (loading === "email") return "Signing in...";
    return "Sign in";
  }, [loading]);

  const runMockSuccess = (mode: "email" | "github" | "google") => {
    setLoading(mode);
    window.setTimeout(() => {
      router.push("/dashboard");
    }, 900);
  };

  const handleOauth = (provider: "github" | "google") => {
    setErrors({});
    runMockSuccess(provider);
  };

  const handleEmailSignIn = () => {
    const nextErrors: Errors = {};
    const trimmedEmail = email.trim();

    if (!validateEmail(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading("email");

    window.setTimeout(() => {
      if (trimmedEmail === "demo@codeforge.dev" && password === "password") {
        router.push("/dashboard");
        return;
      }

      setLoading("idle");
      setErrors({
        banner: "Invalid email or password. Try `demo@codeforge.dev` with `password`.",
      });
    }, 900);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleEmailSignIn();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleEmailSignIn();
    }
  };

  return (
    <div className="relative w-full max-w-[28rem] rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(19,19,31,0.98),rgba(12,12,20,0.98))] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:p-10">
      <div className="flex items-center justify-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff4fa2] text-white shadow-[0_12px_30px_rgba(255,79,162,0.3)]">
          <Code2 className="h-5 w-5" />
        </span>
        <span className="text-xl font-semibold tracking-[-0.03em] text-white">
          CodeForge
        </span>
      </div>

      <div className="mt-8 text-center">
        <h1 className="font-[family:var(--font-heading)] text-3xl font-semibold tracking-[-0.05em] text-white">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-white/55">
          Sign in to continue your learning journey.
        </p>
      </div>

      {errors.banner ? (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-400/8 px-4 py-3 text-sm text-red-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errors.banner}</span>
        </div>
      ) : null}

      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={() => handleOauth("github")}
          disabled={isBusy}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#24292e] text-white">
            <PanelsTopLeft className="h-4 w-4" />
          </span>
          Continue with GitHub
        </button>
        <button
          type="button"
          onClick={() => handleOauth("google")}
          disabled={isBusy}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#4285f4]">
            <Mail className="h-4 w-4" />
          </span>
          Continue with Google
        </button>
      </div>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs uppercase tracking-[0.2em] text-white/35">
          Or continue with email
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/65">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="you@example.com"
            autoComplete="email"
            className={`h-12 w-full rounded-2xl border bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-white/28 ${
              errors.email
                ? "border-red-400/40"
                : "border-white/10 focus:border-[#ff4fa2]/45"
            }`}
          />
          {errors.email ? (
            <p className="mt-2 text-xs text-red-200">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="password" className="block text-sm font-medium text-white/65">
              Password
            </label>
            <Link
              href="#"
              className="text-sm font-medium text-[#ff77b6] transition hover:text-white"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="••••••••"
              autoComplete="current-password"
              className={`h-12 w-full rounded-2xl border bg-white/[0.04] px-4 pr-12 text-sm text-white outline-none transition placeholder:text-white/28 ${
                errors.password
                  ? "border-red-400/40"
                  : "border-white/10 focus:border-[#ff4fa2]/45"
              }`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((current) => !current)}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-white/35 transition hover:text-white/70"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          {errors.password ? (
            <p className="mt-2 text-xs text-red-200">{errors.password}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isBusy}
          className="mt-2 flex h-12 w-full items-center justify-center rounded-2xl bg-[#ff4fa2] text-sm font-semibold text-white shadow-[0_18px_60px_rgba(255,79,162,0.3)] transition hover:-translate-y-0.5 hover:bg-[#ff2d93] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitLabel}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-white/55">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="font-medium text-[#ff77b6] transition hover:text-white">
          Create one free
        </Link>
      </p>

      <p className="mt-6 text-center text-xs text-white/32">
        By signing in you agree to our{" "}
        <Link href="#" className="hover:text-white/60">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="#" className="hover:text-white/60">
          Privacy
        </Link>
        .
      </p>
    </div>
  );
}
