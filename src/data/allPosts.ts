import { BlogPost } from "./blogPosts";
import { KW_2027_POSTS } from "./kw2027Posts";
import { SV_BLOG_POSTS_1 } from "./svBlogPosts1";

// Swedish blog corpus. The former German/Dutch sample posts have been removed;
// the blog now ships a focused set of Swedish articles for the Nordic market.
// Add further batches here.
import { KEEP_POST_SLUGS } from "./keepList";
export const ALL_POSTS: BlogPost[] = [...KW_2027_POSTS, ...SV_BLOG_POSTS_1].filter((p) => KEEP_POST_SLUGS.has(p.slug)).sort((a, b) =>
  b.dateISO.localeCompare(a.dateISO)
);

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find(p => p.slug === slug);
}
