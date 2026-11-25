export type Founder = { slug: string; name: string; role: string; description: string; image: string; link: string };
const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=82&sat=-100`;
export const founders: Founder[] = [
  { slug: 'julian-croft', name: 'Julian Croft', role: 'Lighting Designer & Co-Founder', description: 'Shapes atmosphere through the quiet choreography of light.', image: img('photo-1518005020951-eccb494ad742'), link: '/founders#julian-croft' },
  { slug: 'marcus-thorne', name: 'Marcus Thorne', role: 'Master Craftsman & Co-Founder', description: 'Keeps material, hand, and time in the same conversation.', image: img('photo-1473448912268-2022ce9509d8'), link: '/founders#marcus-thorne' },
  { slug: 'clara-sterling', name: 'Clara Sterling', role: 'Studio Director & Co-Founder', description: 'Builds the frameworks that let good ideas become precise work.', image: img('photo-1545259741-2ea3ebf61fa3'), link: '/founders#clara-sterling' },
  { slug: 'alexander-vance', name: 'Alexander Vance', role: 'Principal Architect & Co-Founder', description: 'Leads each project back to its essential spatial question.', image: img('photo-1497366754035-f200968a6e72'), link: '/founders#alexander-vance' },
  { slug: 'elena-rostova', name: 'Elena Rostova', role: 'Lead Designer & Co-Founder', description: 'Finds the human scale inside every larger architectural gesture.', image: img('photo-1511497584788-876760111969'), link: '/founders#elena-rostova' },
];
