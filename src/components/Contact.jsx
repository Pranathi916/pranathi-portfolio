import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>Contact Me</h2>
        </div>

        <div className="contact-content">

          {/* CONTACT INFORMATION */}

          <div className="contact-info">

            <div className="contact-item">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <span>Location</span>
                <p>Dharmavaram, Andhra Pradesh, India</p>
              </div>
            </div>


            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <span>Email</span>
                <a href="mailto:pranathip581@gmail.com">
                  pranathip581@gmail.com
                </a>
              </div>
            </div>


            <div className="contact-item">
              <div className="contact-icon">
                <FaLinkedin />
              </div>

              <div>
                <span>LinkedIn</span>

                <a
                  href="https://www.linkedin.com/in/pranathi-srisailam-b65024364"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn Profile ↗
                </a>
              </div>
            </div>


            <div className="contact-item">
              <div className="contact-icon">
                <FaGithub />
              </div>

              <div>
                <span>GitHub</span>

                <a
                  href="https://github.com/Pranathi916"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Profile ↗
                </a>
              </div>
            </div>

          </div>


          {/* CONTACT FORM */}

          <form className="contact-form">

            <div className="form-row">

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Your Email"
              />

            </div>

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="7"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              SEND MESSAGE ↗
            </button>

          </form>

        </div>


        {/* HIRE ME */}

        <div className="work-together">

          <p>Wanna work together?</p>

          <h3>
            Let's build something
            <span> great.</span>
          </h3>

          <a href="mailto:pranathip581@gmail.com">
            Hire Me ↗
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
