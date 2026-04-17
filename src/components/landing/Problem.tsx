export function Problem() {
  const items: ReadonlyArray<{ title: string; body: string }> = [
    {
      title: "Blank slate in every chat",
      body: "Every new chat is a blank slate.",
    },
    {
      title: "Context repetition drains time",
      body: "You rewrite the same context, correct the same tone, relist the same tools.",
    },
    {
      title: "The root cause is memory",
      body: "That is not a model problem. That is a memory problem.",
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
            quietly and costs you real hours every month. That is not a model
            problem. That is a memory problem.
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
