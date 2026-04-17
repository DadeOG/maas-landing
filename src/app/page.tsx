import {
  FAQ,
  Footer,
  Hero,
  HowItWorks,
  Pricing,
  Problem,
  Solution,
  WaitlistCTA,
} from "@/components/landing";

export default function Home() {
  return (
    <>
      <main id="main" className="flex flex-1 flex-col">
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  );
}
