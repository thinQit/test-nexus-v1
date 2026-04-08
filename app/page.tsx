export const dynamic = 'force-dynamic';

import { Card } from "@/components/ui/card";
import AuroraHero from "@/components/AuroraHero";
import CountdownTimer from "@/components/CountdownTimer";
import SpeakerGrid from "@/components/SpeakerGrid";
import ScheduleTimeline from "@/components/ScheduleTimeline";
import TicketPricingCards from "@/components/TicketPricingCards";
import VenueInfoBlock from "@/components/VenueInfoBlock";
import SponsorLogoMarquee from "@/components/SponsorLogoMarquee";
import FAQAccordion from "@/components/FAQAccordion";
import GalleryBento from "@/components/GalleryBento";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up">
        <AuroraHero
          headline="NexusGG Championship Series — Season Kickoff"
          subheadline="A high-stakes esports tournament weekend with live brackets, verified teams, and prize pools that hit hard."
          primaryCta={{ label: "Register as a Player", href: "/register" }}
          secondaryCta={{ label: "View Leaderboards", href: "/leaderboard" }}
        />
      </div>

      <div className="animate-fade-in-up">
        <CountdownTimer />
      </div>

      <div className="animate-fade-in-up">
        <SpeakerGrid />
      </div>

      <div id="schedule" className="animate-fade-in-up">
        <ScheduleTimeline />
      </div>

      <div className="animate-fade-in-up">
        <TicketPricingCards />
      </div>

      <div className="animate-fade-in-up">
        <VenueInfoBlock />
      </div>

      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <GalleryBento
            headline="Event Atmosphere Preview"
            subheadline="A look at stage energy, booth activations, and championship moments."
            images={[
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576866/site-images/corporate/12944978.jpg",
                alt: "Arena stage with dramatic lights",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576885/site-images/corporate/1181651.jpg",
                alt: "Sponsor activation booth crowd",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576904/site-images/corporate/13007868.jpg",
                alt: "Player stations in LAN setup",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576894/site-images/corporate/12903287.jpg",
                alt: "Caster desk with live production",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576864/site-images/corporate/1367269.jpg",
                alt: "Trophy ceremony highlight",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576893/site-images/corporate/10041276.jpg",
                alt: "VIP and audience lounge",
              },
            ]}
          />
        </div>
      </section>

      <div className="animate-fade-in-up">
        <SponsorLogoMarquee />
      </div>

      <div className="animate-fade-in-up">
        <FAQAccordion
          headline="Rules, registration, and match day answers"
          subheadline="Everything you need to show up ready and avoid forfeits."
          items={[
            {
              question: "How do I register a full team?",
              answer:
                "Each player registers individually, then the captain submits the roster code on the Registration page.",
            },
            {
              question: "Can we change our roster after registering?",
              answer:
                "You can edit your roster until check-in opens. After check-in, one substitution is allowed.",
            },
            {
              question: "Is this event LAN-only?",
              answer:
                "Qualifiers are online with verified check-in. Playoffs and finals are on-site at Nexus Arena.",
            },
          ]}
        />
      </div>

      <section className="py-20 animate-fade-in-up">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Card className="card-hover rounded-2xl border-border bg-card/70 p-6 md:p-8">
            Last updated for Season Kickoff 2026.
          </Card>
        </div>
      </section>
    </main>
  );
}
