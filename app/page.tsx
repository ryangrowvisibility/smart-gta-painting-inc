import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Standards from "@/components/Standards";
import FAQ from "@/components/FAQ";
import ServiceArea from "@/components/ServiceArea";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Smart GTA Painting Inc",
  description:
    "Professional painting contractor serving Brampton, GTA, Mississauga, and Toronto. Interior, exterior, condo, house, and commercial painting.",
  url: "https://smart-gta-painting-inc.vercel.app",
  telephone: "+16477711308",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1098 Peter Robertson Blvd unit#7",
    addressLocality: "Brampton",
    addressRegion: "ON",
    postalCode: "L6R 3A5",
    addressCountry: "CA",
  },
  openingHours: "Mo-Su 07:00-22:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "43",
    bestRating: "5",
  },
  areaServed: ["Brampton", "Mississauga", "Toronto", "GTA"],
  sameAs: [
    "https://www.facebook.com/p/Smart-GTA-Painting-Inc-100051475016024/",
  ],
  founder: {
    "@type": "Person",
    name: "Sharan",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <Services />
        <Process />
        <Testimonials />
        <Standards />
        <FAQ />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
