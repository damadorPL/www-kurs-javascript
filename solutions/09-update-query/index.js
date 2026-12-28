export function updateQuery(urlString, patch) {
  const url = new URL(urlString);
  for (const [key, value] of Object.entries(patch)) {
    if (value === null || value === '') {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, String(value));
    }
  }
  url.searchParams.sort();
  return url.toString();
}
