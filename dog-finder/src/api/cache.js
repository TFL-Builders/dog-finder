const PREFIX = "dogfinder:";
const MAX_AGE = 24 * 60 * 60 * 1000; // 24 hours

const memory = new Map();
const pending = new Map();

function read(key) {
  let entry = memory.get(key);

  if (!entry) {
    try {
      entry = JSON.parse(localStorage.getItem(PREFIX + key));
    } catch {
      return null;
    }
  }

  if (!entry || Date.now() - entry.savedAt > MAX_AGE) return null;

  memory.set(key, entry);
  return entry.data;
}

function write(key, data) {
  const entry = { data, savedAt: Date.now() };
  memory.set(key, entry);

  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(entry));
  } catch {
    // Storage full or blocked: the memory cache still works
  }
}

export function getOrFetch(key, fetcher) {
  const cached = read(key);
  if (cached !== null) return Promise.resolve(cached);

  // Reuse a request that is already on its way
  if (pending.has(key)) return pending.get(key);

  const request = fetcher()
    .then((data) => {
      write(key, data);
      return data;
    })
    .finally(() => pending.delete(key));

  pending.set(key, request);
  return request;
}