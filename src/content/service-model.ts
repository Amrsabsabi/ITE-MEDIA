import type {Locale,ServiceSlug} from './site';

export type ServiceContent={id:ServiceSlug;title:string;description:string};
export interface ServiceRepository {
  list(locale:Locale):Promise<ServiceContent[]>;
  getById(locale:Locale,id:ServiceSlug):Promise<ServiceContent|undefined>;
}
