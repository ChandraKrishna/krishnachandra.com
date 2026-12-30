import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, ExternalLink, Smartphone } from 'lucide-react';
import { projects } from '@/content/projects';

export function HeatoMeterSpotlight() {
  const project = projects.find((item) => item.slug === 'heatometer');
  if (!project?.image || !project.websiteUrl) return null;

  return (
    <article className="glass-card mt-9 overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
        <a href={project.websiteUrl} target="_blank" rel="noreferrer" aria-label="Open the HeatoMeter website in a new tab" className="group relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-[1.25rem] border border-white/80 bg-gradient-to-br from-sky-100 via-white to-blue-100 px-5 pt-5">
          <span className="absolute left-4 top-4 rounded-full border border-white/90 bg-white/75 px-3 py-1 text-xs font-semibold text-sky-800 shadow-sm">LIVE ON ANDROID</span>
          <Image src={project.image} alt={project.imageAlt || 'HeatoMeter app dashboard'} width={486} height={1050} sizes="(max-width: 1024px) 80vw, 360px" className="h-[22rem] w-auto rounded-t-[1.4rem] object-contain object-bottom drop-shadow-[0_18px_24px_rgba(25,74,110,.2)] transition duration-300 group-hover:-translate-y-1" />
        </a>
        <div className="py-3">
          <p className="eyebrow flex items-center gap-2"><Smartphone className="h-4 w-4" /> Independent Android product</p>
          <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">HeatoMeter</h3>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[.14em] text-sky-700">Created, developed & owned by Krishna Chandra</p>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">{project.summary}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">{project.features.slice(1, 5).map((feature) => <li key={feature} className="flex items-start gap-2 text-sm leading-6 text-slate-300"><Check className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />{feature}</li>)}</ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.websiteUrl} target="_blank" rel="noreferrer" className="button-primary">Open HeatoMeter <ExternalLink className="h-4 w-4" /></a>
            {project.storeUrl && <a href={project.storeUrl} target="_blank" rel="noreferrer" className="button-secondary">Google Play <ExternalLink className="h-4 w-4" /></a>}
            <Link href={`/projects/${project.slug}/`} className="button-secondary">Product details <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </article>
  );
}
