"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function WaitlistCTA() {
  const [email, setEmail] = useState<string>("");
  const [state, setState] = useState<SubmissionState>({ status: "idle" });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (trimmed.length === 0) {
      setState({
        status: "error",
        message: "Please enter an email address.",
      });
      return;
    }
    setState({ status: "submitting" });
    window.setTimeout(() => {
      setState({
        status: "success",
        message: "Confirmation message goes here.",
      });
      setEmail("");
    }, 400);
  }

  const feedbackMessage =
    state.status === "success" || state.status === "error"
      ? state.message
      : "";

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="w-full border-b"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-4 py-16 sm:py-20 md:items-center md:text-center">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase sm:text-sm">
          Section label goes here
        </p>
        <h2
          id="waitlist-heading"
          className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
        >
          Waitlist heading goes here
        </h2>
        <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
          Supporting paragraph describing what users get by joining goes here.
        </p>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full max-w-md flex-col gap-3 text-left"
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="waitlist-email">Email address</Label>
            <Input
              id="waitlist-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby="waitlist-feedback"
              aria-invalid={state.status === "error"}
              disabled={state.status === "submitting"}
            />
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={state.status === "submitting"}
          >
            {state.status === "submitting"
              ? "Submitting..."
              : "Call to action goes here"}
          </Button>
          <p
            id="waitlist-feedback"
            role="status"
            aria-live="polite"
            className="min-h-5 text-sm text-muted-foreground"
          >
            {feedbackMessage}
          </p>
        </form>
      </div>
    </section>
  );
}
