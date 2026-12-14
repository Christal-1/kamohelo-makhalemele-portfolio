import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { projects } from '@/lib/content';
export const dynamicParams = false;
export function generateStaticParams(){ return projects.map(p=>({slug:p.slug})); }
export function generateMetadata({params}:{params:Promise<{slug:string}>}): Promise<Metadata> {
  return params.then(({slug})=>{
    const p=projects.find(x=>x.slug===slug);
    if(!p) return {};
    return {
      title: `${p.title} | Kamohelo Makhalemele`,
      description: p.summary,
      alternates: { canonical: `/work/${slug}` },
      openGraph: {
        title: `${p.title} | Kamohelo Makhalemele`,
        description: p.summary,
        type: 'article',
        images: [
          {
            url: '/og-image.png',
            width: 1200,
            height: 630,
            alt: `${p.title} - Kamohelo Makhalemele portfolio concept`,
          },
        ],
      },
    };
  });
}
export default async function WorkPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p) notFound();
  const projectIndex = projects.findIndex(x=>x.slug===slug);
  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  return <main id="main" className="detail-page">
    <div className="detail-top"><Link href="/#work" className="inline-link"><ArrowLeft size={16}/> Back to selected thinking</Link><span>{p.number} / {p.kind}</span></div>
    <p className="section-kicker">{p.type} <span>PORTFOLIO EXPLORATION</span></p>
    <h1>{p.title}<em>.</em></h1><p className="detail-lede">{p.summary}</p>
    <div className="status-banner"><span>PROJECT STATUS</span><strong>{p.status}</strong><p>This is a self-directed concept exercise. It is presented to demonstrate strategic thinking, not as a verified client engagement or live campaign.</p></div>
    <section className="detail-content detail-objective"><h2>The objective</h2><p>{p.objective}</p></section>
    <section className="detail-context"><span>CONTEXT / 01</span><p>{p.caseStudy.context}</p></section>
    <section className="detail-content"><h2>The challenge</h2><p>{p.challenge}</p></section>
    <section className="detail-content"><h2>The thinking</h2><p className="detail-insight"><span>Core insight</span>{p.caseStudy.insight}</p><div className="detail-list">{p.approach.map((s,i)=><div key={s}><span>0{i+1}</span><h3>{s}</h3></div>)}</div></section>
    <section className="detail-content detail-decisions"><h2>Strategic decisions</h2><div>{p.caseStudy.decisions.map((decision,i)=><article key={decision}><span>0{i+1}</span><p>{decision}</p></article>)}</div></section>
    <section className="detail-content detail-measures"><h2>What success could mean</h2><div>{p.caseStudy.measures.map((measure,i)=><article key={measure}><span>{String(i+1).padStart(2,'0')}</span><strong>{measure}</strong></article>)}</div></section>
    <section className="detail-learning"><span>LEARNING / 05</span><blockquote>{p.caseStudy.learning}</blockquote></section>
    <section className="detail-content"><h2>What this concept explores</h2><div className="detail-note"><strong>Proposed direction</strong><p>{p.output}</p></div><div className="detail-skills">{p.skills.map(s=><span key={s}>{s}</span>)}</div></section>
    <nav className="project-pagination" aria-label="Project navigation">
      <Link href={`/work/${previousProject.slug}`}><span>Previous concept</span>{previousProject.title}</Link>
      <Link href={`/work/${nextProject.slug}`}><span>Next concept</span>{nextProject.title}</Link>
    </nav>
    <Link href="/#contact" className="inline-link">Connect about an opportunity <ArrowUpRight size={16}/></Link>
  </main>;
}
