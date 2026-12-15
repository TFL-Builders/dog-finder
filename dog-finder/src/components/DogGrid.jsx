import DogCard from "./DogCard.jsx";

export default function DogGrid({ dogs, view }) {
  const layout =
    view === "list"
      ? "grid grid-cols-1 gap-4"
      : "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4";

  return (
    <div className={layout}>
      {dogs.map((dog) => (
        <DogCard key={dog.url} dog={dog} view={view} />
      ))}
    </div>
  );
}