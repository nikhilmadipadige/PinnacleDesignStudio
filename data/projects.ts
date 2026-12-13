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
  coverAlt: string;
  gallery: string[];
  summary: string;
  description: string[];
  meta: { label: string; value: string }[];
  images: GalleryImageRecord[];
  pdfHref?: string;
};

const flatImages: GalleryImageRecord[] = [
  { src: '/projects/flat-301/01.webp', alt: 'Hallway with a dark wood door and console', width: 1800, height: 832 },
  { src: '/projects/flat-301/02.webp', alt: 'Dining table between a wood screen and living room', width: 1800, height: 1013 },
  { src: '/projects/flat-301/03.webp', alt: 'Open kitchen with wood cabinetry and counter seating', width: 1800, height: 1013 },
  { src: '/projects/flat-301/04.webp', alt: 'L-shaped kitchen with dark cabinets and warm lighting', width: 1800, height: 1013 },
  { src: '/projects/flat-301/05.webp', alt: 'Dining table beside a wall mirror and potted plant', width: 1800, height: 1013 },
  { src: '/projects/flat-301/06.webp', alt: 'Living and dining room with a wood table and sofa', width: 1800, height: 1013 },
  { src: '/projects/flat-301/07.webp', alt: 'Living room with sofa, coffee table, and television', width: 1800, height: 1013 },
  { src: '/projects/flat-301/08.webp', alt: 'Bedroom with patterned bedspread and built-in wardrobe', width: 1800, height: 1013 },
  { src: '/projects/flat-301/09.webp', alt: 'Cream sofa beside a curtained window and floor lamp', width: 1800, height: 1013 },
  { src: '/projects/flat-301/10.webp', alt: 'Dining area opening to a balcony through glass doors', width: 1800, height: 1013 },
  { src: '/projects/flat-301/11.webp', thumb: '/projects/flat-301/11-sm.webp', width: 2000, height: 1125, alt: 'L-shaped kitchen with gas cooktop, sink, and rows of cabinets' } as GalleryImageRecord,
  { src: '/projects/flat-301/12.webp', thumb: '/projects/flat-301/12-sm.webp', width: 2000, height: 1125, alt: 'Wood dining table and open living room with sofa and television' } as GalleryImageRecord,
  { src: '/projects/flat-301/13.webp', thumb: '/projects/flat-301/13-sm.webp', width: 2000, height: 1125, alt: 'Bedroom with patterned bed, built-in wardrobes, and wall-mounted desk' } as GalleryImageRecord,
  { src: '/projects/flat-301/14.webp', thumb: '/projects/flat-301/14-sm.webp', width: 2000, height: 1125, alt: 'Cream sofas beside curtained window, floor lamp, and wooden door' } as GalleryImageRecord,
  { src: '/projects/flat-301/15.webp', thumb: '/projects/flat-301/15-sm.webp', width: 2000, height: 1125, alt: 'Cream sofas and round glass table beneath framed wall art' } as GalleryImageRecord,
];

const gadiaImages: GalleryImageRecord[] = [
  { src: '/projects/gadia-nivas/01.webp', alt: 'Corner sofa and coffee table before curtained windows', width: 1200, height: 1800 },
  { src: '/projects/gadia-nivas/02.webp', alt: 'Low sofa and coffee table against a curtained window', width: 1800, height: 1200 },
  { src: '/projects/gadia-nivas/03.webp', alt: 'Living room with sectional sofa and square coffee table', width: 1800, height: 1200 },
  { src: '/projects/gadia-nivas/04.webp', alt: 'Wooden bench before a red textured wall panel', width: 1800, height: 1200 },
  { src: '/projects/gadia-nivas/05.webp', alt: 'Television wall with a low console and display shelves', width: 1800, height: 1200 },
  { src: '/projects/gadia-nivas/06.webp', alt: 'Bedroom with patterned headboard and wood wardrobe', width: 1800, height: 1200 },
  { src: '/projects/gadia-nivas/07.webp', alt: 'Bed beside a vertical wood-slat feature wall', width: 1200, height: 1800 },
  { src: '/projects/gadia-nivas/08.webp', alt: 'Bedroom with a bed, wood wall panels, and window', width: 1200, height: 1800 },
  { src: '/projects/gadia-nivas/09.webp', alt: 'Bed beside a dark wood wardrobe and patterned floor', width: 1200, height: 1800 },
  { src: '/projects/gadia-nivas/10.webp', alt: 'Compact study nook with a desk and chair', width: 1200, height: 1800 },
  { src: '/projects/gadia-nivas/11.webp', thumb: '/projects/gadia-nivas/11-sm.webp', width: 1335, height: 2000, alt: 'Corner sofa beneath Buddha portrait, with a glass coffee table.' } as GalleryImageRecord,
  { src: '/projects/gadia-nivas/12.webp', thumb: '/projects/gadia-nivas/12-sm.webp', width: 1333, height: 2000, alt: 'Suspended wooden bench beside a brick wall, with sofa and table.' } as GalleryImageRecord,
  { src: '/projects/gadia-nivas/13.webp', thumb: '/projects/gadia-nivas/13-sm.webp', width: 2000, height: 1333, alt: 'Wall-mounted television and console beside display shelves and patterned floor tiles.' } as GalleryImageRecord,
  { src: '/projects/gadia-nivas/14.webp', thumb: '/projects/gadia-nivas/14-sm.webp', width: 2000, height: 1333, alt: 'Sectional sofa before curtained windows, with a suspended wooden bench.' } as GalleryImageRecord,
  { src: '/projects/gadia-nivas/15.webp', thumb: '/projects/gadia-nivas/15-sm.webp', width: 1333, height: 2000, alt: 'Desk and chair beneath a wall-mounted television, beside a bed and door.' } as GalleryImageRecord,
  { src: '/projects/gadia-nivas/16.webp', thumb: '/projects/gadia-nivas/16-sm.webp', width: 2000, height: 1333, alt: 'Close-up of two brass handles between textured panels and dark wood.' } as GalleryImageRecord,
];

const reviveImages: GalleryImageRecord[] = [
  { src: '/projects/revive-25/01.webp', alt: 'Dining table near a staircase and glass doors', width: 1800, height: 1013 },
  { src: '/projects/revive-25/02.webp', alt: 'Dining area with a table, chairs, and open kitchen', width: 1800, height: 1013 },
  { src: '/projects/revive-25/03.webp', alt: 'Bedroom with a bed and built-in wardrobe', width: 1800, height: 1013 },
  { src: '/projects/revive-25/04.webp', alt: 'Living room beneath a staircase with sofa and television', width: 1800, height: 1013 },
  { src: '/projects/revive-25/05.webp', alt: 'Built-in display cabinet with arched niches and shelves', width: 1800, height: 1013 },
  { src: '/projects/revive-25/06.webp', alt: 'Bedroom with blue bed linen beside a glass partition', width: 1800, height: 1013 },
  { src: '/projects/revive-25/07.webp', alt: 'Dining table beside a curtained window and kitchen', width: 1800, height: 1013 },
  { src: '/projects/revive-25/08.webp', alt: 'Dining table at the foot of a staircase', width: 1800, height: 1013 },
  { src: '/projects/revive-25/09.webp', alt: 'Dining area with bar stools beside a window', width: 1800, height: 1013 },
  { src: '/projects/revive-25/10.webp', alt: 'Living room with blue sofa, armchair, and coffee table', width: 1800, height: 1013 },
  { src: '/projects/revive-25/11.webp', thumb: '/projects/revive-25/11-sm.webp', width: 2000, height: 1125, alt: 'Blue tufted sofa and cream armchair beside a round coffee table' } as GalleryImageRecord,
  { src: '/projects/revive-25/12.webp', thumb: '/projects/revive-25/12-sm.webp', width: 2000, height: 1125, alt: 'Dining table and blue bar stools beside a curtained window' } as GalleryImageRecord,
  { src: '/projects/revive-25/13.webp', thumb: '/projects/revive-25/13-sm.webp', width: 2000, height: 1125, alt: 'Dining table facing cream kitchen cabinets and a dark refrigerator' } as GalleryImageRecord,
  { src: '/projects/revive-25/14.webp', thumb: '/projects/revive-25/14-sm.webp', width: 2000, height: 1125, alt: 'Kitchen island with sink, pendant lights, and cream cabinets' } as GalleryImageRecord,
  { src: '/projects/revive-25/15.webp', thumb: '/projects/revive-25/15-sm.webp', width: 2000, height: 1125, alt: 'Bed with tufted headboard beside a white chest and wardrobe' } as GalleryImageRecord,
  { src: '/projects/revive-25/16.webp', thumb: '/projects/revive-25/16-sm.webp', width: 2000, height: 1125, alt: 'Living room with television wall, display cabinets, and sofa' } as GalleryImageRecord,
];

const umaImages: GalleryImageRecord[] = [
  { src: '/projects/mr-uma/01.webp', alt: 'Living room with a white sofa and wall-mounted television', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/02.webp', alt: 'Living room with sofa, coffee table, and pendant lights', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/03.webp', alt: 'Seating area beside plants and a red brick garden wall', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/04.webp', alt: 'Bedroom with upholstered bed and sheer curtains', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/05.webp', alt: 'Bedroom with bed, ceiling fan, and wall-mounted air conditioner', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/06.webp', alt: 'Bedroom with wood wardrobe and full-height window', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/07.webp', alt: 'Bedroom with a navy bed runner and curtained window', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/08.webp', alt: 'Bedside table beneath a curved wall niche', width: 1350, height: 1800 },
  { src: '/projects/mr-uma/09.webp', alt: 'Kitchen and dining area with a wood table and patterned floor', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/10.webp', alt: 'Kitchen counter and dining table beside tall windows', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/11.webp', alt: 'Kitchen with brown cabinets, glass-front cupboards, and patterned floor tiles', width: 1800, height: 1350 },
  { src: '/projects/mr-uma/12.webp', thumb: '/projects/mr-uma/12-sm.webp', width: 2000, height: 1500, alt: 'Brown kitchen cabinets, silver refrigerator, and colorful patterned floor tiles' } as GalleryImageRecord,
  { src: '/projects/mr-uma/13.webp', thumb: '/projects/mr-uma/13-sm.webp', width: 2000, height: 1500, alt: 'L-shaped brown kitchen with white counters and a dining table' } as GalleryImageRecord,
  { src: '/projects/mr-uma/14.webp', thumb: '/projects/mr-uma/14-sm.webp', width: 2000, height: 1500, alt: 'Light sofas and wooden coffee table beside a brick wall planter' } as GalleryImageRecord,
  { src: '/projects/mr-uma/15.webp', thumb: '/projects/mr-uma/15-sm.webp', width: 2000, height: 1500, alt: 'Cream sofa in front of leafy plants and a red brick wall' } as GalleryImageRecord,
  { src: '/projects/mr-uma/16.webp', thumb: '/projects/mr-uma/16-sm.webp', width: 2000, height: 1500, alt: 'Living room with sofas, hanging woven panels, and a wall-mounted television' } as GalleryImageRecord,
  { src: '/projects/mr-uma/17.webp', thumb: '/projects/mr-uma/17-sm.webp', width: 2000, height: 1500, alt: 'Bed with floral throw, sheer curtains, and elephant-patterned wardrobe panels' } as GalleryImageRecord,
  { src: '/projects/mr-uma/18.webp', thumb: '/projects/mr-uma/18-sm.webp', width: 1500, height: 2000, alt: 'Bed with blue runner, beige throw, and tall curtained window' } as GalleryImageRecord,
  { src: '/projects/mr-uma/19.webp', thumb: '/projects/mr-uma/19-sm.webp', width: 2000, height: 1125, alt: 'Brown L-shaped kitchen with peninsula counter and patterned floor tiles' } as GalleryImageRecord,
  { src: '/projects/mr-uma/20.webp', thumb: '/projects/mr-uma/20-sm.webp', width: 1125, height: 2000, alt: 'Wood dining table with chairs, fruit bowl, and woven pendant screens' } as GalleryImageRecord,
];

const pottelImages: GalleryImageRecord[] = [
  { src: '/projects/mr-pottel-great-meat-mate/01.webp', alt: 'Restaurant dining room with red banquettes and white tables', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/02.webp', alt: 'Restaurant tables beside red seating and circular wall décor', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/03.webp', alt: 'Dining area with white tables, red banquette, and wood screen', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/04.webp', alt: 'Restaurant with arched openings and white dining tables', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/05.webp', alt: 'Red booth seating beneath curved wall panels', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/06.webp', alt: 'Dining tables beneath sculptural wall panels and pendant lights', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/07.webp', alt: 'Rows of dining tables beside red banquette and indoor plants', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/08.webp', alt: 'Red arched doorway and booth seating in the dining room', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/09.webp', alt: 'Restaurant dining tables beside a red arched doorway', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/10.webp', alt: 'Restaurant exterior with canopy, sign, and glazed windows', width: 1800, height: 1013 },
  { src: '/projects/mr-pottel-great-meat-mate/11.webp', thumb: '/projects/mr-pottel-great-meat-mate/11-sm.webp', width: 2000, height: 1125, alt: 'Dining room with white tables, gray chairs, plants, and pendant lights' } as GalleryImageRecord,
  { src: '/projects/mr-pottel-great-meat-mate/12.webp', thumb: '/projects/mr-pottel-great-meat-mate/12-sm.webp', width: 2000, height: 1125, alt: 'Restaurant seating with red wall panels, round decorations, and plants' } as GalleryImageRecord,
  { src: '/projects/mr-pottel-great-meat-mate/13.webp', thumb: '/projects/mr-pottel-great-meat-mate/13-sm.webp', width: 2000, height: 1125, alt: 'White dining tables beside red booths and an arched red door' } as GalleryImageRecord,
  { src: '/projects/mr-pottel-great-meat-mate/14.webp', thumb: '/projects/mr-pottel-great-meat-mate/14-sm.webp', width: 2000, height: 1125, alt: 'Long red booth seating, white tables, plants, and a red-trimmed arch' } as GalleryImageRecord,
  { src: '/projects/mr-pottel-great-meat-mate/15.webp', thumb: '/projects/mr-pottel-great-meat-mate/15-sm.webp', width: 2000, height: 1125, alt: 'Mr Pottel Great Meat Mate logo sign framed by leafy plants' } as GalleryImageRecord,
  { src: '/projects/mr-pottel-great-meat-mate/16.webp', thumb: '/projects/mr-pottel-great-meat-mate/16-sm.webp', width: 2000, height: 1125, alt: 'Mr Pottel restaurant exterior with canopy, signage, and open forecourt' } as GalleryImageRecord,
  { src: '/projects/mr-pottel-great-meat-mate/17.webp', thumb: '/projects/mr-pottel-great-meat-mate/17-sm.webp', width: 2000, height: 1125, alt: 'Close-up of Mr Pottel Great Meat Mate lettering on the facade' } as GalleryImageRecord,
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
    images: flatImages, cover: '/projects-covers/flat-301.webp', coverAlt: 'Living and dining room with wood table, sofa, and curtained windows', excerpt: 'A measured residential interior shaped by warm light and tactile surfaces.', story: 'FLAT 301 is a study in proportion, texture, and calm.'
  }),
  record({
    slug: 'gadia-nivas', title: 'Gadia Nivas', index: '02', location: 'India', year: '2025', area: 'Residential interior', typology: 'Residential', role: 'Interior architecture · Design', status: 'Selected work',
    summary: 'A composed home where vernacular memory meets a quieter contemporary language of light and material.',
    description: ['Gadia Nivas brings a sense of domestic memory into a contemporary interior. Its spaces are connected by a soft rhythm of thresholds, views, and pauses.', 'Natural materials and filtered light create a home that feels grounded, legible, and generous across the day.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Residential interior' }, { label: 'Typology', value: 'Residential' }, { label: 'Role', value: 'Interior architecture · Design' }, { label: 'Status', value: 'Selected work' }],
    images: gadiaImages, cover: '/projects-covers/gadia-nivas.webp', coverAlt: 'Living room with sectional seating, coffee table, and framed art', excerpt: 'A composed home where vernacular memory meets contemporary light.', story: 'Gadia Nivas is organized as a calm sequence of thresholds and rooms.'
  }),
  record({
    slug: 'revive-25', title: 'Revive-25', index: '03', location: 'India', year: '2025', area: 'Residential interior', typology: 'Residential', role: 'Interior architecture · Design', status: 'Selected work',
    summary: 'An interior renewal balancing bold architectural gestures with a warm and highly livable material palette.',
    description: ['Revive-25 reworks the everyday interior around clarity, comfort, and a stronger sense of arrival. Each space is edited to reveal its essential atmosphere.', 'Contrasting surfaces and generous openings bring rhythm to the home while preserving an easy, lived-in quality.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Residential interior' }, { label: 'Typology', value: 'Residential' }, { label: 'Role', value: 'Interior architecture · Design' }, { label: 'Status', value: 'Selected work' }],
    images: reviveImages, cover: '/projects-covers/revive-25.webp', coverAlt: 'Dining area beside a staircase and dark-framed glass door', excerpt: 'An interior renewal balancing bold gestures with a warm palette.', story: 'Revive-25 reworks the everyday interior around clarity and comfort.'
  }),
  record({
    slug: 'mr-uma', title: 'Mr. Uma', index: '04', location: 'India', year: '2025', area: 'Residential interior', typology: 'Residential', role: 'Interior architecture · Design', status: 'Selected work',
    summary: 'A tactile home composed around collected objects, soft transitions, and the changing quality of natural light.',
    description: ['Mr. Uma is a tactile residential interior built around atmosphere and daily use. The rooms hold collected objects, crafted details, and a softened sense of enclosure.', 'Light moves through the material palette over the course of the day, revealing a series of intimate domestic moments.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Residential interior' }, { label: 'Typology', value: 'Residential' }, { label: 'Role', value: 'Interior architecture · Design' }, { label: 'Status', value: 'Selected work' }],
    images: umaImages, cover: '/projects-covers/mr-uma.webp', coverAlt: 'Kitchen with dark cabinetry, island, and stainless-steel appliances', excerpt: 'A tactile home composed around collected objects and soft transitions.', story: 'Mr. Uma is a tactile residential interior built around atmosphere and daily use.'
  }),
  record({
    slug: 'mr-pottel-great-meat-mate', title: 'Mr. Pottel – Great Meat Mate', index: '05', location: 'India', year: '2025', area: 'Hospitality interior', typology: 'Hospitality', role: 'Interior architecture · Brand environment', status: 'Selected work',
    summary: 'A vivid hospitality interior translating a distinctive food identity into space, rhythm, and material character.',
    description: ['Mr. Pottel – Great Meat Mate is a hospitality interior with a clear, energetic identity. The project turns the brand experience into a sequence of bold surfaces, graphic moments, and practical social spaces.', 'The gallery follows the project from its larger spatial gestures to the details that give the place its memorable character.'],
    meta: [{ label: 'Location', value: 'India' }, { label: 'Year', value: '2025' }, { label: 'Area', value: 'Hospitality interior' }, { label: 'Typology', value: 'Hospitality' }, { label: 'Role', value: 'Interior architecture · Brand environment' }, { label: 'Status', value: 'Selected work' }],
    images: pottelImages, cover: '/projects-covers/mr-pottel-great-meat-mate.webp', coverAlt: 'Restaurant dining room with red banquettes, white tables, and round wall accents', excerpt: 'A vivid hospitality interior translating a food identity into space.', story: 'Mr. Pottel – Great Meat Mate turns brand experience into a sequence of bold spatial moments.'
  }),
];

export const typologies = ['All', 'Residential', 'Commercial', 'Hospitality', 'Interiors'] as const;
export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }
