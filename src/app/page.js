import Hero from "@/components/Hero";
import DestinationSection from "@/components/DestinationSection";
import Link from "next/link";
import { indiaDestinations, internationalDestinations } from "@/data/destinations";

export const metadata = {
  title: "Travel Unbounded | India's Most Trusted Experiential Travel Experts",
  description:
    "Explore curated India and international travel packages. From Kerala backwaters to Kenya safaris — discover journeys built around people, culture, and unforgettable experiences.",
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* India Destinations */}
      <DestinationSection
        title="Explore India"
        subtitle="From the backwaters of Kerala to the peaks of Ladakh — discover incredible destinations across India."
        destinations={indiaDestinations}
      />

      {/* International Destinations */}
      <div className="bg-gray-50">
        <DestinationSection
          title="International Adventures"
          subtitle="Step beyond borders and explore the world's most breathtaking destinations with our expert-guided trips."
          destinations={internationalDestinations}
        />
      </div>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-700 to-secondary-700 text-white">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-gray-100 mb-8 max-w-2xl mx-auto">
            Let our travel experts craft the perfect itinerary for you. Every
            trip is personally designed around your interests and comfort.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Plan Your Trip Now
          </Link>
        </div>
      </section>
    </>
  );
}
