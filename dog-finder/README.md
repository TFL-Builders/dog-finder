# Dog Finder

A React app for browsing dog photos by breed, built with the [Dog CEO API](https://dog.ceo/dog-api/).

**Live site:** https://dog-finder-vine-kohl.vercel.app

## Features

- Gallery of 100 dog images, combined and de-duplicated from several API requests
- Breed search, with a short delay so the app doesn't fetch on every keystroke
- Grid and List views, with a Copy URL button that shares the current view
- Details page for each dog, with more photos of the same breed
- Loading and error states, including a Try again button
- Responsive layout, designed for phones first

## Tech

- React 19 and Vite
- React Router for the gallery and details pages
- Tailwind CSS v4 for all styling
- ESLint for linting

## Caching and reloads

- **Data cache:** breed lists and image lists are kept in memory and in `localStorage` for 10 minutes. Requests that are already in flight are shared, and failed requests are not cached.
- **Images:** the browser's own cache serves them, so there is no service worker.
- **Smoother loading:** while a search loads, the current grid stays on screen and fades. Results are remembered, so going back from a details page shows the grid straight away with no loader.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

Other scripts: `npm run lint` and `npm run build`.

## Project structure

```
src/
  api/         dogApi.js, cache.js
  components/  DogCard, DogGrid, Toolbar, Loader, ErrorMessage
  hooks/       useDogs.js
  pages/       GalleryPage, DogDetailsPage
  utils/       dogUrl.js
```