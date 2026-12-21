import Link from "next/link";
import { firstSentence, formatDate, listPosts } from "../../lib/posts";

export const metadata = { title: "Writing" };

export default function BlogIndex() {
  const posts = listPosts();
  return (
    <main>
      <h1>Writing</h1>
      {/* YOUR TURN start post-list */}
      {posts.length === 0 ? (
  <p>No articles yet</p>
) : (
  <ul>
    {posts.map((post) => (
      <li key={post.slug}>
        <h2>
          <Link href={"/blog/" + post.slug}>{post.title}</Link>
        </h2>
        <p>{formatDate(post.date)}</p>
        <p>{firstSentence(post.body)}</p>
      </li>
    ))}
  </ul>
)} 
      {/* YOUR TURN end post-list */}
    </main>
  );
}
