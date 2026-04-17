export function HowItWorks() {
  const steps: ReadonlyArray<{ title: string; body: string }> = [
    {
      title: "Step one goes here",
      body: "Placeholder description of the first step in the workflow.",
    },
    {
      title: "Step two goes here",
      body: "Placeholder description of the second step in the workflow.",
    },
    {
      title: "Step three goes here",
      body: "Placeholder description of the third step in the workflow.",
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
            Section label goes here
          </p>
          <h2
            id="how-it-works-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            How it works heading goes here
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Supporting paragraph explaining the flow at a high level goes here.
          </p>
        </div>
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
