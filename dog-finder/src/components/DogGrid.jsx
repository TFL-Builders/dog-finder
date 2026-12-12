import DogCard from "./DogCard.jsx";

export default function DogGrid({ dogs, view }) {
  return (
    <div className={`grid ${view}`}>
      {dogs.map((dog) => (
        <DogCard key={dog.url} dog={dog} />
      ))}
    </div>
  );
}