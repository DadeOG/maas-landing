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

const tiers: ReadonlyArray<Tier> = [
  {
    name: "Tier one name goes here",
    price: "$0",
    cadence: "per month",
    description: "Short description of tier one goes here.",
    features: [
      "Feature one goes here",
      "Feature two goes here",
      "Feature three goes here",
    ],
    ctaLabel: "Call to action goes here",
  },
  {
    name: "Tier two name goes here",
    price: "$00",
    cadence: "per month",
    description: "Short description of tier two goes here.",
    features: [
      "Feature one goes here",
      "Feature two goes here",
      "Feature three goes here",
      "Feature four goes here",
    ],
    ctaLabel: "Call to action goes here",
    highlighted: true,
  },
  {
    name: "Tier three name goes here",
    price: "$000",
    cadence: "per month",
    description: "Short description of tier three goes here.",
    features: [
      "Feature one goes here",
      "Feature two goes here",
      "Feature three goes here",
      "Feature four goes here",
      "Feature five goes here",
    ],
    ctaLabel: "Call to action goes here",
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
            Section label goes here
          </p>
          <h2
            id="pricing-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            Pricing section heading goes here
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Supporting paragraph about pricing goes here.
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
                <CardTitle>
                  <h3>{tier.name}</h3>
                </CardTitle>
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
            <CardTitle>
              <h3>DIY kit card title goes here</h3>
            </CardTitle>
            <CardDescription>
              Short description of the self-serve do-it-yourself option goes
              here.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Additional details about the DIY option go here, including what is
            included and who it is intended for.
          </CardContent>
          <CardFooter>
            <Button variant="outline">
              <a href="#waitlist">DIY call to action goes here</a>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
