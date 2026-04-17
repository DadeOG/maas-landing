import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function Solution() {
  const features: ReadonlyArray<{ title: string; body: string }> = [
    {
      title: "Private repo, yours forever",
      body: "Your memory lives in a private GitHub repo under your account. Cancel anytime and keep the whole thing.",
    },
    {
      title: "Portable across every AI",
      body: "Plain markdown any model can read. Works with Claude, ChatGPT, Cursor, Perplexity, whatever comes next.",
    },
    {
      title: "Updated without you lifting a finger",
      body: "We maintain the repo on a regular cadence. Session logs capture decisions. You review, we write.",
    },
    {
      title: "No context preambles, ever",
      body: "Your AI already knows your business, your voice, your stack. Stop explaining yourself in every chat.",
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
            A memory layer your AI actually uses.
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            You hand us your context once. We build a private repo of markdown
            files that any AI agent can read. Your tools pick it up
            automatically. No plugins, no vendor lock-in, no API tax.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.body}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Built for portability, compatibility, and long-term continuity.
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
