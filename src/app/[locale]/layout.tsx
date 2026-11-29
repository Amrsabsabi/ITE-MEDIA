import {notFound} from 'next/navigation';
import {SiteChrome} from '@/components/SiteChrome';
import {isLocale,locales} from '@/content/site';
import {localServiceRepository} from '@/data/services';
export function generateStaticParams(){return locales.map(locale=>({locale}))}
export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const services=await localServiceRepository.list(locale);return <div lang={locale} dir={locale==='ar'?'rtl':'ltr'} className={`locale-${locale}`}><SiteChrome locale={locale} services={services}>{children}</SiteChrome></div>}
