import { Link } from "react-router";

export default function DogCard({ dog }) {
  const [breed, type] = dog.breedSlug.split("-");

  return (
    <Link className="card" to={`/dog/${dog.breedSlug}/${dog.fileName}`}>
      <div className="photo">
        <img src={dog.url} alt={dog.breedName} loading="lazy" />
      </div>
      <div className="info">
        <h2>{dog.breedName}</h2>
        <p>Breed: {breed}</p>
        {type && <p>Type: {type}</p>}
      </div>
    </Link>
  );
}