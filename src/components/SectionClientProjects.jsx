
import { motion } from 'framer-motion';
import Card from 'react-bootstrap/Card';

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3,
      duration: 0.5,
      ease: 'easeOut'
    }
  })
};

const SectionClientProjects = () => {
  const projects = [
    {
      img: "/img/projects/dental.png",
      title: "Dental Clinic Landing Page"
    },
    {
      img: "/img/projects/roofing.png",
      title: "Roofing Lead Generation"
    },
    {
      img: "/img/projects/solar.png",
      title: "Solar Installation Landing Page"
    },
    {
      img: "/img/projects/rentals.png",
      title: "Home Rentals Landing Page"
    }
  ];

  return (
    <section id="client-projects" className="project-section">

      <h5 className="text-center fs-2 text-info mb-5">
        <span className="text-light">My</span> Client{' '}
        <span className="text-light">Projects</span>
      </h5>

      <div className="container">
        <div className="row justify-content-center">

          {projects.map((project, i) => (
            <motion.div
              className="col-md-4 d-flex justify-content-center mb-4"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.2 }}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              key={i}
            >
              <Card
                style={{ width: '18rem' }}
                className="shadow bg-light"
              >
                <Card.Img
                  variant="top"
                  src={project.img}
                  alt={project.title}
                />
              </Card>
            </motion.div>
          ))}

        </div>
      </div>

    </section>
  );
};

export default SectionClientProjects;
