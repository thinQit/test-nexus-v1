export const dynamic = 'force-dynamic';

import SectionHeader from "@/components/SectionHeader";
import TicketPricingCards from "@/components/TicketPricingCards";
import GalleryBento from "@/components/GalleryBento";
import GlowButton from "@/components/GlowButton";

export default function SponsorsPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-5xl px-4 md:px-6 text-center">
          <SectionHeader
            headline="Sponsor NexusGG. Own the moment."
            subheadline="High-energy esports audiences. Real on-site activations. Broadcast placements that don’t feel like ads."
          />
        </div>
      </section>

      <div className="animate-fade-in-up">
        <TicketPricingCards />
      </div>

      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <GalleryBento
            headline="Activation gallery"
            subheadline="Examples of booth setups, stage branding, and giveaway moments."
            images={[
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576907/site-images/corporate/10142683.jpg",
                alt: "Main stage LED wall and lighting design",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576902/site-images/corporate/1367276.jpg",
                alt: "Sponsor booth with demo stations",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576879/site-images/corporate/1181690.jpg",
                alt: "Trophy ceremony and celebration",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576897/site-images/corporate/10041273.jpg",
                alt: "Caster desk with branded backdrop",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576876/site-images/corporate/1181252.jpg",
                alt: "VIP lounge setup",
              },
              {
                src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576868/site-images/corporate/12274675.jpg",
                alt: "Players in action during LAN finals",
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 animate-fade-in-up">
        <div className="mx-auto max-w-4xl px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Let’s build an activation players will line up for
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us your product and goals. We’ll propose placements, segments, and a giveaway plan that converts.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <GlowButton label="Contact Partnerships" href="/contact" />
            <GlowButton label="Download Media Kit" href="/contact" variant="outline" />
          </div>
        </div>
      </section>
    </main>
  );
}
