import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | MaaS",
};

export default function TermsPage() {
  return (
    <main className="flex flex-1">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-16 sm:py-20">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Terms of Service
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Terms coming soon.
        </p>
      </div>
    </main>
  );
}
