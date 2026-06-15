import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getFaqs } from "@/lib/data";

export function FaqSection() {
  const faqs = getFaqs();
  return (
    <Section id="faq" className="bg-cream">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered." />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="flex flex-col gap-0">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`item-${i}`}
                className="border-[3px] border-b-0 border-ink last:border-b-[3px] bg-paper"
              >
                <AccordionTrigger className="px-5 py-4 font-bold hover:bg-yellow hover:no-underline [&[data-state=open]]:bg-yellow">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="border-t-[2px] border-ink/20 px-5 pb-4 pt-3 font-medium text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
        <p className="mt-8 font-medium text-center text-sm text-muted-foreground">
          Still curious?{" "}
          <Link href="/contact" className="font-black text-ink underline decoration-2 underline-offset-2 hover:text-red">
            Talk to the team →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
