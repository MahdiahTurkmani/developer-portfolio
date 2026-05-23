
import { motion } from "framer-motion";
function ProjectCard({
  project
}) {

  return (

    <motion.div

  className="project-card"

  whileHover={{
    scale:1.03
  }}

  initial={{
    opacity:0,
    y:50
  }}

  whileInView={{
    opacity:1,
    y:0
  }}

  transition={{
    duration:0.7
  }}

>
      {
        project.featured && (

          <span className="featured">

            Featured

          </span>

        )
      }

      <img
        src={project.image}
        alt={project.name}
      />

      <div className="project-content">

        <h3>
          {project.name}
        </h3>

        <p>
          {project.description}
        </p>

        <div className="tech-stack">

          {
            project.tech.map(
              (tech,index)=>(

                <span
                  key={index}
                  className="tech-badge"
                >

                  {tech}

                </span>

              )
            )
          }

        </div>

        <a
          href={project.link}
          className="project-btn"
        >

          View Project

        </a>

      </div>

    </motion.div>

  );
}

export default ProjectCard;