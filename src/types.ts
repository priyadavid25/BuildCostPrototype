export interface Location {
  city: string;
  state: string;
}

export interface Project {
  id: string;
  name: string;
  location: Location;
  type: string;
  status: string;
  scope: string;
  size: string;
  startDate: string;
  hasDCW: boolean;
}

export type ProjectStatus = 'Pre-Bid' | 'Approved' | 'In Progress' | 'Completed';
export type ProjectType = 'Infrastructure' | 'Commercial' | 'Residential' | 'Industrial';

export interface ProjectFilters {
  search: string;
  status: ProjectStatus | '';
  location: string;
  type: ProjectType | '';
}

export interface SortConfig {
  field: keyof Project | null;
  direction: 'asc' | 'desc';
} 