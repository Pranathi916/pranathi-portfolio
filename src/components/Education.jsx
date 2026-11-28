
const educationData = [
  {
    number: "01",
    qualification: "B.Tech",
    course: "Computer Science and Engineering",
    institution: "Madanapalle Institute of Technology and Science",
    duration: "2024 – 2028",
    score: "9.62 / 10",
    status: "Pursuing"
  },
  {
    number: "02",
    qualification: "Intermediate",
    course: "MPC",
    institution: "Sri Vasavi Junior College for Girls",
    duration: "2022 – 2024",
    score: "98%",
    status: "Completed"
  },
  {
    number: "03",
    qualification: "Secondary School",
    course: "Class X",
    institution: "Jeevan Jyothi E M High School",
    duration: "2021 – 2022",
    score: "94%",
    status: "Completed"
  }
];

export default function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">
        <p className="education-eyebrow">
          05 / ACADEMIC BACKGROUND
        </p>

        <h2 className="education-heading">
          Education<span></span>
        </h2>

        <p className="education-description">
          My academic journey, achievements, and the foundation
          behind my technical growth.
        </p>

        <div className="education-table-wrapper">
          <table className="education-table">
            <thead>
              <tr>
                <th>Qualification</th>
                <th>Institution</th>
                <th>Duration</th>
                <th>Score</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {educationData.map((item) => (
                <tr key={item.number}>
                  <td>
                    <div className="education-qualification">
                      <span className="education-number">
                        {item.number}
                      </span>

                      <div>
                        <strong>{item.qualification}</strong>
                        <span className="education-course">
                          {item.course}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="education-institution">
                    {item.institution}
                  </td>

                  <td>{item.duration}</td>

                  <td>
                    <span className="education-score">
                      {item.score}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`education-status ${
                        item.status === "Pursuing"
                          ? "status-pursuing"
                          : "status-completed"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="education-note">
          <span className="education-note-icon">✦</span>
          <p>
            Building a strong foundation in computer science
            while continuing to develop practical skills.
          </p>
        </div>
      </div>
    </section>
  );
}
