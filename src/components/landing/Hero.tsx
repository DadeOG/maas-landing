import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full border-b"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:py-20 md:py-28 lg:py-32">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase sm:text-sm">
          Eyebrow text goes here
        </p>
        <h1
          id="hero-heading"
          className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Hero headline goes here
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          Subhead explaining the product goes here. This is a placeholder
          paragraph describing what the product does and who it is for.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg">
            <a href="#waitlist">Primary call to action</a>
          </Button>
          <Button size="lg" variant="outline">
            <a href="#how-it-works">Secondary call to action</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
