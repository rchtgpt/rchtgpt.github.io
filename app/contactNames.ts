export type Card = { id: string; givenName: string; familyName: string; company: string };
export type Change = { before: Card; after: Card; reason: 'Case & spacing' | 'Spacing' | 'Capitalization' };
export type Filter = 'All' | 'Case' | 'Spacing';
export const label = (c: Card) => [c.givenName, c.familyName].filter(Boolean).join(' ');
const same = (a: Card, b: Card) => a.id === b.id && a.givenName === b.givenName &&
  a.familyName === b.familyName && a.company === b.company;

const keep = new Set(`
  mom mum momma mama maa mommie mummy mumma papa dad daddy dadi dada nana nani didi di bhai
  bhaiya bhaiyya mausi bua chacha chachi aunty auntie uncle sister brother sis bro bestie
  friend baba mami mommy amma bhabhi mother father grandma grandpa cousin boss coach doctor
  dr sir madam ji llc inc ltd pvt salon pizza pharmacy taxi bank clinic restaurant office
  support help desk school cafe store gym dental uber delivery home work gt nyc palantir
  robinhood google openai microsoft amazon airbnb apple tech college university
`.trim().split(/\s+/));
const particles = new Set('van von de da del der den la le bin al el della and the'.split(' '));

function tidy(value: string) {
  return value.trim().split(/ +/).map(word => {
    if (particles.has(word.toLowerCase()) || /^mc/i.test(word)) return word;
    if (!/^(?:[a-z]{3,}|[A-Z]{5,})$/.test(word)) return word;
    return word[0].toUpperCase() + word.slice(1).toLowerCase();
  }).join(' ');
}

export function propose(before: Card): Change | null {
  const original = label(before);
  if (!before.id || !original.trim() || before.company.trim() ||
      !/^[a-zA-Z '’\-]+$/.test(original) ||
      original.toLowerCase().split(/[^a-z]+/).some(word => keep.has(word))) return null;
  const after = { ...before, givenName: tidy(before.givenName), familyName: tidy(before.familyName) };
  if (label(after) === original || !label(after) ||
      (before.givenName && !after.givenName) || (before.familyName && !after.familyName)) return null;
  const normalized = original.trim().replace(/ +/g, ' ');
  const spacing = normalized !== original;
  const casing = label(after) !== normalized;
  return { before, after, reason: spacing ? (casing ? 'Case & spacing' : 'Spacing') : 'Capitalization' };
}

export function scan(cards: Card[]) {
  const seen = new Set<string>();
  const changes: Change[] = [];
  for (const card of cards) {
    if (seen.has(card.id)) continue;
    seen.add(card.id);
    const suggestion = propose(card);
    if (suggestion) changes.push(suggestion);
  }
  return changes.sort((a,b) => label(a.after).localeCompare(label(b.after)));
}

export function filterRows(rows: Change[], filter: Filter, search: string) {
  const query = search.trim().toLowerCase().replace(/ +/g,' ');
  return rows.filter(c => (filter === 'All' || c.reason === 'Case & spacing' ||
    c.reason === (filter === 'Case' ? 'Capitalization' : 'Spacing')) &&
    label(c.after).toLowerCase().includes(query));
}

// Show only the spaces that need attention, including leading and trailing spaces.
export function originalLabel(c: Change) {
  return label(c.before).replace(/^ +| +$| {2,}/g, spaces => '·'.repeat(spaces.length));
}

export type Edit = Partial<Pick<Card, 'givenName' | 'familyName'>>;
export interface Book {
  read(id: string): Promise<Card>;
  patch(id: string, fields: Edit): Promise<void>;
}

export async function commit(book: Book, batch: Change[], undo = false) {
  const saved: Change[] = [];
  for (const item of batch) {
    const [from, to] = undo ? [item.after, item.before] : [item.before, item.after];
    try {
      if (from.id !== to.id || label(from) === label(to) || !same(await book.read(from.id), from)) continue;
      const delta: Edit = {};
      if (from.givenName !== to.givenName) delta.givenName = to.givenName;
      if (from.familyName !== to.familyName) delta.familyName = to.familyName;
      await book.patch(from.id, delta);
      saved.push(item);
    } catch {
      // Account permissions or the card may have changed during review.
    }
  }
  return saved;
}

export const examples: Card[] = [
  ['rahul','SHARMA'],['Anjali','Didi'],['Mom ❤️',''],['ananya','Kapoor'],
  ['Riya  ','Patel'],['Akshay','Palantir'],['ARJUN','mehta'],['Priya','Rao'],
  ['neha','  Verma'],['McDonald',''],['Pizza','Store'],['Ishaan','Gupta']
].map(([givenName,familyName], i) => ({id: 'demo-' + i, givenName, familyName, company: ''}));
