import { useEffect, useState } from "react";
import { getBreeds } from "../api/dogApi";

export default function Toolbar({ query, breed, view, count, onChange }) {
  const [breeds, setBreeds] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getBreeds().then(setBreeds).catch(() => setBreeds([]));
  }, []);

  async function copyUrl() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="toolbar">
      <label>
        Search dogs
        <input
          type="search"
          placeholder="Search by breed name..."
          value={query}
          onChange={(e) => onChange({ q: e.target.value, breed: "" })}
        />
      </label>

      <label>
        Filter by breed
        <select
          value={breed}
          onChange={(e) => onChange({ breed: e.target.value, q: "" })}
        >
          <option value="">All breeds</option>
          {breeds.map((b) => (
            <option key={b.slug} value={b.slug}>{b.name}</option>
          ))}
        </select>
      </label>

      <div className="toggle">
        {["grid", "list"].map((mode) => (
          <button
            key={mode}
            className={view === mode ? "active" : ""}
            onClick={() => onChange({ view: mode })}
          >
            {mode === "grid" ? "Grid" : "List"}
          </button>
        ))}
      </div>

      <div>
        <small>{count} dogs</small>
        <button className="copy" onClick={copyUrl}>
          {copied ? "Copied!" : "Copy URL"}
        </button>
      </div>
    </section>
  );
}