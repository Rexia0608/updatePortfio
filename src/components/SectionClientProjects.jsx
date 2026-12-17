
import { useState } from 'react';
import { motion } from 'framer-motion';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';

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
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      img: "/img/projects/dentalclinic.jpg",
      title: "Dental Clinic Landing Page"
    },
    {
      img: "/img/projects/roofingservices.jpg",
      title: "Roofing Lead Generation"
    },
 
    {
      img: "/img/projects/homerentals.jpg",
      title: "Home Rentals Landing Page"
    },
    {
      img: "/img/projects/n8nautomation.jpeg",
      title: "n8n Rental Automation"
    },
    {
      img: "/img/projects/homerentals.jpg",
      title: "Home Rentals Landing Page"
    }
  ];

  return (
    <section id="client-projects" className="project-section project-section-client">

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
                style={{ width: '18rem', cursor: 'pointer' }}
                className="shadow bg-light"
                onClick={() => setSelectedImage(project)}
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

      {/* Full Image Preview */}
      <Modal
        show={!!selectedImage}
        onHide={() => setSelectedImage(null)}
        centered
        size="xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedImage?.title}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="text-center bg-dark">
          {selectedImage && (
            <img
              src={selectedImage.img}
              alt={selectedImage.title}
              className="img-fluid"
              style={{
                maxHeight: '80vh',
                objectFit: 'contain'
              }}
            />
          )}
        </Modal.Body>
      </Modal>

    </section>
  );
};

export default SectionClientProjects;
