import { useEffect, useState } from "react";
import { getBreeds } from "../api/dogApi";

const field =
  "mt-1 h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-base";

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
    <section className="mb-5 grid grid-cols-1 items-end gap-3 rounded-xl bg-white p-4 shadow-md sm:grid-cols-2 md:grid-cols-[1fr_1fr_auto_auto]">
      <label className="block text-sm">
        Search dogs
        <input
          type="search"
          placeholder="Search by breed name..."
          value={query}
          onChange={(e) => onChange({ q: e.target.value, breed: "" })}
          className={field}
        />
      </label>

      <label className="block text-sm">
        Filter by breed
        <select
          value={breed}
          onChange={(e) => onChange({ breed: e.target.value, q: "" })}
          className={field}
        >
          <option value="">All breeds</option>
          {breeds.map((b) => (
            <option key={b.slug} value={b.slug}>
              {b.name}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-2">
        {["grid", "list"].map((mode) => (
          <button
            key={mode}
            onClick={() => onChange({ view: mode })}
            className={`h-10 flex-1 cursor-pointer rounded-lg border px-4 ${
              view === mode
                ? "border-blue-500 bg-blue-500 text-white"
                : "border-gray-300 bg-white"
            }`}
          >
            {mode === "grid" ? "Grid" : "List"}
          </button>
        ))}
      </div>

      <div>
        <small className="block text-sm">{count} dogs</small>
        <button
          onClick={copyUrl}
          className="h-10 w-full cursor-pointer rounded-lg bg-green-500 px-4 text-white"
        >
          {copied ? "Copied!" : "Copy URL"}
        </button>
      </div>
    </section>
  );
}