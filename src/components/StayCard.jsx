import { Link } from "react-router-dom";

export default function StayCard({ stay }) {
  return (
    <Link
      to={`/stays/${stay.id}`}
      className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        src={stay.image}
        alt={stay.title}
        className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
      />

      <div className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{stay.title}</h2>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-[#2C5EAD]">
            {stay.price}
          </span>
        </div>

        <p className="mt-2 text-gray-500">
          📍 {stay.location}
        </p>

        <div className="mt-4 flex gap-3 text-sm text-gray-600">
          <span>{stay.beds} Beds</span>
          <span>•</span>
          <span>{stay.bathrooms} Baths</span>
        </div>

        <p className="mt-4 line-clamp-2 text-gray-600">
          {stay.description}
        </p>
      </div>
    </Link>
  );
}