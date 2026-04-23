"use client";

import { useState } from "react";
import Section from "@/components/layout/Section";
import { cn } from "@/lib/utils/cn";

const faqs = [
  {
    question: "FAQ question 1",
    answer:
      "Once you approve the quote, we move forward with the repair. We use only high-quality, manufacturer-approved parts to ensure long-term performance and durability. Most repairs are completed on-site during the first visit, minimizing disruption to your daily routine.",
  },
  {
    question: "How quickly can you come to my home?",
    answer:
      "We offer same-day and next-day appointments in most cases. Once you contact us, we schedule the earliest available time that works for you.",
  },
  {
    question: "Do you offer a warranty on repairs?",
    answer:
      "Yes, all our repairs come with a satisfaction guarantee. We stand behind our work and use manufacturer-approved parts to ensure lasting results.",
  },
  {
    question: "Which appliance brands do you service?",
    answer:
      "We service all major appliance brands including Samsung, LG, Whirlpool, GE, Bosch, Frigidaire, and many more.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Cleveland, Parma, Strongsville, Westlake, Brunswick, Medina, Seven Hills, North Olmsted, and the surrounding Greater Cleveland area.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-heading font-bold text-black" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.15 }}>
            FAQ
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={cn(
                "rounded-2xl border transition-all",
                openIndex === i ? "border-primary bg-primary/5" : "border-dark-grey/30 bg-white"
              )}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-heading font-bold text-black text-lg pr-4">
                  {faq.question}
                </span>
                <div className={cn(
                  "shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors",
                  openIndex === i ? "bg-primary" : "bg-light-grey"
                )}>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={openIndex === i ? "white" : "#141414"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className={cn("transition-transform", openIndex === i ? "rotate-45" : "")}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
              </button>

              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p className="font-body text-text-secondary text-base leading-6">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
