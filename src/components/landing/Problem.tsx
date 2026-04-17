export function Problem() {
  const items: ReadonlyArray<{ title: string; body: string }> = [
    {
      title: "Blank slate in every chat",
      body: "Open ChatGPT, Claude, or Cursor and none of them know who you are. Session one or session one hundred, it's the same cold start.",
    },
    {
      title: "You're the context engine",
      body: "Every preamble you type is unpaid work. Fifteen minutes here, twenty there. Across a year, it's weeks.",
    },
    {
      title: "Your voice drifts",
      body: "Without a source of truth, your AI guesses at your tone. Output slowly turns into something you have to rewrite by hand.",
    },
  ];

  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="w-full border-b bg-muted/30"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase sm:text-sm">
            The problem
          </p>
          <h2
            id="problem-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            Your AI forgets you every time.
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Every new chat is a blank slate. You rewrite the same context,
            correct the same tone, relist the same tools. The work piles up
            quietly and costs you real hours every month.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-2 rounded-xl border bg-background p-5"
            >
              <h3 className="font-heading text-base font-medium">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
