import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4 },
  }),
};

const SectionSkills = () => {
    const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

    const renderSkillList = (skills, offset = 0) =>
        skills.map((skill, index) => (
        <motion.li
            key={index}
            custom={offset + index}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeInUp}
        >
            <a href={skill.href} target="_blank" rel="noopener noreferrer">
            <img src={skill.src} alt={skill.label} />
            <span>{skill.label}</span>
            </a>
        </motion.li>
    ));

  return (
    <section id="skills" ref={ref} className="skills-section">
      <h5 className="text-center fs-1 text-white">Tools<span className="text-info"> & </span>Technologies
      </h5>
      <div className="skills-lists">
        <ul>
          {renderSkillList([
            { src: "/img/icons/n8n.svg", label: "N8N", href: "https://n8n.io/" },
            { src: "/img/icons/wordpress.svg", label: "WordPress", href: "https://wordpress.org/" },
            { src: "/img/icons/google_ads-official.svg", label: "Google Ads", href: "https://ads.google.com/" },
            { src: "/img/icons/ghl.svg", label: "GHL", href: "https://www.gohighlevel.com/" },
            { src: "/img/icons/Figma.svg", label: "Figma", href: "https://www.figma.com/" },
            { src: "/img/icons/canva.svg", label: "Canva", href: "https://www.canva.com/" },
          ], 0)}
        </ul>
        <ul>
          {renderSkillList([
            { src: "/img/icons/HTML5.svg", label: "HTML", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { src: "/img/icons/CSS3.svg", label: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { src: "/img/icons/JavaScript.svg", label: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { src: "/img/icons/PHP.svg", label: "PHP", href: "https://www.php.net/" },
            { src: "/img/icons/Node.js.svg", label: "Node.js", href: "https://nodejs.org/" },
          ], 6)}
        </ul>
        <ul>
          {renderSkillList([
            { src: "/img/icons/PostgresSQL.svg", label: "Postgres", href: "https://www.postgresql.org/" },
            { src: "/img/icons/MongoDB.svg", label: "MongoDB", href: "https://www.mongodb.com/" },
            { src: "/img/icons/React.svg", label: "React", href: "https://reactjs.org/" },
            { src: "/img/icons/Postman.svg", label: "Postman", href: "https://www.postman.com/" },
          ], 11)}
        </ul>
      </div>
    </section>
  );
};

export default SectionSkills;
