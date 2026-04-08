"use client";

export const dynamic = 'force-dynamic';

import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";
import VenueInfoBlock from "@/components/VenueInfoBlock";

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-5xl px-4 md:px-6 text-center">
          <SectionHeader
            headline="Contact NexusGG"
            subheadline="Questions about registration, rules, sponsorship, or media? Send a message and we’ll respond fast."
          />
        </div>
      </section>

      <section className="py-20 animate-fade-in-up">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <ContactForm />
        </div>
      </section>

      <div className="animate-fade-in-up">
        <VenueInfoBlock />
      </div>
    </main>
  );
}
