export const SITE = {
  name: 'The Z Dev',
  title: 'The Z Dev Blog',
  description:
    "I write about learning tech and AI the hands-on way: building tools I actually use, and the decisions that shaped them.",
  author: 'Michael Milford',
};

/** Michael's other sites, linked in the header like on thezdev.com. */
export const SITES = [
  { name: 'Portfolio', href: 'https://thezdev.com' },
  { name: 'Labs', href: 'https://labs.thezdev.com' },
  { name: 'GitHub', href: 'https://github.com/mnmilford' },
] as const;

/** The broad tags. Each gets a header link and always has a page. */
export const SECTIONS = ['Projects', 'Notes'] as const;
