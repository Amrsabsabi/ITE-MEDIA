import {notFound} from 'next/navigation';
import {Reveal} from '@/components/Effects';
import {ServicesSection,ContactBand} from '@/components/Sections';
import {copy,isLocale} from '@/content/site';
export default async function Services({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const t=copy[locale];return <><Reveal className="page-hero"><span className="eyebrow">ITE MEDIA / {t.nav.services}</span><h1>{t.nav.services}<span className="accent-dot">.</span></h1><p>{t.serviceIntro}</p></Reveal><ServicesSection locale={locale} compact/><ContactBand locale={locale}/></>}
