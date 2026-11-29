import {copy} from '@/content/site';
import type {ServiceRepository} from '@/content/service-model';

export const localServiceRepository:ServiceRepository={
  async list(locale){return copy[locale].services.map(service=>({id:service.slug,title:service.title,description:service.desc}))},
  async getById(locale,id){const service=copy[locale].services.find(item=>item.slug===id);return service?{id:service.slug,title:service.title,description:service.desc}:undefined}
};
