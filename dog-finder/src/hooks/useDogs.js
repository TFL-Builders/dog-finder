import { useEffect, useState } from "react";
import { getBreedDogs, getBreeds, getGalleryDogs } from "../api/dogApi";

const LIMIT = 100;
const MAX_BREEDS = 10;

async function loadDogs(query, breed) {
  if (breed) return (await getBreedDogs(breed)).slice(0, LIMIT);
  if (!query) return getGalleryDogs(LIMIT);

  const breeds = await getBreeds();
  const matches = breeds
    .filter((b) => b.name.toLowerCase().includes(query))
    .slice(0, MAX_BREEDS);
  if (!matches.length) return [];

  const perBreed = Math.ceil(LIMIT / matches.length);
  const lists = await Promise.all(matches.map((b) => getBreedDogs(b.slug)));
  return lists.flatMap((list) => list.slice(0, perBreed)).slice(0, LIMIT);
}

export function useDogs(query, breed) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: "", dogs: [], error: "" });
  const key = JSON.stringify([query, breed, attempt]);

  useEffect(() => {
    let active = true;
    // Wait for a pause in typing before searching
    const timer = setTimeout(() => {
      loadDogs(query.trim().toLowerCase(), breed)
        .then((dogs) => active && setResult({ key, dogs, error: "" }))
        .catch((err) => active && setResult({ key, dogs: [], error: err.message }));
    }, query ? 300 : 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, breed, key]);

  return {
    dogs: result.dogs,
    error: result.error,
    loading: result.key !== key,
    retry: () => setAttempt((n) => n + 1),
  };
}