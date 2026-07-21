const reviews = [
  {
    name: "Maya Chen",
    place: "Karachi, Pakistan",
    rating: "5.0",
    quote:
      "The apartment felt luxurious and cozy at the same time. Every detail was thoughtfully prepared for us.",
  },
  {
    name: "Muhammad Ali",
    place: "Lahore, Pakistan",
    rating: "4.9",
    quote:
      "Booking was effortless and the host was incredibly welcoming. We loved the design and the view.",
  },
  {
    name: "Ahmed",
    place: "Islamabad, Pakistan",
    rating: "5.0",
    quote:
      "A peaceful retreat that made our weekend feel truly special. We would book again in a heartbeat.",
  },
  {
    name: "Sarah",
    place: "karachi, Pakistan ",
    rating: "5.0",
    quote:
      "A peaceful retreat that made our weekend feel truly special. We would book again in a heartbeat.",
  },
  {
    name: "Ahmed",
    place: "Lahore, Pakisan",
    rating: "4.9",
    quote:
      "Booking was effortless and the host was incredibly welcoming. We loved the design and the view.",
  },
  {
    name: "Maya Chen",
    place: "Islamabad",
    rating: "5.0",
    quote:
      "The apartment felt luxurious and cozy at the same time. Every detail was thoughtfully prepared for us.",
  },
  
];

export default function Reviews() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-blue-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Guest Reviews
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">
            Loved by travelers from around the Country
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Real experiences from guests who chose StaySpace for their next getaway.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="review-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{review.name}</h2>
                  <p className="text-sm text-slate-500">{review.place}</p>
                </div>
                <div className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                  ★ {review.rating}
                </div>
              </div>

              <p className="mt-5 text-base leading-7 text-slate-600">“{review.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}