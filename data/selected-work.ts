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
    alt: 'FLAT 301 interior',
    href: '/projects#flat-301',
  },
  {
    slug: 'gadia-nivas',
    title: 'Gadia Nivas',
    meta: 'Residential · Interiors',
    image: '/projects-covers/gadia-nivas.webp',
    alt: 'Gadia Nivas interior',
    href: '/projects#gadia-nivas',
  },
  {
    slug: 'revive-25',
    title: 'Revive-25',
    meta: 'Residential · Interiors',
    image: '/projects-covers/revive-25.webp',
    alt: 'Revive-25 interior',
    href: '/projects#revive-25',
  },
  {
    slug: 'mr-uma',
    title: 'Mr. Uma',
    meta: 'Residential · Interiors',
    image: '/projects-covers/mr-uma.webp',
    alt: 'Mr. Uma interior',
    href: '/projects#mr-uma',
  },
  {
    slug: 'mr-pottel-great-meat-mate',
    title: 'Mr. Pottel – Great Meat Mate',
    meta: 'Hospitality · Interiors',
    image: '/projects-covers/mr-pottel-great-meat-mate.webp',
    alt: 'Mr. Pottel – Great Meat Mate interior',
    href: '/projects#mr-pottel-great-meat-mate',
  },
];
