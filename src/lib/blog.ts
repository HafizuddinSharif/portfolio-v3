import { getCollection, type CollectionEntry } from "astro:content";

const postDateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export async function getPosts() {
  const posts = await getCollection("blog");

  return posts.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id),
  );
}

export function postHref(post: CollectionEntry<"blog">) {
  return `/blog/${post.id}/`;
}

export function formatPostDate(date: Date) {
  return postDateFormatter.format(date);
}
