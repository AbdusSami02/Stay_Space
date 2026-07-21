import { useParams, Link } from "react-router-dom";
import stays from "../data/stays";

export default function StayDetails() {
  const { id } = useParams();

  const apartment = stays.find((stay) => stay.id === id);

  if (!apartment) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Apartment Not Found</h1>

          <Link
            to="/stays"
            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            Back to Stays
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white shadow-lg">

        <img
          src={apartment.image}
          alt={apartment.title}
          className="h-[500px] w-full rounded-t-2xl object-cover"
        />

        <div className="p-8">

          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-4xl font-bold">
                {apartment.title}
              </h1>

              <p className="mt-2 text-gray-500">
                📍 {apartment.location}
              </p>
            </div>

            <div className="text-3xl font-bold text-blue-600">
              {apartment.price}
            </div>

          </div>

          <div className="mt-8 flex gap-4">

            <div className="rounded-lg bg-gray-100 px-5 py-3">
              🛏 {apartment.beds} Beds
            </div>

            <div className="rounded-lg bg-gray-100 px-5 py-3">
              🚿 {apartment.bathrooms} Bathrooms
            </div>

          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-semibold">
              Description
            </h2>

            <p className="mt-3 leading-8 text-gray-600">
              {apartment.description}
            </p>
          </div>

          <Link
            to={`/reserve/${apartment.id}`}
            className="mt-10 inline-block rounded-lg bg-blue-600 px-8 py-3 text-white transition hover:bg-blue-700"
          >
            Reserve Now
          </Link>

        </div>
      </div>
    </div>
  );
}