import { getOrFetch } from "./cache";
import { formatBreed, parseDogUrl } from "../utils/dogUrl";

const API = "https://dog.ceo/api";

async function request(path) {
  const response = await fetch(`${API}${path}`);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);

  const { status, message } = await response.json();
  if (status !== "success") throw new Error("The Dog API returned an error");
  return message;
}

export function getGalleryDogs(total = 100) {
  return getOrFetch(`gallery:${total}`, async () => {
    const urls = new Set(); // a Set drops duplicates

    for (let i = 0; i < 5 && urls.size < total; i++) {
      const batch = await request("/breeds/image/random/50");
      batch.forEach((url) => urls.add(url));
    }

    return [...urls].slice(0, total);
  }).then((urls) => urls.map(parseDogUrl));
}

export function getBreeds() {
  return getOrFetch("breeds", async () => {
    const list = await request("/breeds/list/all");

    return Object.entries(list).flatMap(([breed, subBreeds]) => {
      const slugs = subBreeds.length
        ? subBreeds.map((sub) => `${breed}-${sub}`)
        : [breed];
      return slugs.map((slug) => ({ slug, name: formatBreed(slug) }));
    });
  });
}

export function getBreedDogs(breedSlug) {
  const path = breedSlug.replace("-", "/");

  return getOrFetch(`breed:${breedSlug}`, () =>
    request(`/breed/${path}/images`)
  ).then((urls) => urls.map(parseDogUrl));
}