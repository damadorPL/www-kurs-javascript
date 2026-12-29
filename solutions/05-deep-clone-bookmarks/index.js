export function addBookmark(state, folder, url) {
  const next = structuredClone(state);
  if (!Object.hasOwn(next.folders, folder)) {
    next.folders[folder] = [];
  }
  next.folders[folder].push(url);
  return next;
}
