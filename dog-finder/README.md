# Dog Finder

A responsive dog gallery built with React, JavaScript and the [Dog CEO API](https://dog.ceo/dog-api/).

## Features

- Loads 100 dog images on first visit
- Click any dog to open a details page (image, breed, type, more photos of that breed)
- Search by breed or pick one from the dropdown; results update as you type
- Grid and list views, plus a Copy URL button (search, breed and view live in the URL)
- Loading and error states, with a "Try again" button
- Fully responsive: 4 columns on desktop, 3 on tablet, 2 on mobile

## Caching

- **API responses:** stored in memory and `localStorage` for 24 hours, and requests already in flight are shared, so repeat visits make no API calls
- **Image files:** a service worker (`public/sw.js`) saves images from `images.dog.ceo` in the browser's Cache Storage and serves them cache-first. It keeps up to 300 images and removes the oldest when full.

## Tech

React, React Router, Vite, ESLint

## Project structure

    src/
      api/          cache.js, dogApi.js
      components/   DogCard, DogGrid, Toolbar, Loader, ErrorMessage
      hooks/        useDogs.js
      pages/        GalleryPage, DogDetailsPage
      utils/        dogUrl.js
    public/
      sw.js

## Run locally

    npm install
    npm run dev

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.