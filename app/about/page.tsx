
export const metadata = { title: "About" };

export default function About() {
  return (
    <main>
      {/* Photo decision: no photo for this portfolio. */} 
      {/* YOUR TURN start about-body */}
      <h1>About</h1>

      <div className="about-text">
        <p>
          I am a BS IT student currently in my fifth semester.
          I started learning web development to build practical
          applications and solve real-world problems.
        </p>

        <p>
          One of my early practical projects was for my uncle&apos;s
          food court. He needed a low-budget solution to calculate
          the total cost of food items. I built a simple website
          calculator and connected it to a printer. It is still
          being used in his food court.
        </p>

        <p>
          I cannot share its link because the project is subject
          to copyright and the food court&apos;s administration.
          However, this experience motivated me to keep building
          useful applications.
        </p>

        <p>
          Since then, I have worked on projects using React,
          Node.js, Express, and MongoDB, including a full-stack
          real estate application.
        </p>
        <p>
  I am currently seeking a Web Development Internship
  where I can contribute to real projects and improve
  my development skills.
</p>

<a href="mailto:na2809768@gmail.com">Email me</a>
      </div>
            {/* YOUR TURN end about-body */}
     
    </main>
  );
}
