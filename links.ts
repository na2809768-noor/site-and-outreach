// Tracked links. The slug is the part after /go/, the target is where it sends people.
// They live in code, not in the database, so a redirect still works when the database is down.
// These two are examples. Add your own in chapter 6.3.
export const links: Record<string, string> = {
  "travel-tour": "https://travel-tour-delta.vercel.app",
  "portfolio": "https://site-and-outreach-ebon.vercel.app",
  "example-project": "https://travel-tour-delta.vercel.app",
};

export function findLink(slug: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(links, slug)
    ? links[slug]
    : undefined;
}
