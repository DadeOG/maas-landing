import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqEntry = {
  id: string;
  question: string;
  answer: string;
};

const faqs: ReadonlyArray<FaqEntry> = [
  {
    id: "faq-1",
    question: "Who owns my memory?",
    answer:
      "You do. It lives in a private repo under your account from day one. If you cancel, you walk out with the whole thing.",
  },
  {
    id: "faq-2",
    question: "How is this different from ChatGPT Memory or Claude Projects?",
    answer:
      "Those live inside one app. Yours lives in portable files any AI can read. Switch models, switch tools, your memory comes with you.",
  },
  {
    id: "faq-3",
    question: "Do I need to be technical?",
    answer:
      "No. We handle the setup. You review and approve. If you can send an email, you can use this.",
  },
  {
    id: "faq-4",
    question: "What data do you see?",
    answer:
      "Only what you share in the discovery call and the docs you hand us. No API keys. No passwords. No customer data unless you specifically ask for it.",
  },
  {
    id: "faq-5",
    question: "Can I cancel anytime?",
    answer:
      "Yes. Month to month, no contracts, no gotchas. You keep the memory on the way out.",
  },
  {
    id: "faq-6",
    question: "How fast does the memory actually save time?",
    answer:
      "The first payoff is immediate: you stop writing context preambles. The bigger payoff compounds as your AI starts referencing past decisions and project details without being asked.",
  },
  {
    id: "faq-7",
    question: "$199 a month feels like a lot. Is it worth it?",
    answer:
      "Do the math. If MaaS saves you 20 minutes per AI session and you use AI five times a week, that's seven hours a month back. For anyone whose time is worth more than $29 an hour, it pays for itself. That's before you count the quality lift from consistent voice and context-aware output.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full border-b bg-muted/30"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase sm:text-sm">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            Questions worth answering.
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            If you&apos;re still reading, these are probably on your mind.
          </p>
        </div>
        <Accordion>
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>
                <span>{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent>
                <p>{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
