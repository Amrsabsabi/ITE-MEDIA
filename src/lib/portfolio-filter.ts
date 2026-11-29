import type {PortfolioProject} from '@/content/portfolio-model';
import type {ServiceSlug} from '@/content/site';

export function filterProjects(projects:PortfolioProject[],serviceId:ServiceSlug|'all'):PortfolioProject[]{
  return projects.filter(project=>project.publicationStatus==='published'&&(serviceId==='all'||project.serviceIds.includes(serviceId))).sort((a,b)=>a.displayOrder-b.displayOrder);
}
