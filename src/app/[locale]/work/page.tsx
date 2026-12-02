import {notFound} from 'next/navigation';
import {Reveal} from '@/components/Effects';
import {WorkSection,ContactBand} from '@/components/Sections';
import {copy,isLocale,serviceSlugs,type ServiceSlug} from '@/content/site';
export default async function Work({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<{service?:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const t=copy[locale],query=await searchParams,initialFilter=serviceSlugs.includes(query.service as ServiceSlug)?query.service as ServiceSlug:'all';return <><Reveal className="page-hero"><span className="eyebrow">ITE MEDIA / {t.nav.work}</span><h1>{t.nav.work}<span className="accent-dot">.</span></h1><p>{t.workIntro}</p></Reveal><WorkSection locale={locale} compact initialFilter={initialFilter}/><ContactBand locale={locale}/></>}
