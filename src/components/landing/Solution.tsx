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
      title: "Portable by design",
      body: "Plain markdown files in a private GitHub repo. No proprietary format. If you leave, the memory leaves with you.",
    },
    {
      title: "Works with your stack",
      body: "Cursor, Claude, ChatGPT, Notion AI, anything that reads text. No plugins to maintain.",
    },
    {
      title: "Managed, not DIY",
      body: "We handle onboarding, updates, and the session-closer script that keeps your memory fresh. You keep working.",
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
            One memory. Every tool.
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            MaaS gives you a private memory repo that any AI can read. Your
            identity, your business, your voice, your active projects, your
            decisions. We build it with you, we keep it current, and you own
            it.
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
