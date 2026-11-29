import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {copy,isLocale} from '@/content/site';
import {localProjects} from '@/content/portfolio-data';
import {localPortfolioRepository} from '@/data/portfolio';
import {ProjectVisual} from '@/components/ProjectVisual';
import {localServiceRepository} from '@/data/services';

export function generateStaticParams(){return ['en','ar'].flatMap(locale=>localProjects.filter(project=>project.publicationStatus==='published').map(project=>({locale,slug:project.slug})))}

export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
  const {locale,slug}=await params;if(!isLocale(locale))return {};
  const project=await localPortfolioRepository.getBySlug(slug);if(!project)return {};
  return {title:project.seo.title[locale],description:project.seo.description[locale],alternates:{languages:{en:`/en/work/${slug}`,ar:`/ar/work/${slug}`}}};
}

export default async function Project({params}:{params:Promise<{locale:string;slug:string}>}){
  const {locale,slug}=await params;if(!isLocale(locale))notFound();
  const project=await localPortfolioRepository.getBySlug(slug);if(!project)notFound();
  const t=copy[locale],demo=project.contentStatus==='demonstration',services=await localServiceRepository.list(locale);
  return <article className="detail-page case-page">
    <Link className="eyebrow back-link" href={`/${locale}/work`}>← {t.nav.work}</Link>
    <span className="detail-index">ITE MEDIA / {project.category[locale]}</span>
    <h1>{project.title[locale]}<span className="accent-dot">.</span></h1>
    {demo&&<p className="proposed-note">{t.demoLabel}</p>}
    <div className="case-cover"><ProjectVisual media={project.cover} locale={locale} demo={demo} priority/></div>
    <div className="detail-body case-description"><p className="detail-lead">{project.shortDescription[locale]}</p><div><p>{project.fullDescription[locale]}</p>{(project.client||project.year)&&<dl className="case-facts">{project.client&&<><dt>{locale==='en'?'Client':'العميل'}</dt><dd>{project.client}</dd></>}{project.year&&<><dt>{locale==='en'?'Year':'السنة'}</dt><dd>{project.year}</dd></>}</dl>}{project.externalUrl&&<a className="text-link" href={project.externalUrl} target="_blank" rel="noopener noreferrer">{locale==='en'?'Visit website':'زيارة الموقع'}<ArrowUpRight size={18}/></a>}</div></div>
    {project.gallery.length>0&&<section className="case-media" aria-label={t.selectedWork}>{project.gallery.map(media=><ProjectVisual key={media.id} media={media} locale={locale} demo={demo}/>)}</section>}
    <div className="case-services"><p className="eyebrow">{t.nav.services}</p><div>{project.serviceIds.map(id=>{const service=services.find(item=>item.id===id);return service&&<Link key={id} href={`/${locale}/services/${id}`}>{service.title}<ArrowUpRight size={15}/></Link>})}</div></div>
    <Link className="section-bottom-link" href={`/${locale}/work`}>{t.allWork}<ArrowUpRight size={18}/></Link>
  </article>;
}
