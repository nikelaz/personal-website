type Video = {
  id: string;
  title: string;
  summary: string;
  date?: string;
  duration?: string;
  tags?: string[];
};

type Reference = {
  author?: string;
  year?: string;
  title?: string;
  source?: string;
  url?: string;
}

type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  html: string;
  tags: string[];
  author: string;
  references?: Reference[];
  ogImage?: string;
  relatedVideoId?: string;
};

type ProjectCategory =
  | "Native"
  | "Linux"
  | "Systems"
  | "Rust"
  | "C++"
  | "Graphics"
  | "Game Development"
  | "Libraries"
  | "Developer Tools"
  | "Distributed Systems"
  | "AI Infrastructure"
  | "PHP";

type ProjectScreenshot = {
  src: string;
  alt: string;
};

type ProjectSection = {
  heading: string;
  body: string[];
};

type Project = {
  slug: string;
  name: string;
  shortDescription: string;
  categories: ProjectCategory[];
  technologies: string[];
  repositoryUrl?: string;
  homepageUrl?: string;
  downloadUrl?: string;
  heroImage: ProjectScreenshot;
  screenshots: ProjectScreenshot[];
  featured: boolean;
  sections?: ProjectSection[];
  relatedArticles?: string[];
  relatedVideos?: string[];
  ogImage?: string;
};

type SeriesTrack =
  | "episode"
  | "design-session"
  | "development-session";

type SeriesDownload = {
  kind: "assets" | "code";
  label: string;
  href: string;
  size?: string;
};

type SeriesEntry = {
  track: SeriesTrack;
  number: number;
  title: string;
  videoId: string;
  notes?: string[];
  downloads?: SeriesDownload[];
};

type Series = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string[];
  entries: SeriesEntry[];
};

type Talk = {
  slug: string;
  id: string;
  title: string;
  summary: string;
  description?: string[];
  keywords?: string[];
  ogImage?: string;
  event?: string;
  date?: string;
  tags?: string[];
};
