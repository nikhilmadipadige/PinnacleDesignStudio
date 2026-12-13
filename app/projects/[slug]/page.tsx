import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectGallery } from '@/components/ui/project-gallery';
import { getProject, projects } from '@/data/projects';
import { siteUrlFor } from '@/lib/site-url';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project
      ? {
        title: project.title,
        description: project.summary,
        alternates: { canonical: siteUrlFor(`/projects/${project.slug}`) },
        openGraph: {
          title: project.title,
          description: project.summary,
          images: [project.image],
          type: 'website',
          url: siteUrlFor(`/projects/${project.slug}`),
        },
      }
    : { title: 'Project not found' };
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
