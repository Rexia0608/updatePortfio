
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SectionAbout = () => {
  const [activeSection, setActiveSection] = useState("work");

  const sectionVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.2 }
    }
  };

  return (
    <section id="about" className="d-flex pe-5 ps-5 about-section">
      <div className="d-flex justify-content-around align-items-center flex-wrap w-100">

        {/* Graduation Picture */}
      <motion.img
        src="/img/picture/gradpicportfolio.jpg"
        alt="John Rey Cejas graduation portrait"
        className="me-4 gradpic"
        initial={{ x: -150, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />

        {/* About Content */}
        <motion.div
          className="col-md-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3>About Me</h3>

          <p>
            I am a Computer Science graduate with a strong interest in
            website development, digital marketing technology, and business
            automation. My technical background includes front-end and
            back-end development, responsive website design, database
            management, and building practical digital solutions.

            I have worked on website and landing page projects for different
            industries, including dental clinics, roofing services, solar
            installation, and residential rentals. I am also developing my
            skills in GoHighLevel, CRM automation, sales funnels, and
            digital marketing workflows.

            Alongside my technical background, I bring nearly three years
            of BPO experience and experience in healthcare scheduling
            operations. These roles have strengthened my communication,
            organization, problem-solving, and customer service skills.

            My goal is to combine technology, web development, and digital
            marketing to help businesses strengthen their online presence,
            capture leads, and streamline their operations.
          </p>

          {/* Section Buttons */}
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveSection("work")}
              className={`btn ${
                activeSection === "work"
                  ? "btn-info"
                  : "btn-outline-info"
              }`}
              aria-pressed={activeSection === "work"}
            >
              Work Experience
            </button>

            <button
              type="button"
              onClick={() => setActiveSection("education")}
              className={`btn ${
                activeSection === "education"
                  ? "btn-info"
                  : "btn-outline-info"
              }`}
              aria-pressed={activeSection === "education"}
            >
              Education
            </button>
          </div>

          {/* Animated Content */}
          <div className="d-block mt-4">
            <AnimatePresence mode="wait">
              {activeSection === "work" && (
                <motion.div
                  key="work"
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <h4>Work Experience</h4>

                  <ul>
                    <li>
                      <strong>
                        Customer Relations Agent – Attain
                      </strong>
                      <p>
                        Supported American Airlines customers with flight
                        reservations, itinerary changes, cancellations,
                        refunds, baggage concerns, check-in assistance,
                        and travel-related inquiries. Developed skills in
                        customer communication, issue resolution, CRM
                        documentation, and service coordination.
                      </p>
                    </li>

                    <li>
                      <strong>
                        Customer Guest Specialist – Majorel
                      </strong>
                      <p>
                        Assisted Booking.com customers with accommodation
                        reservations, booking modifications, cancellations,
                        payment and refund concerns, and accommodation-related
                        inquiries. Maintained customer records and provided
                        follow-up support.
                      </p>
                    </li>

                    <li>
                      <strong>
                        Home Care Scheduler – Kings County House Calls
                      </strong>
                      <p>
                        Coordinated Nurse Practitioner schedules, arranged
                        and confirmed patient home visits, managed scheduling
                        changes and patient availability, communicated with
                        patients and healthcare team members, and planned
                        daily visit routes using RouteXL.
                      </p>
                    </li>

                    <li>
                      <strong>
                        Freelance Web Development Projects
                      </strong>
                      <p>
                        Developed website interfaces and landing pages for
                        projects across different industries, including
                        dental clinics, roofing services, solar installation,
                        and residential rentals. Focused on responsive
                        layouts, professional service presentation,
                        user experience, and lead capture opportunities.
                      </p>
                    </li>
                  </ul>
                </motion.div>
              )}

              {activeSection === "education" && (
                <motion.div
                  key="education"
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <h4>Education</h4>

                  <ul>
                    <li>
                      <strong>
                        Bachelor of Science in Computer Science
                      </strong>
                      <p>
                        Laguna Science and Technology College
                        <br />
                        Graduated: May 2026
                      </p>
                    </li>

                    <li>
                      <strong>
                        Information Technology Vocational Course
                      </strong>
                      <p>
                        Completed: July 2023
                      </p>
                    </li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionAbout;
