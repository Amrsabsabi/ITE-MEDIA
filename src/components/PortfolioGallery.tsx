'use client';
import {forwardRef,useCallback,useEffect,useMemo,useRef,useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {AnimatePresence,motion,useInView,useReducedMotion} from 'motion/react';
import {copy,serviceSlugs,type Locale,type ServiceSlug} from '@/content/site';
import type {PortfolioProject} from '@/content/portfolio-model';
import type {ServiceContent} from '@/content/service-model';
import {filterProjects} from '@/lib/portfolio-filter';
import {ProjectVisual} from './ProjectVisual';

type Filter=ServiceSlug|'all';
const isFilter=(value:string|null):value is Filter=>value==='all'||serviceSlugs.some(slug=>slug===value);

const PortfolioCard=forwardRef<HTMLElement,{project:PortfolioProject;index:number;locale:Locale;reduced:boolean|null}>(function PortfolioCard({project,index,locale,reduced},forwardedRef){
  const observed=useRef<HTMLElement>(null);
  const seen=useInView(observed,{once:true,amount:.08});
  const [ready,setReady]=useState(false);
  const [focused,setFocused]=useState(false);
  useEffect(()=>setReady(true),[]);
  const setRef=useCallback((node:HTMLElement|null)=>{
    observed.current=node;
    if(typeof forwardedRef==='function')forwardedRef(node);
    else if(forwardedRef)forwardedRef.current=node;
  },[forwardedRef]);
  return <motion.article ref={setRef} onFocusCapture={()=>setFocused(true)} layout className={`portfolio-item portfolio-item-${index%3}`} initial={false} animate={!ready||reduced||seen||focused?{opacity:1,y:0,scale:1}:{opacity:0,y:24,scale:.985}} exit={reduced?undefined:{opacity:0,y:-12}} transition={{duration:reduced||focused?0:.62,delay:reduced||focused?0:Math.min(index%3*.07,.14),ease:[.22,1,.36,1]}}><Link href={`/${locale}/work/${project.slug}`} className="portfolio-link"><ProjectVisual media={project.cover} locale={locale} demo={project.contentStatus==='demonstration'}/><div className="portfolio-meta"><div><span className="eyebrow">{project.category[locale]}</span><h3>{project.title[locale]}</h3><p>{project.shortDescription[locale]}</p></div><span className="portfolio-arrow"><ArrowUpRight size={20}/></span></div></Link></motion.article>;
});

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
    <div className="portfolio-grid" aria-live="polite"><AnimatePresence mode="popLayout">{visible.map((project,index)=><PortfolioCard key={project.id} project={project} index={index} locale={locale} reduced={reduced}/>)}</AnimatePresence></div>
    {visible.length===0&&<div className="portfolio-empty"><p>{t.emptyProjects}</p><Link href={`/${locale}/work`}>{t.allProjects}<ArrowUpRight size={17}/></Link></div>}
    {mode==='service'&&serviceId&&<Link className="section-bottom-link" href={`/${locale}/work?service=${serviceId}`}>{t.allWork} — {services.find(service=>service.id===serviceId)?.title}<ArrowUpRight size={18}/></Link>}
    {mode==='featured'&&<Link className="section-bottom-link" href={`/${locale}/work`}>{t.allWork}<ArrowUpRight size={18}/></Link>}
  </section>;
}
