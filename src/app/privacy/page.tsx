import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | MaaS",
};

export default function PrivacyPage() {
  return (
    <main className="flex flex-1">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-16 sm:py-20">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Privacy policy coming soon.
        </p>
      </div>
    </main>
  );
}
