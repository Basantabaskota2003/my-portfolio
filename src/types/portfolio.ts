export interface Photo {
  src: string;
  alt: string;
  category?: string;
  caption?: string;
}
export interface Entry {
  title: string;
  organization: string;
  date: string;
  description: string;
  field?: string;
  type?: string;
  image?: string;
  verification?: string;
}
export interface Project {
  name: string;
  repo: string;
  description: string;
  tags: string[];
  features: string[];
  images: string[];
  demo?: string;
  challenge?: string;
}
