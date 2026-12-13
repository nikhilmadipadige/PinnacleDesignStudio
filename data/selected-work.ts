export type SelectedWorkProject = {
  slug: string;
  title: string;
  meta: string;
  image: string;
  alt: string;
  href: string;
};

/**
 * Home-page presentation data only. The internal project records remain
 * untouched until the project archive and detail-page plan is approved.
 */
export const selectedWorkProjects: SelectedWorkProject[] = [
  {
    slug: 'flat-301',
    title: 'FLAT 301',
    meta: 'Residential · Interiors',
    image: '/projects-covers/flat-301.webp',
    alt: 'Living and dining room with a wood table, sofa, and curtained windows',
    href: '/projects/flat-301',
  },
  {
    slug: 'gadia-nivas',
    title: 'Gadia Nivas',
    meta: 'Residential · Interiors',
    image: '/projects-covers/gadia-nivas.webp',
    alt: 'Living room with a sectional sofa, low table, and framed wall art',
    href: '/projects/gadia-nivas',
  },
  {
    slug: 'revive-25',
    title: 'Revive-25',
    meta: 'Residential · Interiors',
    image: '/projects-covers/revive-25.webp',
    alt: 'Dining area beside a staircase and glass door',
    href: '/projects/revive-25',
  },
  {
    slug: 'mr-uma',
    title: 'Mr. Uma',
    meta: 'Residential · Interiors',
    image: '/projects-covers/mr-uma.webp',
    alt: 'Kitchen with dark cabinets, island, and stainless-steel appliances',
    href: '/projects/mr-uma',
  },
  {
    slug: 'mr-pottel-great-meat-mate',
    title: 'Mr. Pottel – Great Meat Mate',
    meta: 'Hospitality · Interiors',
    image: '/projects-covers/mr-pottel-great-meat-mate.webp',
    alt: 'Restaurant dining room with red banquettes and white tables',
    href: '/projects/mr-pottel-great-meat-mate',
  },
];
