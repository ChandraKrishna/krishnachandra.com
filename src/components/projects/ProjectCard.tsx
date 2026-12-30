import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Building2, CalendarRange, ExternalLink } from 'lucide-react';
import type { Project } from '@/types/project';

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return <article className="glass-card group flex min-h-[25rem] flex-col overflow-hidden">
    {project.image && <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-white to-blue-100 px-5 pt-5">
      <Image src={project.image} alt={project.imageAlt || `${project.title} app screenshot`} width={486} height={1050} sizes="(max-width: 768px) 80vw, 350px" className="h-full w-auto rounded-t-2xl object-contain object-bottom drop-shadow-[0_12px_18px_rgba(25,74,110,.18)] transition duration-300 group-hover:-translate-y-1" />
      <span className="absolute left-4 top-4 rounded-full border border-white/90 bg-white/80 px-3 py-1 text-xs font-semibold text-sky-800">{project.status}</span>
    </div>}
    <div className="flex flex-1 flex-col p-7">
      <div className="flex items-start justify-between gap-4"><span className="text-xs uppercase tracking-[.18em] text-cyan-400">{project.category}</span><span className="text-xs text-slate-400">{String(index + 1).padStart(2, '0')}</span></div>
      <h2 className="mt-5 text-2xl font-semibold leading-tight text-white">{project.title}</h2>
      {project.role && <p className="mt-2 text-xs font-semibold uppercase tracking-[.12em] text-sky-700">{project.role}</p>}
      <div className="mt-4 space-y-2 text-sm text-slate-400"><p className="flex items-center gap-2"><Building2 className="h-4 w-4 text-cyan-400" />{project.organization}</p><p className="flex items-center gap-2"><CalendarRange className="h-4 w-4 text-cyan-400" />{project.period}</p></div>
      <p className="mt-5 flex-1 leading-7 text-slate-300">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">{project.stack.slice(0, 3).map((skill) => <span key={skill} className="rounded-full border border-slate-500/40 bg-slate-800/30 px-3 py-1 text-xs text-slate-300">{skill}</span>)}</div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-600/40 pt-5">
        <Link href={`/projects/${project.slug}/`} className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300">Project details <ArrowUpRight className="h-4 w-4" /></Link>
        {project.websiteUrl && <a href={project.websiteUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300">Open live app <ExternalLink className="h-4 w-4" /></a>}
        {project.storeUrl && <a href={project.storeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300">Google Play <ExternalLink className="h-4 w-4" /></a>}
      </div>
    </div>
  </article>;
}
