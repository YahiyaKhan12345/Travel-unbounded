import Link from "next/link";

export default function DestinationCard({ destination }) {
  const { name, country, image, description, price } = destination;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-48 w-full">
        <img
          src={image}
          alt={`${name}, ${country}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{name}</h3>
        <p className="text-sm text-gray-500 mb-2">{country}</p>
        <p className="text-sm text-gray-600 mb-4 flex-grow">{description}</p>

        {/* Price & CTA */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-primary-700 font-semibold">
            Starting from ₹{price.toLocaleString("en-IN")}
          </span>
          <Link
            href="/contact"
            className="text-sm bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
}
