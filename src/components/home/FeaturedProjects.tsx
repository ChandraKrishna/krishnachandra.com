import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/content/projects';
import { HeatoMeterSpotlight } from '@/components/projects/HeatoMeterSpotlight';

export function FeaturedProjects() {
  const selectedProjects = projects.filter((project) => project.slug !== 'heatometer');

  return <section className="py-24">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className="eyebrow">Selected work</p><h2 className="section-title mt-5">Products I build. Systems I strengthen.</h2></div>
      <Link href="/projects" className="text-sm text-cyan-400">View all projects <ArrowUpRight className="inline h-4 w-4" /></Link>
    </div>
    <HeatoMeterSpotlight />
    <div className="mt-8 grid gap-5 lg:grid-cols-3">
      {selectedProjects.map((project, index) => <Link href={`/projects/${project.slug}`} key={project.slug} className="glass-card group flex min-h-[24rem] flex-col p-7">
        <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-[.18em] text-cyan-400">{project.category}</span><ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400" /></div>
        <div className="my-auto py-10"><span className="text-7xl font-semibold text-white/5">{String(index + 1).padStart(2, '0')}</span><h3 className="-mt-6 text-2xl font-semibold text-white">{project.title}</h3><p className="mt-4 leading-7 text-slate-400">{project.summary}</p></div>
        <div className="flex flex-wrap gap-2">{project.stack.slice(0, 3).map((tool) => <span key={tool} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">{tool}</span>)}</div>
      </Link>)}
    </div>
  </section>;
}
