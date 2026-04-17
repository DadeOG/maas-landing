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
    question: "Question one goes here?",
    answer: "Answer to question one goes here.",
  },
  {
    id: "faq-2",
    question: "Question two goes here?",
    answer: "Answer to question two goes here.",
  },
  {
    id: "faq-3",
    question: "Question three goes here?",
    answer: "Answer to question three goes here.",
  },
  {
    id: "faq-4",
    question: "Question four goes here?",
    answer: "Answer to question four goes here.",
  },
  {
    id: "faq-5",
    question: "Question five goes here?",
    answer: "Answer to question five goes here.",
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
            Section label goes here
          </p>
          <h2
            id="faq-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl"
          >
            FAQ section heading goes here
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Supporting paragraph for the FAQ goes here.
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
