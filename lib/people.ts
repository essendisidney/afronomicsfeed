/**
 * The named people readers can hold to account: an editor, an outside reviewer, advisory board members. Shown on /about
 * as soon as there is one. Add a person only with their written consent, and only what they have agreed to publish.
 */
export type Person = { name: string; role: string; bio: string; href?: string };

export const people: Person[] = [];
