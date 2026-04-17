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
      title: "Feature one goes here",
      body: "Placeholder description of the first feature.",
    },
    {
      title: "Feature two goes here",
      body: "Placeholder description of the second feature.",
    },
    {
      title: "Feature three goes here",
      body: "Placeholder description of the third feature.",
    },
    {
      title: "Feature four goes here",
      body: "Placeholder description of the fourth feature.",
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
            Section label goes here
          </p>
          <h2
            id="solution-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            Solution section heading goes here
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Supporting paragraph describing the solution goes here.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle>
                  <h3>{feature.title}</h3>
                </CardTitle>
                <CardDescription>{feature.body}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Additional detail goes here.
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
