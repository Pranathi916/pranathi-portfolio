
import {
  FaCertificate,
  FaPython,
  FaJava,
  FaBuilding,
  FaNetworkWired,
} from "react-icons/fa";

function Certifications() {
  const certifications = [
    {
      number: "01",
      title: "Joy of Computing using Python",
      provider: "NPTEL",
      icon: <FaPython />,
      link:"/certificates/nptel.png",
    },
    {
      number: "02",
      title: "Programming using Java",
      provider: "Infosys",
      icon: <FaJava />,
      link:"/certificates/infosys.png",
    },
    {
      number: "03",
      title: "BSNL Industrial Visit Certificate",
      provider:
        "Rajiv Gandhi Memorial Telecom Training Centre, Chennai",
      icon: <FaBuilding />,
      date: "August 2026",
      link:"/certificates/bsnl.png",
    },
    {
      number: "04",
      title: "Java Full Stack",
      provider: "Eduskills",
      icon: <FaCertificate />,
      date: "Virtual Internship Certificate",
      link:"/certificates/eduskills.png",
    },
    {
      number: "05",
      title: "Cisco AICTE Virtual Internship Program 2026",
      provider: "Cisco Networking Academy | AICTE",
      icon: <FaNetworkWired />,
      date: "June – August 2026",
      link: "/certificates/cisco.png",
    },
  ];

  return (
    <section className="certifications" id="certifications">
      <div className="certifications-container">

        <div className="section-heading">
          <p>MY ACHIEVEMENTS</p>
          <h2>Certifications</h2>
        </div>

        <div className="certifications-list">

          {certifications.map((certificate) => {
            const CardTag = certificate.link ? "a" : "article";

            return (
              <CardTag
                className="certification-item"
                key={certificate.number}
                href={certificate.link}
                target={certificate.link ? "_blank" : undefined}
                rel={certificate.link ? "noopener noreferrer" : undefined}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  cursor: certificate.link ? "pointer" : "default",
                }}
              >

                <div className="certification-number">
                  {certificate.number}
                </div>

                <div className="certification-icon">
                  {certificate.icon}
                </div>

                <div className="certification-content">

                  <h3>{certificate.title}</h3>

                  <p>{certificate.provider}</p>

                  {certificate.date && (
                    <span>{certificate.date}</span>
                  )}

                  {certificate.link && (
                    <span className="certificate-view">
                      View Certificate ↗
                    </span>
                  )}

                </div>

                <div className="certification-arrow">
                  ↗
                </div>

              </CardTag>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Certifications;
