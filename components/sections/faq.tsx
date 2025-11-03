"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const FAQ = () => {
  const items = [
    {
      q: "How long does clearance usually take?",
      a: "For standard containers and parcels in Misurata Free Zone, clearance usually takes between 24–48 hours once all documents are in order.",
    },
    {
      q: "Can you deliver outside Misurata and Tripoli?",
      a: "Yes. We coordinate domestic transport to most major Libyan cities and industrial areas using our trusted truck network.",
    },
    {
      q: "Which documents do you need to start?",
      a: "Typically we need commercial invoice, packing list, BL / AWB, and any specific certificates required for the goods type.",
    },
    {
      q: "How do I track my shipment?",
      a: "You receive a tracking ID and regular updates via WhatsApp or email, covering customs status, port handling, and delivery.",
    },
  ];

  return (
    <section
      id="faq"
      className="w-full border-t border-border bg-background py-16">
      <div className="mx-auto max-w-6xl space-y-6 px-4">
        <div className="space-y-2 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            FAQ
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Questions before{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              you ship
            </span>
            ?
          </h2>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">
            Here are the most common questions teams ask us when shipping
            through Misurata Free Zone.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="space-y-3"
          defaultValue="item-0">
          {items.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`item-${index}`}
              className="border-none">
              <div className="overflow-hidden rounded-2xl border border-border bg-card/90 ">
                <AccordionTrigger className="px-4 py-3 text-left text-sm text-foreground hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="border-t border-border px-4 pb-4 pt-3 text-xs text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </div>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="pt-2 text-center text-xs text-muted-foreground">
          Still not sure? Add your question in the quote form and we&apos;ll
          reply with a detailed answer for your case.
        </p>
      </div>
    </section>
  );
};

export default FAQ;
