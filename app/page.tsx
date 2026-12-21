
import { projects } from "../projects";

export default function Home() {
  return (
    <main>
      {/* YOUR TURN start home-hero */}
    <h1>
  I am a BS IT student building practical web applications with React and the MERN stack.
</h1>

<p>
  Seeking a Web Development Internship to contribute to real-world projects and strengthen my frontend and full-stack development skills.
</p>

<a href="mailto:na2809768@gmail.com">
 na2809768@gmail.com
</a>
      {/* YOUR TURN end home-hero */}

      
{/* YOUR TURN start project-cards */}
<h2>My Projects</h2>

<ul>
  {projects.map((p) => (
    <li key={p.title}>
      <h3>{p.title}</h3>

      <p><strong>What:</strong> {p.what}</p>
      <p><strong>Why:</strong> {p.why}</p>
      <p><strong>Result:</strong> {p.result}</p>

      {p.link ? (
        <a href={p.link} target="_blank" rel="noreferrer">
          View {p.title}
        </a>
      ) : (
        <p>{p.noLinkReason}</p>
      )}
    </li>
  ))}
</ul>
{/* YOUR TURN end project-cards */}
 
    </main>
  );
}
