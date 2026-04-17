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
          AI Memory as a Service
        </p>
        <h1
          id="hero-heading"
          className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Your AI should already know you.
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          Stop explaining your brand, your voice, and your business to a blank
          slate every time you open a chat. MaaS gives your AI a memory you own,
          so it shows up ready to work.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg">
            <a href="#waitlist">Join the waitlist</a>
          </Button>
          <Button size="lg" variant="outline">
            <a href="#pricing">Get the DIY Kit ($97)</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
