import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function Solution() {
  const features: ReadonlyArray<{ title: string; body: string }> = [
    {
      title: "Yours, forever.",
      body: "Your memory lives in a private space under your account. Cancel anytime and you walk out with all of it.",
    },
    {
      title: "Works with any AI tool.",
      body: "Built in plain text any model can read. Claude, ChatGPT, Cursor, Perplexity, and whatever comes next.",
    },
    {
      title: "Maintained for you.",
      body: "We review and refresh on your tier's cadence. You make the decisions. We write them down.",
    },
    {
      title: "No more preambles.",
      body: "Your AI already knows your business, your voice, and your stack. Stop introducing yourself to a tool you use every day.",
    },
  ];

  return (
    <section
      id="solution"
      aria-labelledby="solution-heading"
      className="w-full border-b"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase sm:text-sm">
            The solution
          </p>
          <h2
            id="solution-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            A memory your AI actually uses.
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Hand us your context once. We build you a private memory that every
            AI tool reads automatically. No plugins to install, no platforms to
            marry, no new skill required on your end.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
