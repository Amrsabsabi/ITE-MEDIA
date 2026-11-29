import type {Locale,ServiceSlug} from './site';

export type LocalizedText = Record<Locale,string>;
export type VisualVariant = 'poster'|'social'|'cinema'|'identity'|'photography'|'editorial'|'interface';
export type PortfolioMedia = {
  id:string;
  type:'image'|'video'|'illustration';
  variant?:VisualVariant;
  src?:string;
  poster?:string;
  alt:LocalizedText;
  aspectRatio?:number;
};
export type PortfolioProject = {
  id:string;
  slug:string;
  title:LocalizedText;
  shortDescription:LocalizedText;
  fullDescription:LocalizedText;
  category:LocalizedText;
  serviceIds:ServiceSlug[];
  cover:PortfolioMedia;
  gallery:PortfolioMedia[];
  client?:string;
  year?:number;
  externalUrl?:string;
  featured:boolean;
  publicationStatus:'draft'|'published';
  contentStatus:'demonstration'|'verified';
  displayOrder:number;
  seo:{title:LocalizedText;description:LocalizedText};
};

export interface PortfolioRepository {
  listPublished():Promise<PortfolioProject[]>;
  getBySlug(slug:string):Promise<PortfolioProject|undefined>;
  listForService(serviceId:ServiceSlug):Promise<PortfolioProject[]>;
}
