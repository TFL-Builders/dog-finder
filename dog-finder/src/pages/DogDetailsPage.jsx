import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { getBreedDogs } from "../api/dogApi.js";
import { buildImageUrl, formatBreed } from "../utils/dogUrl.js";
import DogGrid from "../components/DogGrid.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function DogDetailsPage() {
  const { breedSlug, fileName } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: "", photos: [], error: "" });
  const [brokenUrl, setBrokenUrl] = useState("");

  const url = buildImageUrl(breedSlug, fileName);
  const name = formatBreed(breedSlug);
  const [breed, type] = breedSlug.split("-");
  const key = `${breedSlug}:${attempt}`;
  const loading = result.key !== key;

  useEffect(() => {
    let active = true;

    getBreedDogs(breedSlug)
      .then((photos) => active && setResult({ key, photos, error: "" }))
      .catch((err) => active && setResult({ key, photos: [], error: err.message }));

    return () => {
      active = false;
    };
  }, [breedSlug, key]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [url]);

  function goBack() {
    // "default" means the page was opened directly from a link
    if (location.key === "default") navigate("/");
    else navigate(-1);
  }

  const others = result.photos.filter((dog) => dog.fileName !== fileName).slice(0, 8);

  let related;
  if (loading) related = <Loader />;
  else if (result.error)
    related = <ErrorMessage message={result.error} onRetry={() => setAttempt((n) => n + 1)} />;
  else if (!others.length) related = <p className="status">No other photos of this breed.</p>;
  else related = <DogGrid dogs={others} view="grid" />;

  return (
    <main className="container">
      <button className="back" onClick={goBack}>← Back</button>

      <article className="details">
        {brokenUrl === url ? (
          <p className="status" role="alert">This image could not be loaded.</p>
        ) : (
          <img src={url} alt={name} onError={() => setBrokenUrl(url)} />
        )}

        <div>
          <h1>{name}</h1>
          <dl>
            <dt>Breed</dt>
            <dd>{formatBreed(breed)}</dd>
            <dt>Type</dt>
            <dd>{type ? formatBreed(type) : "No sub-breed"}</dd>
            <dt>Photos available</dt>
            <dd>{loading || result.error ? "..." : result.photos.length}</dd>
          </dl>
          <a href={url} target="_blank" rel="noreferrer">Open full image</a>
        </div>
      </article>

      <h2>More {name} photos</h2>
      {related}
    </main>
  );
}