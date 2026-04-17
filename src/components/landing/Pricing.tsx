import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Tier = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: ReadonlyArray<string>;
  ctaLabel: string;
  highlighted?: boolean;
  mostPopular?: boolean;
};

// TODO: During beta, consider swapping visible prices for a "Join waitlist" gated display. Revisit when beta opens.
const tiers: ReadonlyArray<Tier> = [
  {
    name: "Foundation",
    price: "$199",
    cadence: "/month",
    description:
      "For the solo operator who just wants their AI to stop starting from zero.",
    features: [
      "Private memory repo",
      "Discovery call",
      "Initial build",
      "Monthly refresh",
      "Email support",
    ],
    ctaLabel: "Join the waitlist",
  },
  {
    name: "Active Memory",
    price: "$399",
    cadence: "/month",
    description:
      "For working pros juggling a handful of live projects across multiple tools.",
    features: [
      "Everything in Foundation",
      "Weekly refresh",
      "Session-closer setup",
      "Priority support",
    ],
    ctaLabel: "Join the waitlist",
    highlighted: true,
    mostPopular: true,
  },
  {
    name: "Full Intelligence",
    price: "$799",
    cadence: "/month",
    description:
      "For small teams and studios with layered context and real complexity.",
    features: [
      "Everything in Active Memory",
      "Continuous refresh",
      "Multi-project architecture",
      "Quarterly strategy review",
    ],
    ctaLabel: "Join the waitlist",
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="w-full border-b"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase sm:text-sm">
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            Pick the tier that fits. Grow into the next one.
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Month to month. No contracts. Founding cohort locks in 20% off every
            tier for life.
          </p>
        </div>
        <div className="rounded-lg bg-primary/10 px-4 py-3 text-sm text-primary">
          <strong>Founding cohort pricing:</strong> 20% off every tier, every
          month, for as long as you stay. First 10 seats only.
        </div>
        <div
          role="list"
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              role="listitem"
              className={
                tier.highlighted
                  ? "ring-2 ring-primary"
                  : undefined
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{tier.name}</CardTitle>
                  {tier.mostPopular ? <Badge>Most popular</Badge> : null}
                </div>
                <CardDescription>{tier.description}</CardDescription>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-heading text-3xl font-semibold text-foreground">
                    {tier.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {tier.cadence}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2 text-sm">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 inline-block size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={tier.highlighted ? "default" : "outline"}
                >
                  <a href="#waitlist">{tier.ctaLabel}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <Card className="mt-2 bg-muted/30">
          <CardHeader>
            <CardTitle>DIY Kit</CardTitle>
            <CardDescription>
              For the technically-inclined who&apos;d rather run it themselves.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <div className="mb-3 flex items-baseline gap-1">
              <span className="font-heading text-3xl font-semibold text-foreground">
                $97
              </span>
              <span className="text-sm text-muted-foreground">one-time</span>
            </div>
            <ul className="flex flex-col gap-2 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>Template repo</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>Onboarding guide</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>Session-closer script</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>Decision log format</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline">
              <a href="#waitlist">Join the waitlist</a>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
