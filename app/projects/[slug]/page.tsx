import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectGallery } from '@/components/ui/project-gallery';
import { getProject, projects } from '@/data/projects';
import { siteUrlFor } from '@/lib/site-url';
import { socialShareImage } from '@/lib/social-share-image';

const projectDescriptions: Record<string, string> = {
  'flat-301': 'Pinnacle Design Studio in Hyderabad, India presents FLAT 301, a residential interior shaped by warm light, tactile surfaces, and daily rituals.',
  'gadia-nivas': 'Pinnacle Design Studio in Hyderabad, India presents Gadia Nivas, a residential interior blending domestic memory, natural materials, and light.',
  'revive-25': 'Pinnacle Design Studio in Hyderabad, India presents Revive-25, a residential interior balancing bold gestures with everyday comfort.',
  'mr-uma': 'Pinnacle Design Studio in Hyderabad, India presents Mr. Uma, a residential interior shaped by collected objects and changing daylight.',
  'mr-pottel-great-meat-mate': 'Pinnacle Design Studio in Hyderabad, India presents Mr. Pottel – Great Meat Mate, a hospitality interior with a vivid spatial identity.',
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project not found', description: 'This project page could not be found.' };

  const shortTitle = project.slug === 'mr-pottel-great-meat-mate' ? 'Mr. Pottel' : project.title;
  const seoTitle = `${shortTitle} | ${project.typology} | Pinnacle Design Studio`;
  const description = projectDescriptions[project.slug];

  return {
    title: { absolute: seoTitle },
    description,
    alternates: { canonical: siteUrlFor(`/projects/${project.slug}`) },
    openGraph: {
      title: seoTitle,
      description,
      images: [socialShareImage],
      type: 'website',
      url: siteUrlFor(`/projects/${project.slug}`),
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
      images: [socialShareImage.url],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <ProjectGallery
      project={{
        slug: project.slug,
        title: project.title,
        summary: project.summary,
        description: project.description,
        meta: project.meta,
        images: project.images,
        pdfHref: project.pdfHref,
        next: { slug: nextProject.slug, title: nextProject.title },
      }}
    />
  );
}
