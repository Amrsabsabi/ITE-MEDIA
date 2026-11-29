import Image from 'next/image';
import type {PortfolioMedia} from '@/content/portfolio-model';
import {copy,type Locale} from '@/content/site';

const marks={poster:'FORM',social:'CONNECT',cinema:'MOTION',identity:'IDENTITY',photography:'LIGHT',editorial:'STORY',interface:'DIGITAL'} as const;

export function ProjectVisual({media,locale,demo=true,priority=false}:{media:PortfolioMedia;locale:Locale;demo?:boolean;priority?:boolean}){
  if(media.type==='image'&&media.src)return <div className="project-visual visual-image"><Image src={media.src} alt={media.alt[locale]} fill sizes="(max-width: 760px) 100vw, 70vw" priority={priority}/>{demo&&<span className="visual-demo">{copy[locale].demoLabel}</span>}</div>;
  if(media.type==='video'&&media.src)return <div className="project-visual visual-video"><video controls preload="metadata" poster={media.poster} aria-label={media.alt[locale]}><source src={media.src}/></video>{demo&&<span className="visual-demo">{copy[locale].demoLabel}</span>}</div>;
  const variant=media.variant??'poster';
  const scene=media.id.endsWith('2')?'two':media.id.endsWith('1')?'one':'cover';
  return <div className={`project-visual visual-${variant} visual-scene-${scene}`} role="img" aria-label={media.alt[locale]}><div className="visual-grain" aria-hidden="true"/><div className="visual-rule" aria-hidden="true"/><div className="visual-shape shape-a" aria-hidden="true"/><div className="visual-shape shape-b" aria-hidden="true"/><div className="visual-shape shape-c" aria-hidden="true"/><span className="visual-kicker" aria-hidden="true">ITE / VISUAL STUDY</span><strong className="visual-word" aria-hidden="true">{marks[variant]}</strong><span className="visual-index" aria-hidden="true">{media.id.endsWith('2')?'02':media.id.endsWith('1')?'01':'00'} / ITE</span>{demo&&<span className="visual-demo">{copy[locale].demoLabel}</span>}</div>;
}
