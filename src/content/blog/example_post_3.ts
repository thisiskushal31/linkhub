import { BlogPost } from '../blogPostIndex';
import content from './markdown/tailwind-css-tips.md?raw';

export const blogPost: BlogPost = {
  slug: 'tailwind-css-tips',
  title: 'Tailwind CSS Tips and Tricks',
  subtitle: 'Master the utility-first CSS framework',
  publishDate: '2024-01-25',
  coverImage: '/images/blog/tailwind-guide.jpg',
  excerpt: 'Learn advanced techniques and tips for using Tailwind CSS effectively.',
  content,
  categories: ['Design', 'Frontend'],
  searchCategories: ['tailwind', 'css', 'frontend', 'design'],
  featured: false
};

