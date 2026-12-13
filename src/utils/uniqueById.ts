// Removes items whose id has already appeared, keeping the first one and the
// original order.
//
// Why it's needed: the news API pages by offset (0, 10, 20, ...). If a new
// article is published while the user is scrolling, every article shifts down
// one place, so the first item of the next page is one we already showed.
// Without this, that article would appear twice and FlatList would warn about
// duplicate keys.
export function uniqueById<T extends { id: number | string }>(items: readonly T[]): T[] {
  const seen = new Set<T['id']>();
  const result: T[] = [];

  for (const item of items) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      result.push(item);
    }
  }

  return result;
}
