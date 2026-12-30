import { projects } from '@/content/projects';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { HeatoMeterSpotlight } from '@/components/projects/HeatoMeterSpotlight';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata('Projects', 'Selected enterprise performance engineering work and HeatoMeter, an independently developed Android phone-health app.', '/projects/');

export default function ProjectsPage(){const otherProjects=projects.filter(project=>project.slug!=='heatometer');return <section className="py-20"><p className="eyebrow">Selected work</p><h1 className="section-title mt-5">Built for speed. Made to matter.</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">Independent product ownership alongside enterprise performance engineering across healthcare, finance, retail, aviation, and cloud platforms.</p><HeatoMeterSpotlight/><div className="mt-20"><p className="eyebrow">Enterprise programmes</p><h2 className="section-title mt-4">Selected performance engineering work.</h2><p className="mt-4 max-w-3xl leading-7 text-slate-400">Client programme details are framed to protect confidentiality.</p><div className="mt-9 grid gap-6 lg:grid-cols-3">{otherProjects.map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}</div></div></section>}
