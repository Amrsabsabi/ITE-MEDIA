import {notFound} from 'next/navigation';
import localFont from 'next/font/local';
const noor=localFont({src:'../../../font/AGCRegular.ttf',weight:'400',style:'normal',display:'swap',variable:'--font-noor'});
import {SiteChrome} from '@/components/SiteChrome';
import {isLocale,locales} from '@/content/site';
import {localServiceRepository} from '@/data/services';
export function generateStaticParams(){return locales.map(locale=>({locale}))}
export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const services=await localServiceRepository.list(locale);return <div lang={locale} dir={locale==='ar'?'rtl':'ltr'} className={`locale-${locale} ${locale==='ar'?noor.variable:''}`}><SiteChrome locale={locale} services={services}>{children}</SiteChrome></div>}
