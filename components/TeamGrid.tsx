"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface TeamMember {
  name: string;
  title: string;
  imageUrl?: string;
  bio?: string;
}

interface TeamGridProps {
  headline: string;
  subheadline?: string;
  members: TeamMember[];
}

export default function TeamGrid({
  headline = "Featured Speakers",
  subheadline = "Visionary founders, engineers, and creators shaping the future of immersive events.",
  members = [
    {
      name: "Avery Quinn",
      title: "Creative Director, Pulse Summit",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577351/site-images/team-people/12903244.jpg",
      bio: "Designs high-impact stage experiences that blend tech, art, and storytelling.",
    },
    {
      name: "Noah Reyes",
      title: "Head of Production",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/1181405.jpg",
      bio: "Leads real-time show operations for large-scale global conference broadcasts.",
    },
    {
      name: "Maya Chen",
      title: "Community Lead",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577363/site-images/team-people/12903169.jpg",
      bio: "Builds inclusive attendee programs and curated networking experiences.",
    },
    {
      name: "Ibrahim Cole",
      title: "Partnerships Director",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577358/site-images/team-people/1181401.jpg",
      bio: "Connects sponsors and innovators through high-visibility brand activations.",
    },
  ],
}: Partial<TeamGridProps>) {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map(function (member, i) {
            return (
              <Card key={i} className="card-hover rounded-2xl border border-border bg-card text-card-foreground shadow-sm text-center">
                <CardContent className="p-6">
                  {member.imageUrl && (
                    <div className="mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border border-border">
                      <Image
                        src={member.imageUrl}
                        alt={member.name}
                        width={224}
                        height={224}
                        unoptimized
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary">{member.title}</p>
                  {member.bio && <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
