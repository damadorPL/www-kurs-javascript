export function addBookmark(state, folder, url) {
  const next = structuredClone(state);
  if (!next.folders[folder]) {
    next.folders[folder] = [];
  }
  next.folders[folder].push(url);
  return next;
}
