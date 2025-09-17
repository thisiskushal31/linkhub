import { BlogPost } from '../content/blogPostIndex';

// Static imports for all posts (add new imports here)
// Example blog posts - replace with your own content
import { blogPost as example_post_1 } from '../content/blog/example_post_1';
import { blogPost as example_post_2 } from '../content/blog/example_post_2';
import { blogPost as example_post_3 } from '../content/blog/example_post_3';

// Add new imports above

export const BLOG_POST_SLUGS = [
  // Example posts
  'getting-started-with-react',
  'typescript-best-practices',
  'tailwind-css-tips',

  // Add new post slugs here (must match the .ts file in ./blog/)
];

export const POST_MAP: Record<string, BlogPost> = {
  // Example posts
  'getting-started-with-react': example_post_1,
  'typescript-best-practices': example_post_2,
  'tailwind-css-tips': example_post_3,

  // Add new slug: import pairs here
};