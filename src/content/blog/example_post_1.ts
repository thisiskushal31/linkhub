import { BlogPost } from '../blogPostIndex';
import content from './markdown/getting-started-with-react.md?raw';

export const blogPost: BlogPost = {
  slug: 'getting-started-with-react',
  title: 'Getting Started with React',
  subtitle: 'A comprehensive guide to building modern web applications',
  publishDate: '2024-01-15',
  coverImage: '/images/blog/react-guide.jpg',
  excerpt: 'Learn the fundamentals of React and start building amazing user interfaces.',
  content,
  categories: ['Development', 'Tutorial'],
  searchCategories: ['react', 'javascript', 'frontend', 'tutorial', 'development'],
  featured: true
};

