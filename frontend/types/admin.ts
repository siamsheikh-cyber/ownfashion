import { Author, AffiliateProduct, ContentBlock } from './index';

export interface FeaturedProduct {
  imageUrl: string;
  amazonUrl: string;
}

export interface AdminBlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  mainImage: string;
  amazonAffiliateUrl: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  subtitle?: string;
  readTime?: string;
  author?: Author;
  tags?: string[];
  affiliateProducts?: AffiliateProduct[];
  contentBlocks?: ContentBlock[];
  /** Small end-of-article credit/note, e.g. "Written by Sophia Blanche" */
  footerNote?: string;
  /** Featured product images with Amazon affiliate links shown below article body */
  featuredProducts?: FeaturedProduct[];
}

export type AdminBlogPostDraft = Omit<AdminBlogPost, 'id' | 'createdAt' | 'updatedAt'>;

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}
