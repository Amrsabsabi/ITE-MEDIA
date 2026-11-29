import {notFound} from 'next/navigation';
import {AboutSection,ContactBand,ServicesSection} from '@/components/Sections';
import {copy,isLocale} from '@/content/site';
export default async function About({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const t=copy[locale];return <><div className="page-hero"><span className="eyebrow">ITE MEDIA / {t.nav.about}</span><h1>{t.nav.about}<span className="accent-dot">.</span></h1><p>{t.aboutIntro}</p></div><AboutSection locale={locale}/><ServicesSection locale={locale}/><ContactBand locale={locale}/></>}
