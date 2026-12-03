import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ArchiveProject } from '@/data/archive-projects';

export function ArchiveProjectCard({ project, list = false }: { project: ArchiveProject; list?: boolean }) {
  return (
    <Link
      id={project.slug}
      href={`/projects/${project.slug}`}
      className={`group block ${list ? 'grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 border-t border-white/15 py-5 md:grid-cols-[80px_minmax(0,1fr)_auto]' : ''}`}
    >
      {!list && (
        <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover grayscale transition duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-black/10 transition group-hover:bg-transparent" />
          <span className="absolute left-4 top-4 text-[10px] tracking-[.16em] text-white/75">{project.index}</span>
        </div>
      )}
      <div className={list ? 'contents' : 'mt-4 flex min-w-0 items-start justify-between gap-4'}>
        {list && <span className="meta">{project.index}</span>}
        <div className={list ? 'min-w-0' : 'min-w-0 flex-1'}>
          <h3 className="display break-words text-[clamp(1.9rem,8vw,3rem)] leading-[.92] tracking-[-.025em] transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">{project.title}</h3>
          <p className="mt-2 text-sm text-white/45">{project.meta}</p>
        </div>
        <div className="hidden text-right md:block">
          <div className="meta">{project.category}</div>
          <div className="mt-1 text-sm text-white/55">Selected work</div>
        </div>
        <span className="meta inline-flex shrink-0 items-center gap-2 text-white/70">View <ArrowUpRight size={14} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}
