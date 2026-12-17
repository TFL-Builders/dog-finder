import { useState } from "react";
import { useSearchParams } from "react-router";
import { useDogs } from "../hooks/useDogs";
import Toolbar from "../components/Toolbar.jsx";
import DogGrid from "../components/DogGrid.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function GalleryPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const breed = params.get("breed") ?? "";
  const view = params.get("view") ?? "grid";
  const { dogs, error, loading, retry } = useDogs(query, breed);

  function update(changes) {
    if ("q" in changes) setQuery(changes.q);

    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([name, value]) =>
      value ? next.set(name, value) : next.delete(name)
    );
    setParams(next, { replace: true });
  }
  let content;
  if (loading && !dogs.length) content = <Loader />;
  else if (error && !loading)
    content = <ErrorMessage message={error} onRetry={retry} />;
  else if (!loading && !dogs.length)
    content = (
      <p className="py-12 text-center">No breed matches that search.</p>
    );
  else
    content = (
      <div className={loading ? "opacity-60 transition-opacity" : ""}>
        <DogGrid dogs={dogs} view={view} />
      </div>
    );

  return (
    <main className="mx-auto max-w-5xl p-4">
      <header className="mb-5 text-center">
        <h1 className="mb-1 text-3xl font-bold text-blue-600">🐶 Dog Finder</h1>
        <p className="text-gray-600">Browse and search dogs by breed</p>
      </header>
      <Toolbar
        query={query}
        breed={breed}
        view={view}
        count={loading ? 0 : dogs.length}
        onChange={update}
      />
      {content}
    </main>
  );
}