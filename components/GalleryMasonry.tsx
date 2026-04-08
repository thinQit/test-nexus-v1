"use client";

import { useState } from "react";
import Image from "next/image";

interface GalleryImage {
  url: string;
  alt: string;
  caption?: string;
}

interface GalleryMasonryProps {
  headline: string;
  subheadline?: string;
  images: GalleryImage[];
}

export default function GalleryMasonry({
  headline = "Event Moments",
  subheadline = "A look at the energy, speakers, and crowd moments that define our flagship experience.",
  images = [
    {
      url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577700/site-images/hero-backgrounds/13551578.jpg",
      alt: "Main stage with dramatic lighting",
      caption: "Opening keynote under immersive lighting.",
    },
    {
      url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577705/site-images/hero-backgrounds/12981881.jpg",
      alt: "Audience networking area",
      caption: "High-energy networking between sessions.",
    },
    {
      url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577737/site-images/hero-backgrounds/12966912.jpg",
      alt: "Speaker presentation on stage",
      caption: "Speakers sharing actionable insights live.",
    },
  ],
}: Partial<GalleryMasonryProps>) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {images.map(function (img, i) {
            return (
              <div
                key={i}
                className="card-hover group relative mb-4 cursor-pointer overflow-hidden rounded-2xl border border-border bg-card"
                onClick={function () {
                  setSelectedImage(img);
                }}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  width={1200}
                  height={900}
                  unoptimized
                  className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/0 transition-all duration-300 group-hover:bg-background/30" />
                {img.caption && (
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                    <p className="text-sm text-foreground">{img.caption}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4"
            onClick={function () {
              setSelectedImage(null);
            }}
          >
            <Image
              src={selectedImage.url}
              alt={selectedImage.alt}
              width={1600}
              height={1000}
              unoptimized
              className="max-h-[85vh] max-w-[90vw] rounded-2xl border border-border object-contain"
            />
          </div>
        )}
      </div>
    </section>
  );
}
