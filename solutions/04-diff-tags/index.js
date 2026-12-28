export function diffTags(before, after) {
  const prev = new Set(before);
  const next = new Set(after);

  return {
    added: [...next.difference(prev)].toSorted(),
    removed: [...prev.difference(next)].toSorted(),
    kept: [...prev.intersection(next)].toSorted(),
  };
}
