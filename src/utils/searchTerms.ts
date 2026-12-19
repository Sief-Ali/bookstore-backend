const getSearchTerms = (query: string): string[] => {
  const trimmedQuery = query.trim();
  const unquotedQuery =
    (trimmedQuery.startsWith('"') && trimmedQuery.endsWith('"')) ||
    (trimmedQuery.startsWith("'") && trimmedQuery.endsWith("'"))
      ? trimmedQuery.slice(1, -1)
      : trimmedQuery;

  return unquotedQuery
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
};

export default getSearchTerms;
