export type ArchiveProject = {
  slug: string;
  title: string;
  index: string;
  category: 'Residential' | 'Hospitality';
  meta: string;
  image: string;
  alt: string;
};

/**
 * Archive/gallery presentation data only. Internal project descriptions remain
 * backed by data/projects.ts and are intentionally not changed here.
 */
export const archiveProjects: ArchiveProject[] = [
  {
    slug: 'flat-301',
    title: 'FLAT 301',
    index: '01',
    category: 'Residential',
    meta: 'Residential · Interiors',
    image: '/projects-covers/flat-301.webp',
    alt: 'FLAT 301 interior',
  },
  {
    slug: 'gadia-nivas',
    title: 'Gadia Nivas',
    index: '02',
    category: 'Residential',
    meta: 'Residential · Interiors',
    image: '/projects-covers/gadia-nivas.webp',
    alt: 'Gadia Nivas interior',
  },
  {
    slug: 'revive-25',
    title: 'Revive-25',
    index: '03',
    category: 'Residential',
    meta: 'Residential · Interiors',
    image: '/projects-covers/revive-25.webp',
    alt: 'Revive-25 interior',
  },
  {
    slug: 'mr-uma',
    title: 'Mr. Uma',
    index: '04',
    category: 'Residential',
    meta: 'Residential · Interiors',
    image: '/projects-covers/mr-uma.webp',
    alt: 'Mr. Uma interior',
  },
  {
    slug: 'mr-pottel-great-meat-mate',
    title: 'Mr. Pottel – Great Meat Mate',
    index: '05',
    category: 'Hospitality',
    meta: 'Hospitality · Interiors',
    image: '/projects-covers/mr-pottel-great-meat-mate.webp',
    alt: 'Mr. Pottel – Great Meat Mate interior',
  },
];

export const archiveCategories = ['All', 'Residential', 'Hospitality'] as const;
