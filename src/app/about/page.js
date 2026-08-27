import Link from "next/link";

export const metadata = {
  title: "About Travel Unbounded | Our Story",
  description:
    "Learn about Travel Unbounded — India's Most Trusted Experiential Travel Experts. Headquartered in Bangalore with offices in Kerala and Nairobi.",
};

const offices = [
  {
    city: "Bengaluru",
    role: "Headquarters",
    address: "541, 7th Main Rd, HAL 2nd Stage",
    area: "Indiranagar, Bengaluru – 560008",
    country: "India",
  },
  {
    city: "Kochi",
    role: "Kerala Office",
    address: "LR Towers, S Janatha Road",
    area: "Palavivatton, Kochi – 682025",
    country: "India",
  },
  {
    city: "Nairobi",
    role: "Kenya Office",
    address: "Westpark Towers, Muthithi Road",
    area: "Nairobi, P.O. Box 6950",
    country: "Kenya (Postal Code 00100)",
  },
];

const whyChooseUs = [
  {
    title: "Personally-Vetted Experiences",
    description:
      "Every destination, resort, and activity we recommend has been personally experienced by our team. No catalogue trips — only real, tested journeys.",
    icon: "✓",
  },
  {
    title: "Expert Local Guides",
    description:
      "We partner with knowledgeable local guides who bring destinations to life with authentic stories, hidden gems, and cultural insights.",
    icon: "🌍",
  },
  {
    title: "Custom Itineraries",
    description:
      "No two travellers are the same. We design every trip around your interests, pace, and comfort level for a truly personal experience.",
    icon: "✨",
  },
  {
    title: "24×7 Travel Support",
    description:
      "From the moment you book to the moment you return home, our team is available around the clock for any assistance you need.",
    icon: "📞",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-secondary-900 to-primary-900 text-white py-20 md:py-28">
        <div className="section-container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-lg text-gray-200 max-w-2xl">
            India&apos;s Most Trusted Experiential Travel Experts — building
            journeys around people, culture, and unforgettable experiences since
            day one.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-20">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              Who We Are
            </h2>
            <div className="prose prose-lg text-gray-600 space-y-4">
              <p>
                Travel Unbounded was born from a simple belief — that the best
                journeys aren&apos;t sold from a catalogue. They&apos;re built
                around the people taking them.
              </p>
              <p>
                Headquartered in Bangalore with offices in Kerala and Nairobi, we
                design trips that blend comfort, culture, and raw nature. Every
                destination, resort, and activity we recommend has been personally
                experienced by our team.
              </p>
              <p>
                From spotting the Big Five at dawn in the Masai Mara to cruising
                Ha Long Bay at sunset — we go where real stories are written, and
                we bring you along.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-16 bg-gray-50">
        <div className="section-container">
          <h2 className="section-title">Our Offices</h2>
          <p className="section-subtitle">
            With presence across India and Africa, we&apos;re always close to the
            destinations we love.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office) => (
              <div
                key={office.city}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800">
                  {office.city}
                </h3>
                <p className="text-sm text-primary-600 font-medium mb-2">
                  {office.role}
                </p>
                <address className="text-sm text-gray-600 not-italic leading-relaxed">
                  {office.address}
                  <br />
                  {office.area}
                  <br />
                  {office.country}
                </address>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20">
        <div className="section-container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            Here&apos;s what sets Travel Unbounded apart from the rest.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 p-6 rounded-xl border border-gray-100 hover:border-primary-200 hover:bg-primary-50/30 transition-colors"
              >
                <div className="text-3xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-700 text-white">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Travel with Us?
          </h2>
          <p className="text-gray-100 mb-8 max-w-xl mx-auto">
            Let us design your next unforgettable journey. Get in touch and our
            experts will craft the perfect itinerary for you.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Plan Your Trip
          </Link>
        </div>
      </section>
    </>
  );
}
