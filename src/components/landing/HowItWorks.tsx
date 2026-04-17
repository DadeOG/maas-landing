export function HowItWorks() {
  const steps: ReadonlyArray<{ title: string; body: string }> = [
    {
      title: "Discovery call",
      body: "A 30-minute conversation. We map what your AI needs to know about you: your business, your voice, your tools, what you're working on.",
    },
    {
      title: "Build",
      body: "We turn the call into your memory. Context files, brand voice, tool stack, active projects. Ready inside 48 hours.",
    },
    {
      title: "Connect",
      body: "We wire it into the tools you already use. If your AI can read text, it can read your memory. No migrations. No IT ticket.",
    },
    {
      title: "Keep it fresh",
      body: "Every session feeds new decisions back into the memory. We refresh on your cadence. You review what changed.",
    },
  ];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="w-full border-b bg-muted/30"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase sm:text-sm">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            Four steps. Then you stop repeating yourself.
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            A quick call, a focused build, a handoff to your tools, and a steady
            drumbeat of upkeep so it never gets stale.
          </p>
        </div>
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {steps.map((step, idx) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 rounded-xl border bg-background p-5"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
              >
                {idx + 1}
              </span>
              <h3 className="font-heading text-base font-medium">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
