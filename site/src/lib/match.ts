// Plain words for how an outside term matches an ONGA term, so one idea gets
// one word on every page. EDAM and SO mappings carry SKOS predicates
// (broadMatch, ...); element types carry a fit grade (exact | approximate |
// broad), which DECISIONS.md maps from the same scale (closeMatch -> approximate).

const WORDS: Record<string, string> = {
  exactMatch: 'exact match',
  exact: 'exact match',
  closeMatch: 'close match',
  approximate: 'close match',
  broadMatch: 'broader term',
  broad: 'broader term',
  narrowMatch: 'narrower term',
  relatedMatch: 'related term',
};

export function matchWord(predicateOrFit?: string | null): string | undefined {
  if (!predicateOrFit) return undefined;
  const key = predicateOrFit.replace(/^skos:/, '');
  return WORDS[key] ?? key;
}
