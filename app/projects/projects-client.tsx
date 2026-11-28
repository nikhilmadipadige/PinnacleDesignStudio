'use client';
import { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { ArchiveProjectCard } from '@/components/archive-project-card';
import { archiveCategories, archiveProjects } from '@/data/archive-projects';
export default function ProjectsClient() {
  const [filter, setFilter] = useState<string>('All'); const [list, setList] = useState(false);
  const filtered = filter === 'All' ? archiveProjects : archiveProjects.filter((project) => project.category === filter);
  return <><div className="flex flex-wrap items-center justify-between gap-5 border-y border-white/15 py-5"><div className="flex flex-wrap gap-5">{archiveCategories.map((item) => <button key={item} onClick={() => setFilter(item)} className={`text-[10px] uppercase tracking-[.16em] transition ${filter === item ? 'text-white' : 'text-white/40 hover:text-white'}`}>{item}</button>)}</div><div className="flex gap-2"><button aria-label="Grid view" onClick={() => setList(false)} className={`p-2 ${!list ? 'bg-white text-black' : 'text-white/40'}`}><LayoutGrid size={15} /></button><button aria-label="List view" onClick={() => setList(true)} className={`p-2 ${list ? 'bg-white text-black' : 'text-white/40'}`}><List size={15} /></button></div></div><div className={list ? 'mt-12' : 'mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2'}>{filtered.map((project) => <ArchiveProjectCard key={project.slug} project={project} list={list} />)}</div></>;
}
