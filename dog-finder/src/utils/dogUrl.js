const IMAGE_BASE = "https://images.dog.ceo/breeds";

// "hound-afghan" -> "Afghan Hound"
export function formatBreed(slug) {
  const [breed, ...subBreed] = slug.split("-");
  return [...subBreed, breed]
    .join(" ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function parseDogUrl(url) {
  const [breedSlug, fileName] = new URL(url).pathname.split("/").slice(-2);
  return { url, breedSlug, fileName, breedName: formatBreed(breedSlug) };
}

export function buildImageUrl(breedSlug, fileName) {
  return `${IMAGE_BASE}/${breedSlug}/${fileName}`;
}