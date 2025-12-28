
export interface JobPosting {
  companyName: string;
  companyType?: 'product-based' | 'service-based';
  isMNC?: boolean;
  address: string;
  role: string;
  jobType: string;
  postTime: string;
  postedDate?: string;
  contactNumber?: string;
  email?: string;
  applyLink: string;
  postLink: string;
  shortDescription: string;
  source: string;
  mapsUri?: string;
  technologies?: string[];  // Tech stack/skills required
}

export enum JobType {
  REMOTE = 'Remote',
  PART_TIME = 'Part-time',
  FULL_TIME = 'Full-time',
  PROJECT_BASED = 'Project-based'
}

export enum PostTimeFilter {
  LATEST = 'Latest',
  LAST_WEEK = 'Last week',
  LAST_MONTH = 'Last month',
  THREE_MONTHS = '3 months ago',
  SIX_MONTHS = '6 months ago',
  ONE_YEAR = 'Last one year'
}

export enum CompanyPreference {
  PRODUCT = 'Product-based company',
  SERVICE = 'Service-based company',
  ALL = 'All companies',
  MNC = 'Only MNC companies',
  TOP = 'Top hiring companies only'
}

export interface SearchFilters {
  position: string;
  location: string;
  jobTypes: JobType[];
  postTime: PostTimeFilter;
  companyPreference: CompanyPreference;
  technologies: string[];  // Selected tech stack/skills
}

export interface GroundingSource {
  title: string;
  uri: string;
}
