import { useEffect, useState } from "react";
import { getBreedDogs, getBreeds, getGalleryDogs } from "../api/dogApi";

const LIMIT = 100;
const MAX_BREEDS = 10;
const remembered = new Map(); // results by search, kept while the tab is open

function mix(lists) {
  const out = [];
  const longest = Math.max(0, ...lists.map((list) => list.length));
  for (let i = 0; i < longest; i++) {
    lists.forEach((list) => list[i] && out.push(list[i]));
  }
  return out;
}

async function loadDogs(query, breed) {
  if (breed) return (await getBreedDogs(breed)).slice(0, LIMIT);
  if (!query) return getGalleryDogs(LIMIT);

  const words = query.split(/\s+/);
  const breeds = await getBreeds();
  const matches = breeds
    .filter((b) => {
      const name = b.name.toLowerCase();
      return words.every((word) => name.includes(word));
    })
    .slice(0, MAX_BREEDS);
  if (!matches.length) return [];

  const lists = await Promise.all(matches.map((b) => getBreedDogs(b.slug)));
  return mix(lists).slice(0, LIMIT);
}

export function useDogs(query, breed) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(() => {
    const dogs = remembered.get(JSON.stringify([query, breed]));
    return dogs
      ? { key: JSON.stringify([query, breed, 0]), dogs, error: "" }
      : { key: "", dogs: [], error: "" };
  });
  const key = JSON.stringify([query, breed, attempt]);

  useEffect(() => {
    let active = true;
    // Wait for a pause in typing before searching
    const timer = setTimeout(
      () => {
        loadDogs(query.trim().toLowerCase(), breed)
          .then((dogs) => {
            if (!active) return;
            remembered.set(JSON.stringify([query, breed]), dogs);
            setResult({ key, dogs, error: "" });
          })
          .catch(
            (err) => active && setResult({ key, dogs: [], error: err.message })
          );
      },
      query ? 300 : 0
    );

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