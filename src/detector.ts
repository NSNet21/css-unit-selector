const UNITS = [
  'px','rem','em','%','vh','vw','vmin','vmax','fr',
  'deg','rad','turn','s','ms','cm','mm','in','pt','pc',
  'ch','ex','dvh','dvw','svh','svw','q',
];

export const VALUE_REGEX_SOURCE = `(-?(?:\\d+\\.?\\d*|\\.\\d+))(${UNITS.join('|')})?`;

export interface CssMatch {
  number: string;
  unit: string;
  index: number;
  length: number;
}

export function detectValues(text: string): CssMatch[] {
  const re = new RegExp(VALUE_REGEX_SOURCE, 'g');
  const results: CssMatch[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (!m[1]) { continue; }
    results.push({
      number: m[1],
      unit: m[2] ?? '',
      index: m.index,
      length: m[0].length,
    });
  }
  return results;
}

export function getUniqueUnits(matches: CssMatch[]): string[] {
  return [...new Set(matches.map(m => m.unit).filter(u => u !== ''))];
}
