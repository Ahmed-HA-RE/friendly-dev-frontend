export type StrapiResponse<T> = {
  data: T[];
};

type ImageFormat = {
  url?: string;
  mime?: string;
  size?: number;
  width?: number;
  height?: number;
};

export type StrapiProjects = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  url: string;
  date: string;
  category: string;
  featured: boolean;
  image?: {
    url?: string;
    formats?: {
      large?: ImageFormat;
      medium?: ImageFormat;
      small?: ImageFormat;
      thumbnail?: ImageFormat;
    };
  };
};

export type StrapiBlogs = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  body: string;
  image?: {
    url?: string;
    formats?: {
      large?: ImageFormat;
      medium?: ImageFormat;
      small?: ImageFormat;
      thumbnail?: ImageFormat;
    };
  };
};
