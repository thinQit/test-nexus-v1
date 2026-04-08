export const dynamic = 'force-dynamic';

import SectionHeader from "@/components/SectionHeader";
import TeamGrid from "@/components/TeamGrid";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-5xl px-4 md:px-6 text-center">
          <SectionHeader
            headline="Built for competitive integrity and crowd energy"
            subheadline="NexusGG runs tournaments that feel like finals — even in qualifiers."
          />
        </div>
      </section>

      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <TeamGrid
            headline="Tournament operations team"
            subheadline="The people behind the brackets, rulings, and match-day flow."
            members={[
              {
                name: "Elena Ward",
                title: "Tournament Director",
                imageUrl:
                  "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577351/site-images/team-people/12903244.jpg",
                bio: "Runs match flow, admin staffing, and finals production.",
              },
              {
                name: "Marcus Chen",
                title: "Head Referee",
                imageUrl:
                  "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/1181405.jpg",
                bio: "Leads verification, anti-smurf checks, and dispute resolution.",
              },
              {
                name: "Priya Nair",
                title: "Broadcast Producer",
                imageUrl:
                  "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577363/site-images/team-people/12903169.jpg",
                bio: "Coordinates talent, observing, and sponsor segments.",
              },
              {
                name: "Noah Alvarez",
                title: "Player Support Lead",
                imageUrl:
                  "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577358/site-images/team-people/1181401.jpg",
                bio: "Owns check-in, station assignments, and on-site troubleshooting.",
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 animate-fade-in-up">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Card className="card-hover rounded-2xl border-border bg-card/70 p-8">
            <h3 className="text-2xl font-bold">Code of Conduct (Short Version)</h3>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li>No harassment, hate speech, or targeted abuse.</li>
              <li>No cheating, smurfing, account sharing, or match fixing.</li>
              <li>Respect admins and rulings; submit appeals with evidence.</li>
              <li>Violations may result in disqualification without refund.</li>
            </ul>
          </Card>
        </div>
      </section>
    </main>
  );
}
