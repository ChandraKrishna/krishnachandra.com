import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Gauge, Globe, PenTool, Search, ShieldCheck, Network } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import { HeatoMeterSpotlight } from '@/components/projects/HeatoMeterSpotlight';
import { pageMetadata } from '@/lib/pageMetadata';
import { profile } from '@/content/profile';
import { experience } from '@/content/experience';

export const metadata = pageMetadata(
  'Performance Engineer & Android App Owner',
  'Krishna Chandra leads performance engineering and owns HeatoMeter, an Android app for battery temperature and phone-health insights.',
  '/',
);

const outcomes = [
  { icon: Gauge, title: 'Performance by design', text: 'Workload models and test strategies grounded in real user behaviour.' },
  { icon: Search, title: 'Clearer root-cause analysis', text: 'Application, database, infrastructure, and network signals connected into one story.' },
  { icon: Network, title: 'Delivery at enterprise scale', text: 'Repeatable practices that align engineering teams, pipelines, and stakeholders.' },
  { icon: ShieldCheck, title: 'Confidence before release', text: 'Clear evidence and risk communication for better go-live decisions.' },
];

const serviceGroups = [
  { icon: Gauge, title: 'Performance engineering', text: 'Load testing, automation, observability, and bottleneck analysis for dependable systems.', href: '/expertise/' },
  { icon: Globe, title: 'Websites & Android apps', text: 'Useful digital experiences shaped around clear goals and real user needs.', href: '/services/' },
  { icon: PenTool, title: 'Brand & product design', text: 'Visual identity, print, packaging, and design services for growing businesses.', href: '/services/' },
];

export default function Home() {
  const organisationCount = new Set(experience.map((role) => role.company)).size;
  const industryCount = new Set(experience.flatMap((role) => role.industries || [])).size;

  return <>
    <HeroSection />
    <section className="border-y border-white/10 py-7"><div className="grid gap-4 text-sm text-slate-400 sm:grid-cols-2 lg:grid-cols-4">{[`${profile.experienceYears} years in engineering`, `${organisationCount} enterprise organisations`, `${industryCount} industry domains`, '2x Best Performer'].map((item) => <div key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />{item}</div>)}</div></section>

    <section className="py-16 sm:py-20" aria-labelledby="heatometer-home-title">
      <div className="max-w-2xl"><p className="eyebrow">Independent product</p><h2 id="heatometer-home-title" className="section-title mt-4">I build products, too.</h2><p className="mt-4 leading-7 text-slate-400">Alongside enterprise engineering, I created and own HeatoMeter, a live Android app for battery temperature and phone-health insights.</p></div>
      <HeatoMeterSpotlight />
    </section>

    <section className="border-y border-white/10 py-20"><p className="eyebrow">How I create impact</p><div className="mt-5 grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><div><h2 className="section-title">From a slow system to a clear engineering decision.</h2><p className="mt-5 max-w-md leading-7 text-slate-400">I connect realistic testing with useful evidence so teams can make confident decisions about performance and release readiness.</p></div><div className="grid gap-4 sm:grid-cols-2">{outcomes.map(({ icon: Icon, title, text }, index) => <article key={title} className="glass-card p-6"><div className="mb-7 flex items-start justify-between"><Icon className="h-6 w-6 text-cyan-400" /><span className="text-xs text-slate-600">0{index + 1}</span></div><h3 className="text-lg font-semibold text-white">{title}</h3><p className="mt-2 leading-7 text-slate-400">{text}</p></article>)}</div></div></section>

    <section id="services" className="py-20"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Services</p><h2 className="section-title mt-4">Ways I can help.</h2></div><Link href="/services/" className="button-secondary">Explore all services <ArrowUpRight className="h-4 w-4" /></Link></div><div className="mt-9 grid gap-5 md:grid-cols-3">{serviceGroups.map(({ icon: Icon, title, text, href }) => <Link key={title} href={href} className="glass-card group p-6"><Icon className="h-6 w-6 text-cyan-400" /><h3 className="mt-7 text-xl font-semibold text-white group-hover:text-cyan-300">{title}</h3><p className="mt-3 leading-7 text-slate-400">{text}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400">Learn more <ArrowUpRight className="h-4 w-4" /></span></Link>)}</div></section>

    <section className="my-16 overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-cyan-400 px-6 py-14 text-center text-slate-950 md:px-12"><p className="text-sm font-semibold uppercase tracking-[.22em]">Build with confidence</p><h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">Make performance a product advantage.</h2><p className="mx-auto mt-5 max-w-xl text-lg text-slate-800">Let’s talk about scaling your platform, modernising your test practice, or finding the bottleneck everyone else missed.</p><Link href="/contact/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-medium text-white">Start a conversation <ArrowUpRight className="h-4 w-4" /></Link></section>
  </>;
}
