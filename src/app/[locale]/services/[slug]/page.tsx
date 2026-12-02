import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {copy,isLocale,serviceSlugs,type ServiceSlug} from '@/content/site';
import {localPortfolioRepository} from '@/data/portfolio';
import {PortfolioGallery} from '@/components/PortfolioGallery';
import {localServiceRepository} from '@/data/services';
import {Reveal} from '@/components/Effects';

export function generateStaticParams(){return ['en','ar'].flatMap(locale=>serviceSlugs.map(slug=>({locale,slug})))}

export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
  const {locale,slug}=await params;if(!isLocale(locale))return {};
  if(!serviceSlugs.includes(slug as ServiceSlug))return {};
  const service=await localServiceRepository.getById(locale,slug as ServiceSlug);if(!service)return {};
  return {title:service.title,description:service.description,alternates:{languages:{en:`/en/services/${slug}`,ar:`/ar/services/${slug}`}}};
}

export default async function Service({params}:{params:Promise<{locale:string;slug:string}>}){
  const {locale,slug}=await params;if(!isLocale(locale)||!serviceSlugs.includes(slug as ServiceSlug))notFound();
  const t=copy[locale],[service,services,projects]=await Promise.all([localServiceRepository.getById(locale,slug as ServiceSlug),localServiceRepository.list(locale),localPortfolioRepository.listForService(slug as ServiceSlug)]);if(!service)notFound();
  return <article className="detail-page service-detail">
    <Link className="eyebrow back-link" href={`/${locale}/services`}>← {t.nav.services}</Link>
    <span className="detail-index">ITE MEDIA / SERVICE {String(serviceSlugs.indexOf(slug as ServiceSlug)+1).padStart(2,'0')}</span>
    <Reveal kind="mask"><h1>{service.title}<span className="accent-dot">.</span></h1></Reveal>
    <div className="detail-divider"/>
    <Reveal className="detail-body" kind="soft"><p className="detail-lead">{service.description}</p><div><p>{t.serviceIntro}</p><Link className="button button-primary" href={`/${locale}/contact`}>{t.cta}<ArrowUpRight size={18}/></Link></div></Reveal>
    {slug==='web-development'&&<section className="web-capabilities"><Reveal kind="mask"><div><p className="eyebrow">{t.proposed}</p><h2>{t.capabilitiesTitle}</h2></div></Reveal><Reveal kind="soft" delay={.1}><ul>{t.webCapabilities.map((capability,i)=><li key={capability}><span>{String(i+1).padStart(2,'0')}</span>{capability}</li>)}</ul></Reveal></section>}
    <PortfolioGallery locale={locale} projects={projects} services={services} mode="service" serviceId={slug as ServiceSlug}/>
    <Reveal className="next-services" kind="soft"><p className="eyebrow">{t.allServices}</p>{services.filter(item=>item.id!==slug).map(item=><Link href={`/${locale}/services/${item.id}`} key={item.id}>{item.title}<ArrowUpRight size={18}/></Link>)}</Reveal>
  </article>;
}
