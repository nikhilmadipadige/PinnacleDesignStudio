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
    alt: 'Living and dining room with a wood table, sofa, and curtained windows',
  },
  {
    slug: 'gadia-nivas',
    title: 'Gadia Nivas',
    index: '02',
    category: 'Residential',
    meta: 'Residential · Interiors',
    image: '/projects-covers/gadia-nivas.webp',
    alt: 'Living room with a sectional sofa, low table, and framed wall art',
  },
  {
    slug: 'revive-25',
    title: 'Revive-25',
    index: '03',
    category: 'Residential',
    meta: 'Residential · Interiors',
    image: '/projects-covers/revive-25.webp',
    alt: 'Dining area beside a staircase and glass door',
  },
  {
    slug: 'mr-uma',
    title: 'Mr. Uma',
    index: '04',
    category: 'Residential',
    meta: 'Residential · Interiors',
    image: '/projects-covers/mr-uma.webp',
    alt: 'Kitchen with dark cabinets, island, and stainless-steel appliances',
  },
  {
    slug: 'mr-pottel-great-meat-mate',
    title: 'Mr. Pottel – Great Meat Mate',
    index: '05',
    category: 'Hospitality',
    meta: 'Hospitality · Interiors',
    image: '/projects-covers/mr-pottel-great-meat-mate.webp',
    alt: 'Restaurant dining room with red banquettes and white tables',
  },
];

export const archiveCategories = ['All', 'Residential', 'Hospitality'] as const;
