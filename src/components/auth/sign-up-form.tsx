"use client";

import Link from "next/link";
import {
  BrainCircuit,
  Eye,
  EyeOff,
  Flame,
  Mail,
  PanelsTopLeft,
  PlaySquare,
  Trophy,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useMemo, useState } from "react";

type Strength = "empty" | "weak" | "fair" | "good" | "strong";

type Errors = {
  firstName?: string;
  email?: string;
  password?: string;
  terms?: string;
};

const perks = [
  {
    icon: PlaySquare,
    title: "6 languages, Chapter 1 free",
    description:
      "C++, Python, JavaScript, TypeScript, Go, and Rust with full Chapter 1 access on the free plan.",
    tone: "bg-[#ff4fa2]/12 text-[#ff77b6]",
  },
  {
    icon: BrainCircuit,
    title: "AI mentor from day one",
    description:
      "Twenty AI chat messages per day on free. Your personal guide lives beside the editor.",
    tone: "bg-emerald-300/10 text-emerald-300",
  },
  {
    icon: Flame,
    title: "Streaks, XP, and leaderboard",
    description:
      "Build consistency, track progress, and see how you rank against the rest of the community.",
    tone: "bg-amber-300/10 text-amber-300",
  },
  {
    icon: Trophy,
    title: "Real code execution",
    description:
      "Actual sandboxed runtimes, real output, and feedback loops that feel like a dev tool instead of a quiz.",
    tone: "bg-sky-300/10 text-sky-300",
  },
] as const;

const socialProof = [
  { initials: "AK", className: "bg-amber-300/15 text-amber-300" },
  { initials: "MR", className: "bg-slate-300/12 text-slate-300" },
  { initials: "RJ", className: "bg-cyan-300/10 text-cyan-300" },
  { initials: "+", className: "bg-[#ff4fa2]/12 text-[#ff77b6]" },
] as const;

function validateEmail(email: string) {
  return /\S+@\S+\.\S+/.test(email);
}

function getPasswordStrength(password: string): { score: number; label: Strength } {
  if (!password) {
    return { score: 0, label: "empty" };
  }

  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "weak" };
  if (score === 2) return { score, label: "fair" };
  if (score === 3) return { score, label: "good" };
  return { score, label: "strong" };
}

export function SignUpForm() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState<"idle" | "email" | "github" | "google">(
    "idle",
  );
  const [errors, setErrors] = useState<Errors>({});

  const isBusy = loading !== "idle";
  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const submitLabel = useMemo(() => {
    if (loading === "github") return "Connecting to GitHub...";
    if (loading === "google") return "Connecting to Google...";
    if (loading === "email") return "Creating account...";
    return "Create free account";
  }, [loading]);

  const strengthLabel = useMemo(() => {
    if (strength.label === "empty") return "Enter a password";
    if (strength.label === "weak") return "Weak";
    if (strength.label === "fair") return "Fair";
    if (strength.label === "good") return "Good";
    return "Strong";
  }, [strength.label]);

  const strengthColor =
    strength.label === "weak"
      ? "text-red-300"
      : strength.label === "fair"
        ? "text-amber-300"
        : strength.label === "good" || strength.label === "strong"
          ? "text-emerald-300"
          : "text-white/32";

  const runMockSuccess = (mode: "email" | "github" | "google") => {
    setErrors({});
    setLoading(mode);
    window.setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  const handleOauth = (provider: "github" | "google") => {
    runMockSuccess(provider);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Errors = {};
    const trimmedFirstName = firstName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedFirstName) {
      nextErrors.firstName = "First name is required.";
    }

    if (!validateEmail(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    if (!acceptedTerms) {
      nextErrors.terms = "Please agree before creating your account.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    runMockSuccess("email");
  };

  return (
    <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[360px_1fr] lg:items-start">
      <section className="hidden lg:block lg:pt-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ff4fa2]/25 bg-[#ff4fa2]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#ff77b6]">
          <span className="h-2 w-2 rounded-full bg-[#ff4fa2]" />
          Free forever · no credit card
        </div>

        <h1 className="mt-7 font-[family:var(--font-heading)] text-5xl font-semibold leading-[0.95] tracking-[-0.06em] text-white">
          Start writing code in <span className="text-[#ff4fa2]">minutes.</span>
        </h1>

        <div className="mt-8 space-y-5">
          {perks.map((perk) => {
            const Icon = perk.icon;

            return (
              <div key={perk.title} className="flex items-start gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${perk.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{perk.title}</p>
                  <p className="mt-1 text-sm leading-6 text-white/58">
                    {perk.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-4">
          <div className="flex">
            {socialProof.map((person, index) => (
              <div
                key={`${person.initials}-${index}`}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#13131f] text-xs font-semibold ${person.className} ${
                  index === 0 ? "" : "-ml-2"
                }`}
              >
                {person.initials}
              </div>
            ))}
          </div>
          <p className="text-sm text-white/55">
            <span className="font-semibold text-white">12,000+ developers</span>{" "}
            already learning on CodeForge
          </p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(19,19,31,0.98),rgba(12,12,20,0.98))] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:p-10">
        <h2 className="font-[family:var(--font-heading)] text-3xl font-semibold tracking-[-0.05em] text-white">
          Create your free account
        </h2>
        <p className="mt-2 text-sm text-white/55">No credit card required.</p>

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
            Or with email
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="firstName"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white/55"
              >
                First name
              </label>
              <input
                id="firstName"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                autoComplete="given-name"
                placeholder="Saunak"
                className={`h-11 w-full rounded-2xl border bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-white/28 ${
                  errors.firstName
                    ? "border-red-400/40"
                    : "border-white/10 focus:border-[#ff4fa2]/45"
                }`}
              />
              {errors.firstName ? (
                <p className="mt-2 text-xs text-red-200">{errors.firstName}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white/55"
              >
                Last name
              </label>
              <input
                id="lastName"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                autoComplete="family-name"
                placeholder="Official"
                className="h-11 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-white/28 focus:border-[#ff4fa2]/45"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="signUpEmail"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white/55"
            >
              Email address
            </label>
            <input
              id="signUpEmail"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              className={`h-11 w-full rounded-2xl border bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-white/28 ${
                errors.email
                  ? "border-red-400/40"
                  : "border-white/10 focus:border-[#ff4fa2]/45"
              }`}
            />
            {errors.email ? (
              <p className="mt-2 text-xs text-red-200">{errors.email}</p>
            ) : null}
          </div>

          <div className="mt-4">
            <label
              htmlFor="signUpPassword"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white/55"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="signUpPassword"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                className={`h-11 w-full rounded-2xl border bg-white/[0.04] px-4 pr-12 text-sm text-white outline-none transition placeholder:text-white/28 ${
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

            <div className="mt-3">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((bar) => {
                  const active = strength.score >= bar;
                  const tone =
                    strength.label === "weak"
                      ? "bg-red-400"
                      : strength.label === "fair"
                        ? "bg-amber-300"
                        : "bg-emerald-300";

                  return (
                    <div
                      key={bar}
                      className={`h-1 flex-1 rounded-full ${
                        active ? tone : "bg-white/8"
                      }`}
                    />
                  );
                })}
              </div>
              <p className={`mt-2 text-xs ${strengthColor}`}>{strengthLabel}</p>
            </div>
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setAcceptedTerms((current) => !current);
                setErrors((current) => ({ ...current, terms: undefined }));
              }}
              className="flex items-start gap-3 text-left"
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                  acceptedTerms
                    ? "border-[#ff4fa2] bg-[#ff4fa2] text-white"
                    : "border-white/12 bg-white/[0.04] text-transparent"
                }`}
              >
                ✓
              </span>
              <span className="text-xs leading-6 text-white/58">
                I agree to CodeForge&apos;s{" "}
                <Link href="#" className="text-[#ff77b6] hover:text-white">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-[#ff77b6] hover:text-white">
                  Privacy Policy
                </Link>
                . I&apos;m happy to receive learning tips and product updates.
              </span>
            </button>
            {errors.terms ? (
              <p className="mt-2 text-xs text-red-200">{errors.terms}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isBusy}
            className="mt-5 flex h-12 w-full items-center justify-center rounded-2xl bg-[#ff4fa2] text-sm font-semibold text-white shadow-[0_18px_60px_rgba(255,79,162,0.3)] transition hover:-translate-y-0.5 hover:bg-[#ff2d93] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitLabel}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-white/55">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-[#ff77b6] transition hover:text-white"
          >
            Sign in
          </Link>
        </p>
      </section>
    </div>
  );
}
