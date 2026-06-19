export interface NewsItem {
  id: string;
  href: string;
  headline: string;
  excerpt: string;
  day: string;
  date: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface WorkImage {
  src: string;
  alt?: string;
}
