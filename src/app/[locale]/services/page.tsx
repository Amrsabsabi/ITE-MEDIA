import {notFound} from 'next/navigation';
import {ServicesSection,ContactBand} from '@/components/Sections';
import {copy,isLocale} from '@/content/site';
export default async function Services({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const t=copy[locale];return <><div className="page-hero"><span className="eyebrow">ITE MEDIA / {t.nav.services}</span><h1>{t.nav.services}<span className="accent-dot">.</span></h1><p>{t.serviceIntro}</p></div><ServicesSection locale={locale} compact/><ContactBand locale={locale}/></>}
