const highlights = [
  {
    value: "9.75/10",
    title: "Academic Excellence",
    detail: "B.Tech Computer Science and Engineering"
  },
  {
    value: "2026",
    title: "Web Development",
    detail: "ApexPlanet internship"
  },
  {
    value: "Java",
    title: "Core Programming",
    detail: "Building skills in Java and problem solving"
  }
];

function Highlights() {
  return (
    <section
      className="highlights"
      aria-label="Portfolio highlights"
    >
      <div className="page-width highlight-grid">
        {highlights.map((item) => (
          <article className="highlight" key={item.title}>
            <p className="highlight-value">{item.value}</p>
            <h3>{item.title}</h3>
            <p className="highlight-note">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Highlights;

