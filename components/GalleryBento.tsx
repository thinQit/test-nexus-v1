'use client'
import Image from 'next/image'
export default function GalleryBento({
  images = [
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576904/site-images/corporate/13007868.jpg',
  ],
}: {
  images?: string[]
}) {
  return (
    <section>
      <Image src={images[0]} alt="Gallery" width={1200} height={800} unoptimized />
    </section>
  )
}
