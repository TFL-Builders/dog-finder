import { Link } from "react-router";

export default function DogCard({ dog, view }) {
  const [breed, type] = dog.breedSlug.split("-");
  const isList = view === "list";

  return (
    <Link
      to={`/dog/${dog.breedSlug}/${dog.fileName}`}
      className={`overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl ${
        isList ? "flex items-center" : "block"
      }`}
    >
      <img
        src={dog.url}
        alt={dog.breedName}
        loading="lazy"
        className={`aspect-[7/6] object-cover ${
          isList ? "w-32 shrink-0" : "w-full"
        }`}
      />
      <div className="px-3 py-2.5">
        <h2 className="mb-1.5 text-base font-semibold">{dog.breedName}</h2>
        <p className="text-sm capitalize text-gray-600">Breed: {breed}</p>
        {type && (
          <p className="text-sm capitalize text-gray-600">Type: {type}</p>
        )}
      </div>
    </Link>
  );
}