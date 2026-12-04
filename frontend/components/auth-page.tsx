import { useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  PenTool,
  Sparkles,
} from "lucide-react";
import { accountLinks } from "@/lib/site-content";
import { SignupHive } from "./signup-hive";
import { ThemeToggle } from "./theme-toggle";
import "./auth-animation.css";

type Mode = "login" | "signup";

export function AuthPage({ mode }: { mode: Mode }) {
  const signup = mode === "signup";
  const title = signup ? "Create your account" : "Welcome back";
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const submitting = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      if (response.ok) {
        setComplete(true);
      } else {
        const result = await response.json();
        setError(
          typeof result.detail === "string"
            ? result.detail
            : "Check your details and try again.",
        );
      }
    } catch {
      setError("Couldn’t reach Hatch. Try again in a moment.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={
        signup
          ? "grid min-h-dvh grid-cols-1 bg-background min-[900px]:grid-cols-[1fr_0.94fr]"
          : "grid min-h-dvh grid-cols-1 bg-background lg:grid-cols-[1fr_0.94fr]"
      }
    >
      <div className="flex min-w-0 flex-col px-6 py-6 sm:px-12 sm:py-9 lg:px-14">
        <div className="flex items-center justify-between gap-4">
          <a
            href="/"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-(--text-secondary) hover:text-accent"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back to Hatch
          </a>
          <ThemeToggle />
        </div>
        <div className="mx-auto w-full max-w-[400px] py-12 sm:py-16 lg:my-auto">
          <p className="mb-5 flex items-center gap-2 text-2xl font-bold tracking-tight text-accent">
            <span className="grid size-9 place-items-center rounded-xl bg-(--accent-soft)">
              <Sparkles size={19} aria-hidden="true" />
            </span>
            Hatch
          </p>
          <h1 className="text-[clamp(2.3rem,6vw,3.3rem)] font-bold leading-[1.04]">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-(--text-secondary)">
            {signup
              ? "Find the people you want to build with."
              : "Log in to keep building with Hatch."}
          </p>
          {complete ? (
            <div className="mt-7 grid gap-4">
              <p
                role="status"
                className="flex items-center gap-2 text-sm font-semibold text-accent"
              >
                <Check size={18} aria-hidden="true" />
                {signup ? "Your account is ready." : "You’re logged in."}
              </p>
              <a
                href="/dashboard"
                className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#713be2] px-5 py-3 font-semibold text-white hover:bg-[#5d27cd]"
              >
                Go to dashboard <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              <form
                method="post"
                onSubmit={submit}
                className="mt-7 grid gap-4"
                aria-busy={pending}
              >
                {signup && (
                  <AuthField
                    name="name"
                    label="Name"
                    autoComplete="name"
                    maxLength={80}
                  />
                )}
                <AuthField
                  name="email"
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                />
                <AuthField
                  name="password"
                  label="Password"
                  type="password"
                  autoComplete={signup ? "new-password" : "current-password"}
                  minLength={signup ? 12 : undefined}
                  maxLength={128}
                  hint={signup ? "Use at least 12 characters." : undefined}
                />
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800 dark:bg-red-950 dark:text-red-200"
                  >
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={pending}
                  className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#753ee7] to-[#5726c4] px-5 py-3 font-semibold text-white shadow-[0_8px_20px_#713be230] hover:from-[#6932d9] hover:to-[#4a1db3] disabled:cursor-wait disabled:opacity-70"
                >
                  {pending ? "Working…" : signup ? "Sign up" : "Log in"}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </form>
              <p className="mt-6 text-sm text-(--text-secondary)">
                {signup ? "Already have an account?" : "New to Hatch?"}{" "}
                <a
                  className="font-bold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                  href={signup ? accountLinks.login : accountLinks.signup}
                >
                  {signup ? "Log in" : "Sign up"}
                </a>
              </p>
            </>
          )}
        </div>
      </div>
      {signup ? (
        <SignupHive />
      ) : (
        <div
          aria-hidden="true"
          className="relative isolate mx-3 mb-3 grid min-h-64 place-items-center overflow-hidden rounded-[2rem] bg-[#f1e9ff] dark:bg-[#271b38] sm:mx-5 sm:mb-5 lg:my-4 lg:mr-4 lg:ml-0"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,white_0%,transparent_65%),radial-gradient(ellipse_at_90%_100%,#efd3eb_0%,transparent_58%)] dark:bg-[radial-gradient(ellipse_at_50%_42%,#493066_0%,transparent_67%),radial-gradient(ellipse_at_90%_100%,#3d243c_0%,transparent_58%)]" />
          <div className="grid w-full justify-items-center px-6 py-7 text-center">
            <div className="relative isolate mx-auto grid w-full max-w-[25rem] grid-cols-2 gap-2 px-2 pt-5 pb-12 sm:gap-4 sm:px-4 sm:pt-10 sm:pb-16">
              <div className="auth-match-card auth-match-left grid min-w-0 justify-items-start gap-2 rounded-2xl border border-(--border) bg-(--surface-raised) p-3 text-left shadow-[0_16px_32px_#27134124] sm:gap-3 sm:p-5">
                <span className="grid size-9 place-items-center rounded-xl bg-(--accent-soft) text-accent sm:size-11">
                  <Code2 size={21} />
                </span>
                <span className="text-sm font-bold sm:text-base">
                  Developer
                </span>
                <span className="rounded-md bg-(--surface) px-2 py-1 text-xs text-(--text-secondary)">
                  React
                </span>
              </div>
              <div className="auth-match-card auth-match-right grid min-w-0 justify-items-start gap-2 rounded-2xl border border-(--border) bg-(--surface-raised) p-3 text-left shadow-[0_16px_32px_#27134124] sm:gap-3 sm:p-5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#f8e2ef] text-[#823467] sm:size-11 dark:bg-[#482841] dark:text-[#f3b4df]">
                  <PenTool size={21} />
                </span>
                <span className="text-sm font-bold sm:text-base">Designer</span>
                <span className="rounded-md bg-(--surface) px-2 py-1 text-xs text-(--text-secondary)">
                  Figma
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-7 flex justify-center sm:bottom-9">
                <span className="auth-match-badge inline-flex items-center gap-2 rounded-full bg-[#6230cf] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-[0_6px_18px_#6230cf48] sm:text-sm">
                  <Sparkles size={15} /> It’s a match
                </span>
              </div>
            </div>
            <p className="max-w-[15ch] text-2xl font-bold leading-tight tracking-tight text-[#31204b] dark:text-[#f3e8ff] sm:text-3xl">
              Big ideas hatch together.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

function AuthField({
  name,
  label,
  hint,
  ...input
}: {
  name: string;
  label: string;
  hint?: string;
  type?: string;
  autoComplete: string;
  minLength?: number;
  maxLength: number;
}) {
  return (
    <div className="grid gap-1.5">
      <label
        htmlFor={name}
        className="text-sm font-semibold text-(--text-primary)"
      >
        {label}
      </label>
      <input
        {...input}
        name={name}
        id={name}
        required
        aria-describedby={hint ? `${name}-hint` : undefined}
        className="min-h-12 w-full rounded-xl border border-(--border) bg-(--surface-raised) px-3.5 text-base text-(--text-primary) focus-visible:border-accent focus-visible:outline-offset-2"
      />
      {hint && (
        <p id={`${name}-hint`} className="text-xs text-(--text-secondary)">
          {hint}
        </p>
      )}
    </div>
  );
}
