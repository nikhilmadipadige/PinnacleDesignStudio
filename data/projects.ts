export type GalleryImageRecord = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  index: string;
  location: string;
  year: string;
  area: string;
  typology: 'Residential' | 'Commercial' | 'Hospitality' | 'Interiors';
  role: string;
  status: string;
  excerpt: string;
  story: string;
  image: string;
  gallery: string[];
  summary: string;
  description: string[];
  meta: { label: string; value: string }[];
  images: GalleryImageRecord[];
  pdfHref?: string;
};

const imageDimensions: Record<string, { width: number; height: number }> = {
  flat: { width: 3840, height: 2160 },
  flatCover: { width: 2336, height: 1080 },
  gadia: { width: 2400, height: 1600 },
  revive: { width: 3840, height: 2160 },
  pottel: { width: 3840, height: 2160 },
  umaLandscape: { width: 5712, height: 4284 },
  umaLandscapeSmall: { width: 4032, height: 3024 },
  umaPortrait: { width: 3024, height: 4032 },
};

function localImages(slug: string, count: number, dimensions: { width: number; height: number }, alt: string, firstDimensions = dimensions): GalleryImageRecord[] {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, '0');
    const extension = slug === 'gadia-nivas' || slug === 'mr-uma' ? 'jpg' : 'png';
    const size = index === 0 ? firstDimensions : dimensions;
    return {
      src: `/projects/${slug}/${number}.${extension}`,
      alt: `${alt} — view ${index + 1}`,
      width: size.width,
      height: size.height,
    };
  });
}

const flatImages = localImages('flat-301', 10, imageDimensions.flat, 'FLAT 301 interior', imageDimensions.flatCover);
const gadiaImages = localImages('gadia-nivas', 10, imageDimensions.gadia, 'Gadia Nivas interior');
const reviveImages = localImages('revive-25', 10, imageDimensions.revive, 'Revive-25 interior');
const pottelImages = localImages('mr-pottel-great-meat-mate', 10, imageDimensions.pottel, 'Mr. Pottel — Great Meat Mate interior');
const umaImages = [
  ...localImages('mr-uma', 4, imageDimensions.umaLandscape, 'Mr. Uma interior'),
  ...localImages('mr-uma', 1, imageDimensions.umaLandscapeSmall, 'Mr. Uma interior').map((image, index) => ({ ...image, src: '/projects/mr-uma/06.jpg', alt: 'Mr. Uma interior — view 5' })),
  ...localImages('mr-uma', 3, imageDimensions.umaLandscapeSmall, 'Mr. Uma interior').map((image, index) => ({ ...image, src: `/projects/mr-uma/${String(index + 6).padStart(2, '0')}.jpg`, alt: `Mr. Uma interior — view ${index + 6}` })),
  { src: '/projects/mr-uma/09.jpg', alt: 'Mr. Uma interior — view 9', ...imageDimensions.umaPortrait },
  { src: '/projects/mr-uma/10.jpg', alt: 'Mr. Uma interior — view 10', ...imageDimensions.umaLandscape },
];

function record(args: Omit<Project, 'excerpt' | 'story' | 'image' | 'gallery'> & { cover: string; excerpt: string; story: string }): Project {
  const { cover, ...project } = args;
  return { ...project, image: cover, gallery: project.images.map((image) => image.src), pdfHref: '/project-brochure.pdf' };
}

export const projects: Project[] = [
  record({
    slug: 'flat-301', title: 'FLAT 301', index: '01', location: 'India', year: '2025', area: 'Residential interior', typology: 'Residential', role: 'Interior architecture · Design', status: 'Selected work',
    summary: 'A measured residential interior shaped by warm light, tactile surfaces, and quiet everyday rituals.',
    description: ['FLAT 301 is a residential interior study in proportion, texture, and calm. The rooms are composed as a continuous sequence rather than isolated moments.', 'A restrained material palette lets daylight, joinery, and carefully framed objects carry the character of the home.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Residential interior' }, { label: 'Typology', value: 'Residential' }, { label: 'Role', value: 'Interior architecture · Design' }, { label: 'Status', value: 'Selected work' }],
    images: flatImages, cover: '/projects-covers/flat-301.webp', excerpt: 'A measured residential interior shaped by warm light and tactile surfaces.', story: 'FLAT 301 is a study in proportion, texture, and calm.'
  }),
  record({
    slug: 'gadia-nivas', title: 'Gadia Nivas', index: '02', location: 'India', year: '2025', area: 'Residential interior', typology: 'Residential', role: 'Interior architecture · Design', status: 'Selected work',
    summary: 'A composed home where vernacular memory meets a quieter contemporary language of light and material.',
    description: ['Gadia Nivas brings a sense of domestic memory into a contemporary interior. Its spaces are connected by a soft rhythm of thresholds, views, and pauses.', 'Natural materials and filtered light create a home that feels grounded, legible, and generous across the day.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Residential interior' }, { label: 'Typology', value: 'Residential' }, { label: 'Role', value: 'Interior architecture · Design' }, { label: 'Status', value: 'Selected work' }],
    images: gadiaImages, cover: '/projects-covers/gadia-nivas.webp', excerpt: 'A composed home where vernacular memory meets contemporary light.', story: 'Gadia Nivas is organized as a calm sequence of thresholds and rooms.'
  }),
  record({
    slug: 'revive-25', title: 'Revive-25', index: '03', location: 'India', year: '2025', area: 'Residential interior', typology: 'Residential', role: 'Interior architecture · Design', status: 'Selected work',
    summary: 'An interior renewal balancing bold architectural gestures with a warm and highly livable material palette.',
    description: ['Revive-25 reworks the everyday interior around clarity, comfort, and a stronger sense of arrival. Each space is edited to reveal its essential atmosphere.', 'Contrasting surfaces and generous openings bring rhythm to the home while preserving an easy, lived-in quality.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Residential interior' }, { label: 'Typology', value: 'Residential' }, { label: 'Role', value: 'Interior architecture · Design' }, { label: 'Status', value: 'Selected work' }],
    images: reviveImages, cover: '/projects-covers/revive-25.webp', excerpt: 'An interior renewal balancing bold gestures with a warm palette.', story: 'Revive-25 reworks the everyday interior around clarity and comfort.'
  }),
  record({
    slug: 'mr-uma', title: 'Mr. Uma', index: '04', location: 'India', year: '2025', area: 'Residential interior', typology: 'Residential', role: 'Interior architecture · Design', status: 'Selected work',
    summary: 'A tactile home composed around collected objects, soft transitions, and the changing quality of natural light.',
    description: ['Mr. Uma is a tactile residential interior built around atmosphere and daily use. The rooms hold collected objects, crafted details, and a softened sense of enclosure.', 'Light moves through the material palette over the course of the day, revealing a series of intimate domestic moments.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Residential interior' }, { label: 'Typology', value: 'Residential' }, { label: 'Role', value: 'Interior architecture · Design' }, { label: 'Status', value: 'Selected work' }],
    images: umaImages, cover: '/projects-covers/mr-uma.webp', excerpt: 'A tactile home composed around collected objects and soft transitions.', story: 'Mr. Uma is a tactile residential interior built around atmosphere and daily use.'
  }),
  record({
    slug: 'mr-pottel-great-meat-mate', title: 'Mr. Pottel – Great Meat Mate', index: '05', location: 'India', year: '2025', area: 'Hospitality interior', typology: 'Hospitality', role: 'Interior architecture · Brand environment', status: 'Selected work',
    summary: 'A vivid hospitality interior translating a distinctive food identity into space, rhythm, and material character.',
    description: ['Mr. Pottel – Great Meat Mate is a hospitality interior with a clear, energetic identity. The project turns the brand experience into a sequence of bold surfaces, graphic moments, and practical social spaces.', 'The gallery follows the project from its larger spatial gestures to the details that give the place its memorable character.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Hospitality interior' }, { label: 'Typology', value: 'Hospitality' }, { label: 'Role', value: 'Interior architecture · Brand environment' }, { label: 'Status', value: 'Selected work' }],
    images: pottelImages, cover: '/projects-covers/mr-pottel-great-meat-mate.webp', excerpt: 'A vivid hospitality interior translating a food identity into space.', story: 'Mr. Pottel – Great Meat Mate turns brand experience into a sequence of bold spatial moments.'
  }),
];

export const typologies = ['All', 'Residential', 'Commercial', 'Hospitality', 'Interiors'] as const;
export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }
