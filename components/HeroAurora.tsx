"use client";

import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { TextGenerateEffect } from "@/components/ui/text/text-generate-effect";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroAuroraProps {
  badge?: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function HeroAurora({
  badge = "October 18–20 • Downtown Convention Hall",
  headline = "The Future of Live Events Starts Here",
  subheadline = "Join creators, founders, and production innovators for three days of bold talks, immersive showcases, and high-impact networking.",
  primaryCta = { label: "Get Tickets", href: "#tickets" },
  secondaryCta = { label: "View Schedule", href: "#schedule" },
}: Partial<HeroAuroraProps>) {
  return (
    <AuroraBackground
      className="bg-background text-foreground"
      auroraColors={["#5B21B6", "#FF6B6B", "#FFD700", "#FF6B6B", "#5B21B6"]}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
        className="animate-fade-in-up relative z-10 flex flex-col items-center justify-center gap-6 px-4 py-24 md:py-36"
      >
        {badge && (
          <span className="inline-block rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm font-medium text-foreground">
            {badge}
          </span>
        )}

        <TextGenerateEffect
          words={headline}
          className="max-w-5xl text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        />

        <p className="max-w-2xl text-center text-lg text-muted-foreground md:text-xl">{subheadline}</p>

        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
          <Button size="lg" className="transition-all duration-200 hover:scale-105" asChild>
            <a href={primaryCta.href}>{primaryCta.label}</a>
          </Button>
          {secondaryCta && (
            <Button variant="outline" size="lg" className="transition-all duration-200 hover:scale-105" asChild>
              <a href={secondaryCta.href}>{secondaryCta.label}</a>
            </Button>
          )}
        </div>
      </motion.div>
    </AuroraBackground>
  );
}
