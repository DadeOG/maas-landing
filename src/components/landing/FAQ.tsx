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
    question: "Who owns my memory repo?",
    answer:
      "You do. It lives in a private GitHub repo under your account. If you cancel, you keep everything.",
  },
  {
    id: "faq-2",
    question: "How is this different from ChatGPT memory or Claude projects?",
    answer:
      "Those live inside one app. Yours lives in portable files any AI can read. Switch models, switch tools, the memory comes with you.",
  },
  {
    id: "faq-3",
    question: "Do I need to be technical?",
    answer: "No. We handle setup and updates. You review and approve.",
  },
  {
    id: "faq-4",
    question: "What data do you see?",
    answer:
      "What you share in the discovery call and the docs you hand us. Nothing else. No API keys, no passwords, no customer data unless you ask for it.",
  },
  {
    id: "faq-5",
    question: "Can I cancel anytime?",
    answer:
      "Yes. Month to month, no contract. You keep the repo on the way out.",
  },
  {
    id: "faq-6",
    question: "How fast does the memory actually save time?",
    answer:
      "The first payoff is immediate. You stop writing context preambles. The deeper payoff compounds as your AI starts referencing past decisions and project context without being asked.",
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
            Frequently asked questions
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Everything you need to know before joining the waitlist.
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
