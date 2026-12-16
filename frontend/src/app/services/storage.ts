// Every GitHub Pages project of an account shares one localStorage.
const PREFIX = 'movie-rater:';

export function load<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(PREFIX + key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage is blocked or full: the app still works until the page closes.
  }
}
