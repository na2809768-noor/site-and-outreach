
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderMarkdown } from "../../../lib/markdown";
import { firstSentence, formatDate, getPost, listPosts } from "../../../lib/posts";

type Props = { params: Promise<{ slug: string }> };

// YOUR TURN start article-metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  const description = firstSentence(post.body);

return {
  title: post.title,
  description,
  openGraph: {
    type: "article",
    title: post.title,
    description,
    url: "/blog/" + slug,
  },
};
}
// YOUR TURN end article-metadata

// YOUR TURN start article
export const dynamicParams = false;

export function generateStaticParams() {
  return listPosts().map((post) => ({ slug: post.slug }));
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const html = await renderMarkdown(post.body);

  return (
    <main>
      <article>
        <h1>{post.title}</h1>
        <p>{formatDate(post.date)}</p>
        <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </main>
  );
}
// YOUR TURN end article
 