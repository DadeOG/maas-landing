export function HowItWorks() {
  const steps: ReadonlyArray<{ title: string; body: string }> = [
    {
      title: "Discovery",
      body: "A 30-minute call to map what your AI needs to know. Business, voice, tools, current projects.",
    },
    {
      title: "Build",
      body: "We create your private memory repo and populate it from the discovery call plus any docs you hand us.",
    },
    {
      title: "Connect",
      body: "We help you wire it to the tools you already use. If your AI reads text, it reads your memory.",
    },
    {
      title: "Maintain",
      body: "A session-closer script captures new decisions at the end of each work session. We review and refresh on your tier cadence.",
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
            From discovery to maintenance, we set up the memory system so your
            tools stop resetting context every session.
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
