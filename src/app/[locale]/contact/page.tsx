import {ContactLinks} from '@/components/ContactLinks';
import {notFound} from 'next/navigation';
import {Reveal} from '@/components/Effects';
import {copy,isLocale} from '@/content/site';
import {localServiceRepository} from '@/data/services';
export default async function Contact({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const t=copy[locale],services=await localServiceRepository.list(locale);return <div className="contact-page"><Reveal className="contact-intro" kind="soft"><span className="eyebrow">ITE MEDIA / {t.nav.contact}</span><h1>{t.contactTitle}</h1><p>{t.contactText}</p><ContactLinks locale={locale}/></Reveal><Reveal kind="focus" delay={.1}><form className="contact-form" aria-label={t.nav.contact}><p className="form-notice">{t.formDemo}</p><label>{t.name}<input type="text" placeholder={t.name} disabled/></label><label>{t.email}<input type="email" placeholder="you@example.com" disabled/></label><label>{t.serviceField}<select defaultValue="" disabled><option value="">{t.serviceField}</option>{services.map(service=><option key={service.id} value={service.id}>{service.title}</option>)}</select></label><label>{t.message}<textarea rows={4} placeholder={t.message} disabled/></label><button className="button button-primary" type="button" disabled>{t.formButton}</button></form></Reveal></div>}

