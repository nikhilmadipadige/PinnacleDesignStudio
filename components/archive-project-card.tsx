import Image from 'next/image';
import Link from 'next/link';
import type { ArchiveProject } from '@/data/archive-projects';

export function ArchiveProjectCard({ project, list = false }: { project: ArchiveProject; list?: boolean }) {
  return (
    <Link
      id={project.slug}
      href={`/projects#${project.slug}`}
      className={`group block ${list ? 'grid grid-cols-[72px_1fr_auto] items-center gap-4 border-t border-white/15 py-5 md:grid-cols-[80px_1fr_1fr_auto]' : ''}`}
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
      <div className={list ? 'contents' : 'mt-4 flex items-start justify-between gap-4'}>
        {list && <span className="meta">{project.index}</span>}
        <div className={list ? '' : 'flex-1'}>
          <h3 className="display text-3xl leading-none transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">{project.title}</h3>
          <p className="mt-2 text-sm text-white/45">{project.meta}</p>
        </div>
        <div className="hidden text-right md:block">
          <div className="meta">{project.category}</div>
          <div className="mt-1 text-sm text-white/55">Selected work</div>
        </div>
        <span className="meta text-white/70">{project.index}</span>
      </div>
    </Link>
  );
}
