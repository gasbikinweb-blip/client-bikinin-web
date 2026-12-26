import type { Area } from '@/data/areas';
import { projects } from '@/data/projects';
import type { Project } from '@/data/types';

export const projectsInArea = (a: Area): Project[] =>
  projects.filter((p) => p.location && a.match.some((m) => p.location!.includes(m)));
