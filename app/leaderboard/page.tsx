export const dynamic = 'force-dynamic';

import UpcomingTournamentsBento from "@/components/UpcomingTournamentsBento";
import LeaderboardTable from "@/components/LeaderboardTable";
import TeamsShowcase from "@/components/TeamsShowcase";
import SectionHeader from "@/components/SectionHeader";
import GlowButton from "@/components/GlowButton";

export default function LeaderboardPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-7xl px-4 md:px-6 text-center">
          <SectionHeader
            headline="Leaderboard: who’s climbing, who’s choking"
            subheadline="Live standings across titles with points, records, and streaks."
          />
        </div>
      </section>

      <div className="animate-fade-in-up">
        <UpcomingTournamentsBento />
      </div>

      <div className="animate-fade-in-up">
        <LeaderboardTable />
      </div>

      <div className="animate-fade-in-up">
        <TeamsShowcase />
      </div>

      <section className="py-20 md:py-28 animate-fade-in-up">
        <div className="mx-auto max-w-7xl px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Think you can take the #1 spot?</h2>
          <p className="mt-4 text-muted-foreground">
            Register, verify your roster, and start earning points toward LAN finals.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <GlowButton
              className="transition-all duration-200 hover:scale-105"
              label="Register as Player"
              href="/register"
            />
            <GlowButton
              className="transition-all duration-200 hover:scale-105"
              label="Ask a Question"
              href="/contact"
              variant="outline"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
