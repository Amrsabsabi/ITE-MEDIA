import {Facebook,Instagram,Phone,Mail} from 'lucide-react';
import {contactConfig} from '@/content/contact';
import type {Locale} from '@/content/site';

export function ContactLinks({locale,variant='full'}:{locale:Locale;variant?:'full'|'icons'}){
  const icons= <div className="contact-icons" role="group" aria-label={locale==='ar'?'تواصل معنا':'Contact us'}>
    <a className="contact-icon" href={`tel:${contactConfig.phone}`} aria-label={`${locale==='ar'?'اتصل بنا':'Call us'} ${contactConfig.phone}`}><Phone size={19} aria-hidden="true"/><span className="contact-tooltip" aria-hidden="true" dir="ltr">{contactConfig.phone}</span></a>
    <a className="contact-icon" href={`mailto:${contactConfig.email}`} aria-label={`${locale==='ar'?'البريد الإلكتروني':'Email'} ${contactConfig.email}`}><Mail size={19} aria-hidden="true"/><span className="contact-tooltip" aria-hidden="true" dir="ltr">{contactConfig.email}</span></a>
    {contactConfig.social.map(social=>{const Icon=social.id==='facebook'?Facebook:Instagram;return <a className="contact-icon" key={social.id} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} — ${locale==='ar'?'يفتح في تبويب جديد':'opens in a new tab'}`}><Icon size={19} aria-hidden="true"/><span className="contact-tooltip" aria-hidden="true">{social.label}</span></a>})}
  </div>;
  return <>{icons}{variant==='full'&&<div className="contact-details"><a href={`tel:${contactConfig.phone}`}><bdi dir="ltr">{contactConfig.phone}</bdi></a><a href={`mailto:${contactConfig.email}`}><bdi dir="ltr">{contactConfig.email}</bdi></a></div>}</>;
}
