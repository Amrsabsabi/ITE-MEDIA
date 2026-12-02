'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import {copy,serviceSlugs,type Locale,type ServiceSlug} from '@/content/site';
import type {PortfolioProject} from '@/content/portfolio-model';
import type {ServiceContent} from '@/content/service-model';
import {filterProjects} from '@/lib/portfolio-filter';
import {ProjectVisual} from './ProjectVisual';

type Filter=ServiceSlug|'all';
const isFilter=(value:string|null):value is Filter=>value==='all'||serviceSlugs.some(slug=>slug===value);

export function PortfolioGallery({locale,projects,services,mode,serviceId,initialFilter='all'}:{locale:Locale;projects:PortfolioProject[];services:ServiceContent[];mode:'overview'|'service'|'featured';serviceId?:ServiceSlug;initialFilter?:Filter}){
  const t=copy[locale];
  const [filter,setFilter]=useState<Filter>(initialFilter);
  const reduced=useReducedMotion();
  useEffect(()=>{if(mode!=='overview')return;const sync=()=>{const value=new URLSearchParams(window.location.search).get('service');setFilter(isFilter(value)?value:'all')};window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync)},[mode]);
  const visible=useMemo(()=>mode==='overview'?filterProjects(projects,filter):serviceId?filterProjects(projects,serviceId):projects.filter(project=>project.featured),[filter,mode,projects,serviceId]);
  function choose(next:Filter){setFilter(next);const url=new URL(window.location.href);if(next==='all')url.searchParams.delete('service');else url.searchParams.set('service',next);window.history.pushState({},'',url)}
  return <section className={`portfolio-gallery portfolio-${mode} ${serviceId?`portfolio-service-${serviceId}`:''}`} aria-label={mode==='service'?`${t.selectedWork} — ${services.find(service=>service.id===serviceId)?.title}`:t.nav.work}>
    {mode==='service'&&<div className="gallery-heading"><div><p className="eyebrow">{t.nav.work} / {services.find(service=>service.id===serviceId)?.title}</p><h2>{t.selectedWork}<span className="accent-dot">.</span></h2><p>{t.portfolioIntro}</p></div><span className="gallery-count">{String(visible.length).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span></div>}
    {mode==='overview'&&<div className="portfolio-filters" data-lenis-prevent-touch role="group" aria-label={t.nav.services}><button type="button" className={filter==='all'?'active':''} aria-pressed={filter==='all'} onClick={()=>choose('all')}>{t.allProjects}</button>{services.map(service=><button type="button" key={service.id} className={filter===service.id?'active':''} aria-pressed={filter===service.id} onClick={()=>choose(service.id)}>{service.title}</button>)}</div>}
    <div className="portfolio-grid" aria-live="polite"><AnimatePresence mode="popLayout">{visible.map((project,index)=><motion.article layout key={project.id} className={`portfolio-item portfolio-item-${index%3}`} initial={reduced?false:{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={reduced?undefined:{opacity:0,y:-12}} transition={{duration:.32}}><Link href={`/${locale}/work/${project.slug}`} className="portfolio-link"><ProjectVisual media={project.cover} locale={locale} demo={project.contentStatus==='demonstration'}/><div className="portfolio-meta"><div><span className="eyebrow">{project.category[locale]}</span><h3>{project.title[locale]}</h3><p>{project.shortDescription[locale]}</p></div><span className="portfolio-arrow"><ArrowUpRight size={20}/></span></div></Link></motion.article>)}</AnimatePresence></div>
    {visible.length===0&&<div className="portfolio-empty"><p>{t.emptyProjects}</p><Link href={`/${locale}/work`}>{t.allProjects}<ArrowUpRight size={17}/></Link></div>}
    {mode==='service'&&serviceId&&<Link className="section-bottom-link" href={`/${locale}/work?service=${serviceId}`}>{t.allWork} — {services.find(service=>service.id===serviceId)?.title}<ArrowUpRight size={18}/></Link>}
    {mode==='featured'&&<Link className="section-bottom-link" href={`/${locale}/work`}>{t.allWork}<ArrowUpRight size={18}/></Link>}
  </section>;
}
