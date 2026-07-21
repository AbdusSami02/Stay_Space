import StayGrid from "./StayGrid";

export default function Stays() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-bold">
          Available Apartments
        </h1>

        <StayGrid />
      </div>
    </div>
  );
}