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
  image?: {
    url?: string;
    formats?: {
      large?: ImageFormat;
      medium?: ImageFormat;
      small?: ImageFormat;
      thumbnail?: ImageFormat;
    };
  };
  url: string;
  date: string;
  category: string;
  featured: boolean;
};
