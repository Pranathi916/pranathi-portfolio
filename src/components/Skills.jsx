
const skillGroups = [
  { number: "01", title: "Programming", skills: ["Java", "C"] },
  {
    number: "02",
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript"]
  },
  { number: "03", title: "Database", skills: ["SQL", "DBMS"] },
  {
    number: "04",
    title: "Core Subjects",
    skills: ["DSA", "CN"]
  },
  { number: "05", title: "Developer Tools", skills: ["VS Code", "Git", "GitHub"] }
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <p className="skills-eyebrow">02 / MY TOOLKIT</p>
        <h2 className="skills-heading">
          Skills 
        </h2>
        <p className="skills-description">
          Technologies and fundamentals I use and continue to develop.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skills-card" key={group.number}>
              <div className="skills-card-top">
                <span className="skills-number">{group.number}</span>
                <span className="skills-dot" />
              </div>

              <h3>{group.title}</h3>

              <div className="skills-tags">
                {group.skills.map((skill) => (
                  <span className="skills-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

