/* Content only. This file is what the CMS will replace; components never need to change.
   r = aspect ratio (width / height). A shot without src is drawn as a grey placeholder. */
export type Shot = { src?: string; r: number };
export type Tile = "tall" | "square" | "wide";
export type Project = { slug: string; title: string; text: string; tags: string[]; in: string[]; tile: Tile; shots: Shot[] };
export type Case = { slug: string; title: string; text: string; tags: string[]; shots: (string | undefined)[] };

/* the three popup formats and the three tile formats from Figma */
const L = 860 / 560, S = 1, P = 576 / 720;
export const TILE: Record<Tile, number> = { tall: 440 / 550, square: 1, wide: 440 / 286 };

const LOREM = "EDN is a cloud-based electronic document management service in Belarus, one of the country’s key accredited EDI providers, with 80,000+ users. One of its core products is the electronic waybill (e-TTN).";
const file = (name: string) => `/images/draft/${name}.jpg`;
const g = (...ratios: number[]): Shot[] => ratios.map(r => ({ r }));
const img = (name: string, r: number): Shot => ({ src: file(name), r });

/* shots 1 and 2 are shown by default, 3 and 4 replace them on hover */
export const CASES: Case[] = [1, 2, 3].map(n => ({
  slug: `case-${n}`,
  title: "Redesign of the electronic waybill filing flow",
  text: LOREM,
  tags: ["2025", "Art Direction", "Identity", "UI/UX Design"],
  shots: [1, 2, 3, 4].map(i => (n < 3 ? file(`case${n}-${i}`) : undefined)),
}));

export const FILTERS = ["All", "Websites", "Mobile", "Interfaces", "Identity", "Graphic design"];

const works: Pick<Project, "tile" | "in" | "shots">[] = [
  { tile: "tall", in: ["Websites"], shots: g(P, L, L, S) },
  { tile: "square", in: ["Websites", "Mobile"], shots: [img("t2", S), ...g(L, P, L)] },
  { tile: "wide", in: ["Mobile", "Interfaces"], shots: [img("t3", L), ...g(P, P, L, S)] },
  { tile: "wide", in: ["Interfaces"], shots: g(L, L, P) },
  { tile: "wide", in: ["Websites", "Interfaces"], shots: g(L, S, L, P) },
  { tile: "wide", in: ["Identity", "Graphic design"], shots: [img("legion1", L), img("legion2", P), img("legion3", S), img("legion4", P), img("legion5", P), img("legion6", P), img("legion7", P)] },
  { tile: "tall", in: ["Identity", "Graphic design"], shots: [img("t7", P), ...g(L, S, P)] },
  { tile: "tall", in: ["Mobile"], shots: g(P, P, P, L, P) },
  { tile: "tall", in: ["Interfaces"], shots: [img("t9", P), ...g(L)] },
  { tile: "tall", in: ["Graphic design"], shots: g(P, S, P) },
  { tile: "wide", in: ["Websites"], shots: g(L, L, L, P, S, L) },
  { tile: "square", in: ["Identity"], shots: [img("t12", S), ...g(P, L, S)] },
  { tile: "tall", in: ["Graphic design", "Identity"], shots: g(P, L, P, S) },
  { tile: "square", in: ["Mobile", "Interfaces"], shots: g(S, P, L) },
  { tile: "wide", in: ["Websites", "Interfaces"], shots: g(L, P, L, L) },
];

export const PROJECTS: Project[] = works.map((w, i) => ({
  ...w, slug: `project-${i + 1}`, title: `Project ${i + 1}`, text: LOREM, tags: [...w.in, "2025"],
}));
