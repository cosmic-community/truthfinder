export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    seo_keywords?: string;
  };
}

export interface Location extends CosmicObject {
  type: 'locations';
  metadata: {
    location_name?: string;
    location_type?: string;
    state_abbr?: string;
    population?: number;
    overview?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SEOPage extends CosmicObject {
  type: 'seo-pages';
  metadata: {
    page_title?: string;
    meta_title?: string;
    meta_description?: string;
    focus_keyword?: string;
    hero_headline?: string;
    hero_subheadline?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    body_content?: string;
    faqs?: FAQ[];
    cta_text?: string;
    cta_url?: string;
    category?: Category;
    related_location?: Location;
    page_type?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}