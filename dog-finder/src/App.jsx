import { Routes, Route, Navigate } from "react-router";
import GalleryPage from "./pages/GalleryPage.jsx";
import DogDetailsPage from "./pages/DogDetailsPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<GalleryPage />} />
      <Route path="/dog/:breedSlug/:fileName" element={<DogDetailsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}