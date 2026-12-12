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
  if (loading) content = <Loader />;
  else if (error) content = <ErrorMessage message={error} onRetry={retry} />;
  else if (!dogs.length) content = <p className="status">No breed matches that search.</p>;
  else content = <DogGrid dogs={dogs} view={view} />;

  return (
    <main className="container">
      <header>
        <h1>🐶 Dog Finder</h1>
        <p>Browse and search dogs by breed</p>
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