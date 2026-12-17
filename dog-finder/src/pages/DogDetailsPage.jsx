import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { getBreedDogs } from "../api/dogApi";
import { buildImageUrl, formatBreed } from "../utils/dogUrl";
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
  else if (!others.length)
    related = <p className="py-12 text-center">No other photos of this breed.</p>;
  else related = <DogGrid dogs={others} view="grid" />;

  return (
    <main className="mx-auto max-w-5xl p-4">
      <button
        onClick={goBack}
        className="mb-4 cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2 hover:bg-blue-600
         hover:text-white"
      >
        ← Back
      </button>

      <article className="grid grid-cols-1 gap-6 rounded-xl bg-white p-4 shadow-md md:grid-cols-[3fr_2fr]">
        {brokenUrl === url ? (
          <p className="py-12 text-center" role="alert">
            This image could not be loaded.
          </p>
        ) : (
          <img
            src={url}
            alt={name}
            onError={() => setBrokenUrl(url)}
            className="max-h-[500px] w-full rounded-lg object-contain"
          />
        )}

        <div>
          <h1 className="mb-4 text-3xl font-bold">{name}</h1>
          <dl>
            <dt className="text-sm text-gray-500">Breed</dt>
            <dd className="mb-3 text-lg font-semibold">{formatBreed(breed)}</dd>
            <dt className="text-sm text-gray-500">Type</dt>
            <dd className="mb-3 text-lg font-semibold">
              {type ? formatBreed(type) : "No sub-breed"}
            </dd>
            <dt className="text-sm text-gray-500">Photos available</dt>
            <dd className="mb-3 text-lg font-semibold">
              {loading || result.error ? "..." : result.photos.length}
            </dd>
          </dl>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Open full image
          </a>
        </div>
      </article>

      <h2 className="my-6 text-xl font-semibold">More {name} photos</h2>
      {related}
    </main>
  );
}