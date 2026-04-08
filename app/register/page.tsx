"use client";

export const dynamic = 'force-dynamic';

import SectionHeader from "@/components/SectionHeader";
import PlayerRegistrationForm from "@/components/PlayerRegistrationForm";
import PrizePoolsBento from "@/components/PrizePoolsBento";
import FAQAccordion from "@/components/FAQAccordion";

export default function RegisterPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-4xl px-4 md:px-6 text-center">
          <SectionHeader
            headline="Player registration"
            subheadline="Create your player profile, join a roster, and pick your title. Fast verification. No drama."
          />
        </div>
      </section>

      <section className="py-20 animate-fade-in-up">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <PlayerRegistrationForm />
        </div>
      </section>

      <div className="animate-fade-in-up">
        <PrizePoolsBento />
      </div>

      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <FAQAccordion
            headline="Registration FAQ"
            subheadline="Quick answers before you submit."
            items={[
              {
                question: "Do I need a full team to register?",
                answer:
                  "No. You can register solo and we’ll share your info with captains looking for players.",
              },
              {
                question: "Can I enter multiple titles?",
                answer:
                  "Yes, but submit a separate registration per title and ensure schedule compatibility.",
              },
              {
                question: "How does roster verification work?",
                answer:
                  "We verify identity at check-in and confirm gamer tags against submitted accounts.",
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
