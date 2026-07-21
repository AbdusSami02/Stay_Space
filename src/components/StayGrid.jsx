import StayCard from "./StayCard";
import stays from "../data/stays";

export default function StayGrid({ limit }) {
  const displayedStays = limit ? stays.slice(0, limit) : stays;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {displayedStays.map((stay) => (
        <StayCard key={stay.id} stay={stay} />
      ))}
    </div>
  );
}