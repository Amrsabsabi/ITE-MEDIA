import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Hero,ServicesSection,WorkSection,AboutSection,ContactBand} from '@/components/Sections';
import {isLocale} from '@/content/site';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;return {title:locale==='ar'?'ITE Media — نصنع تجارب رقمية':'ITE Media — Crafting Digital Experiences',alternates:{languages:{en:'/en',ar:'/ar'}}}}
export default async function Home({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <><Hero locale={locale}/><ServicesSection locale={locale}/><WorkSection locale={locale}/><AboutSection locale={locale}/><ContactBand locale={locale}/></>}
