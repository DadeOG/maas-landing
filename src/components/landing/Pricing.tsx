import { Button } from "@/components/ui/button";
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
};

// TODO: During beta, consider swapping visible prices for a "Join waitlist" gated display. Revisit when beta opens.
const tiers: ReadonlyArray<Tier> = [
  {
    name: "Foundation",
    price: "$199",
    cadence: "/month",
    description: "Solo operators getting started with AI memory",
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
    description: "Working pros running 2 to 5 concurrent projects",
    features: [
      "Everything in Foundation",
      "Weekly refresh",
      "Session-closer setup",
      "Priority support",
    ],
    ctaLabel: "Join the waitlist",
    highlighted: true,
  },
  {
    name: "Full Intelligence",
    price: "$799",
    cadence: "/month",
    description: "Small teams and studios with complex context",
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
            Three tiers. One DIY option.
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Built for solo operators and small businesses that want the system
            without building it.
          </p>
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
                <CardTitle>{tier.name}</CardTitle>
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
              Technical operators who want the template and run it themselves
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
