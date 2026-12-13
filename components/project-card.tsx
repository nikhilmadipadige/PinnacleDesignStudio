import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/projects';

export function ProjectCard({ project, list = false }: { project: Project; list?: boolean }) {
  return <Link href={`/projects/${project.slug}`} className={`group block ${list ? 'grid grid-cols-[72px_1fr_auto] items-center gap-4 border-t border-white/15 py-5 md:grid-cols-[80px_1fr_1fr_auto]' : ''}`}>
    {!list && <div className="relative aspect-[4/3] overflow-hidden bg-white/5"><Image src={project.image} alt={project.coverAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover grayscale transition duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0" /><div className="absolute inset-0 bg-black/10 transition group-hover:bg-transparent" /></div>}
    <div className={list ? 'contents' : 'mt-4 flex items-start justify-between gap-4'}><span className="meta">{project.index}</span><div className={list ? '' : 'flex-1'}><h2 className="display text-3xl leading-none transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">{project.title}</h2><p className="mt-2 text-sm text-white/45">{project.excerpt}</p></div><div className="hidden text-right md:block"><div className="meta">{project.typology}</div><div className="mt-1 text-sm text-white/55">{project.location}</div></div><span className="meta text-white/70">{project.year}</span></div>
  </Link>;
}
