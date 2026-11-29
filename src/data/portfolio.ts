import {localProjects} from '@/content/portfolio-data';
import type {PortfolioRepository} from '@/content/portfolio-model';
import {filterProjects} from '@/lib/portfolio-filter';

export const localPortfolioRepository:PortfolioRepository={
  async listPublished(){return filterProjects(localProjects,'all')},
  async getBySlug(slug){return localProjects.find(project=>project.slug===slug&&project.publicationStatus==='published')},
  async listForService(serviceId){return filterProjects(localProjects,serviceId)}
};
