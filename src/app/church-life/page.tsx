import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Church Life",
  description:
    "Photos from the life of Berkshire Hills Baptist Church in Lee, Massachusetts, including our 75th anniversary celebration.",
  alternates: { canonical: "/church-life" },
};

// Add new photos to public/gallery/church-life/ and list them here.
const photos = [
  {
    src: "/gallery/church-life/bhbc-bulletin-board.jpg",
    alt: "A fall bulletin board with Psalm 126:3 surrounded by leaves and pumpkins.",
    caption: "“The LORD hath done great things for us; whereof we are glad.” Psalm 126:3",
    width: 2560,
    height: 1928,
  },
  {
    src: "/gallery/church-life/bhbc-cake-75-years.jpg",
    alt: "A cake iced with the words 75 yrs, To God be the glory.",
    caption: "To God be the glory.",
    width: 2560,
    height: 1928,
  },
  {
    src: "/gallery/church-life/bhbc-sanctuary-2.jpg",
    alt: "The congregation standing to sing How Firm a Foundation in the sanctuary.",
    caption: "Singing “How Firm a Foundation.”",
    width: 1928,
    height: 2560,
  },
  {
    src: "/gallery/church-life/bhbc-preaching.jpg",
    alt: "Pastor Gregg Birkholz preaching from the pulpit.",
    caption: "Guest speaker Pastor Gregg Birkholz of Promised Land Baptist Church, Canaan, CT.",
    width: 1928,
    height: 2560,
  },
  {
    src: "/gallery/church-life/bhbc-fellowship-hall.jpg",
    alt: "Church family sharing a meal together in the fellowship hall.",
    caption: "Sharing a meal in the fellowship hall.",
    width: 2560,
    height: 1928,
  },
];

export default function ChurchLifePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHero
          eyebrow="Church life"
          title="Life together at Berkshire Hills."
          breadcrumb={[{ href: "/church-life", label: "Church Life" }]}
        />

        <section aria-labelledby="anniversary-heading" className="section-pad paper">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <p className="eyebrow">Sunday, October 4, 2026</p>
            <h2
              id="anniversary-heading"
              className="display mt-4 text-[clamp(1.52rem,3.04vw,2.20rem)] text-ink"
            >
              Celebrating 75 Years
            </h2>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {photos.map((photo, index) => (
                <figure
                  key={photo.src}
                  // The last photo spans the full width.
                  className={index === photos.length - 1 ? "sm:col-span-2" : ""}
                >
                  <div className="overflow-hidden rounded-sm border border-linen-dark">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 640px) 100vw, 960px"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-3 text-[0.85rem] leading-relaxed text-text-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
