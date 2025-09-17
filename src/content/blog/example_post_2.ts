import { BlogPost } from '../blogPostIndex';
import content from './markdown/typescript-best-practices.md?raw';

export const blogPost: BlogPost = {
  slug: 'typescript-best-practices',
  title: 'TypeScript Best Practices',
  subtitle: 'Write better, more maintainable code with TypeScript',
  publishDate: '2024-01-20',
  coverImage: '/images/blog/typescript-guide.jpg',
  excerpt: 'Learn essential TypeScript patterns and best practices for better code quality.',
  content,
  categories: ['Development', 'Best Practices'],
  searchCategories: ['typescript', 'javascript', 'development', 'best-practices'],
  featured: true
};

