import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ExternalLink, Linkedin, Smartphone } from 'lucide-react';
import { profile } from '@/content/profile';

export function HeroSection() {
  return <section className="relative flex min-h-[72vh] items-center py-16 sm:py-20">
    <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
    <div className="relative z-10 w-full">
      <div className="mb-10 flex items-center gap-3 text-sm text-slate-400"><span className="h-px w-10 bg-cyan-400" /> Based in {profile.location}</div>
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
        <div><p className="eyebrow mb-4">Software cum Performance Engineering · HeatoMeter Product Owner</p><div className="profile-orbit relative mx-auto aspect-square w-full max-w-[28rem] rounded-full p-[6px]">
          <figure className="relative z-10 h-full w-full overflow-hidden rounded-full border-4 border-white/95 bg-white shadow-[0_18px_42px_rgba(39,96,132,.18)]">
            <h1 className="sr-only">Built to perform. Made to matter.</h1>
            <Image src="/images/krishna-chandra-performance-engineer.webp" alt="Krishna Chandra, performance engineering leader and HeatoMeter app owner, in a smart-casual portrait" fill priority sizes="(max-width: 1024px) 85vw, 448px" className="object-cover object-[center_8%]" />
          </figure>
        </div></div>
        <div className="pb-2"><p className="text-xl leading-8 text-slate-300">I’m <strong className="font-medium text-white">{profile.name}</strong>. {profile.tagline}</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/projects/" className="button-primary">Explore my work <ArrowUpRight className="h-4 w-4" /></Link><a href={profile.linkedin} target="_blank" rel="noreferrer" className="button-secondary"><Linkedin className="h-4 w-4" /> LinkedIn</a></div><a href="https://heatometer.krishnachandra.com/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-white/60 px-4 py-2 text-sm font-medium text-sky-800 transition hover:bg-white"><Smartphone className="h-4 w-4" /> Independent APP Owner: HeatoMeter <ExternalLink className="h-4 w-4" /></a>
          <div className="project-flow mt-8" role="group" aria-label="Project flow from idea through plan and build to live release">
            <p className="project-flow-label">A clear path from idea to live</p>
            <ol className="project-flow-steps">
              {['Idea', 'Plan', 'Build', 'Live'].map((step, index) => <li key={step} className={`project-flow-step project-flow-step-${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}
            </ol>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
