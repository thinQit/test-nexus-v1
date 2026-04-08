"use client";

import Image from 'next/image'

export default function VenueInfoBlock() {
  return (
    <section>
      <Image
        src="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576911/site-images/corporate/1181610.jpg"
        alt="Venue"
        width={1200}
        height={800}
        unoptimized
      />
    </section>
  )
}
