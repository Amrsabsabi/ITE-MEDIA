'use client';
import {useEffect,useRef,useState,type MouseEvent} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {ArrowUpRight,ChevronDown,Menu,X,Sun,Moon} from 'lucide-react';
import {ContactLinks} from './ContactLinks';
import {Reveal} from './Effects';
import {copy,type Locale} from '@/content/site';
import type {ServiceContent} from '@/content/service-model';

export function SiteChrome({locale,services,children}:{locale:Locale;services:ServiceContent[];children:React.ReactNode}){
  const t=copy[locale];
  const [theme,setTheme]=useState<'dark'|'light'>('dark');
  const [menuOpen,setMenuOpen]=useState(false);
  const [servicesOpen,setServicesOpen]=useState(false);
  const groupRef=useRef<HTMLDivElement>(null);
  const triggerRef=useRef<HTMLButtonElement>(null);
  const path=usePathname().replace(/^\/(en|ar)/,'');
  const links=[['',t.nav.home],['/work',t.nav.work],['/about',t.nav.about],['/contact',t.nav.contact]] as const;

  useEffect(()=>{setTheme(document.documentElement.dataset.theme==='light'?'light':'dark')},[]);
  useEffect(()=>{setMenuOpen(false);setServicesOpen(false)},[path,locale]);
  useEffect(()=>{
    function onKey(event:KeyboardEvent){if(event.key==='Escape'){setServicesOpen(false);setMenuOpen(false);if(groupRef.current?.contains(document.activeElement))triggerRef.current?.focus()}}
    function onOutside(event:PointerEvent){if(!groupRef.current?.contains(event.target as Node))setServicesOpen(false)}
    document.addEventListener('keydown',onKey);document.addEventListener('pointerdown',onOutside);
    return()=>{document.removeEventListener('keydown',onKey);document.removeEventListener('pointerdown',onOutside)};
  },[]);

  function toggleTheme(){const next=theme==='dark'?'light':'dark';setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem('ite-theme',next)}
  function closeNavigation(){setServicesOpen(false);setMenuOpen(false)}
  function switchLanguage(event:MouseEvent<HTMLAnchorElement>){if(window.location.search){event.preventDefault();window.location.assign(`/${locale==='en'?'ar':'en'}${path}${window.location.search}`)}}

  return <>
    <header className="site-header">
      <Link href={`/${locale}`} className="brand" aria-label="ITE Media home"><span className="logo-frame"><Image src="/logo-ite.png" alt="ITE Media" width={42} height={62} priority/></span><span>ITE<span className="brand-light">MEDIA</span><small>CREATIVE STUDIO</small></span></Link>
      <nav className={menuOpen?'nav-links open':'nav-links'} data-lenis-prevent={menuOpen?'':undefined} aria-label={locale==='en'?'Primary navigation':'التنقل الرئيسي'}>
        <Link onClick={closeNavigation} className={path===''?'active':''} href={`/${locale}`}>{t.nav.home}</Link>
        <div ref={groupRef} className={`nav-service-group ${servicesOpen?'is-open':''}`} onMouseEnter={()=>{if(window.matchMedia('(hover:hover)').matches)setServicesOpen(true)}} onMouseLeave={()=>{if(window.matchMedia('(hover:hover)').matches)setServicesOpen(false)}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setServicesOpen(false)}}>
          <button ref={triggerRef} type="button" className={path.startsWith('/services')?'active':''} aria-expanded={servicesOpen} aria-controls="services-dropdown" aria-haspopup="true" onClick={()=>setServicesOpen(open=>!open)}>{t.nav.services}<ChevronDown size={14} aria-hidden="true"/></button>
          <div id="services-dropdown" className="nav-submenu" data-lenis-prevent hidden={!servicesOpen}>
            <div className="nav-submenu-heading"><span className="eyebrow">ITE MEDIA / {t.nav.services}</span><span>07</span></div>
            <div className="nav-submenu-list">{services.map((service,index)=><Link onClick={closeNavigation} key={service.id} href={`/${locale}/services/${service.id}`}><span>{String(index+1).padStart(2,'0')}</span><strong>{service.title}</strong><ArrowUpRight size={15} aria-hidden="true"/></Link>)}</div>
            <Link onClick={closeNavigation} className="nav-submenu-all" href={`/${locale}/services`}>{t.allServices}<ArrowUpRight size={17} aria-hidden="true"/></Link>
          </div>
        </div>
        {links.slice(1).map(([href,label])=><Link onClick={closeNavigation} className={path===href?'active':''} key={href} href={`/${locale}${href}`}>{label}</Link>)}
        <Link className="mobile-cta" onClick={closeNavigation} href={`/${locale}/contact`}>{t.cta}<ArrowUpRight size={17}/></Link>
      </nav>
      <div className="nav-actions"><Link className="lang-switch" href={`/${locale==='en'?'ar':'en'}${path}`} hrefLang={locale==='en'?'ar':'en'} onClick={switchLanguage}>{t.lang}</Link><button className="icon-button" onClick={toggleTheme} aria-label={t.theme}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button><Link className="header-cta" href={`/${locale}/contact`}>{t.cta}<ArrowUpRight size={17}/></Link><button className="icon-button menu-button" onClick={()=>{setMenuOpen(open=>!open);setServicesOpen(false)}} aria-label={menuOpen?t.close:t.menu} aria-expanded={menuOpen}>{menuOpen?<X/>:<Menu/>}</button></div>
    </header>
    <main>{children}</main>
    <footer className="footer"><Reveal kind="soft"><ContactLinks locale={locale} variant="icons"/></Reveal><Reveal className="footer-top" kind="soft"><div><span className="eyebrow">ITE MEDIA / 2.0</span><h2>{t.footerLine}</h2></div><Link className="circle-link" href={`/${locale}/contact`} aria-label={t.nav.contact}><ArrowUpRight size={30}/></Link></Reveal><Reveal className="footer-service-links" kind="soft"><span className="eyebrow">{t.nav.services}</span><div>{services.map(service=><Link key={service.id} href={`/${locale}/services/${service.id}`}>{service.title}</Link>)}</div></Reveal><Reveal className="footer-bottom" kind="soft"><span>© {new Date().getFullYear()} ITE Media</span><div><Link href={`/${locale}`}>{t.nav.home}</Link><Link href={`/${locale}/services`}>{t.nav.services}</Link>{links.slice(1).map(([href,label])=><Link key={href} href={`/${locale}${href}`}>{label}</Link>)}</div><span>{locale==='en'?'Built for what’s next.':'صُمم للمستقبل.'}</span></Reveal></footer>
  </>;
}


