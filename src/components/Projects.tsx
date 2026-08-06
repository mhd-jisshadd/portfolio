import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";


const projects = [

  {
    title: "AI Image Detection System",

    image:
    "https://images.unsplash.com/photo-1555949963-aa79dcee981c",

    description:
      "Deep Learning based system to detect AI generated images using CNN and transfer learning.",

    tech: [
      "Python",
      "TensorFlow",
      "CNN"
    ],

    github:
      "https://github.com/mhd-jisshadd",

    demo:"#"
  },



  {
    title: "Student Dropout Prediction",

    image:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71",

    description:
      "Machine Learning model to analyze student data and predict dropout risks.",

    tech: [
      "Python",
      "Machine Learning",
      "Power BI"
    ],

    github:
      "https://github.com/mhd-jisshadd",

    demo:"#"
  },




  {
    title: "Heart Disease Prediction",

    image:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",

    description:
      "ML classification model that predicts heart disease using medical datasets.",

    tech: [
      "Scikit Learn",
      "Pandas",
      "Random Forest"
    ],

    github:
      "https://github.com/mhd-jisshadd",

    demo:"#"
  }

];





function Projects() {


  return (

    <section

      id="projects"

      className="
      min-h-screen
      bg-[#020617]
      px-6
      py-20
      "

    >



      <div className="max-w-7xl mx-auto">



        <motion.h2

          initial={{
            opacity:0,
            y:50
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.8
          }}

          className="
          text-4xl
          md:text-5xl
          font-bold
          text-white
          text-center
          mb-14
          "

        >

          My Projects

        </motion.h2>






        <div

          className="
          grid
          md:grid-cols-3
          gap-8
          "

        >



        {
          projects.map((project,index)=>(


            <motion.div


              key={index}


              initial={{
                opacity:0,
                y:50
              }}


              whileInView={{
                opacity:1,
                y:0
              }}


              transition={{
                duration:0.5,
                delay:index*0.2
              }}



              className="
              bg-white/10
              backdrop-blur-lg
              border
              border-white/10
              rounded-2xl
              overflow-hidden
              hover:-translate-y-3
              transition
              "

            >





              {/* PROJECT IMAGE */}

              <img

                src={project.image}

                alt={project.title}

                className="
                w-full
                h-52
                object-cover
                "

              />






              <div className="p-8">





              <h3

                className="
                text-2xl
                font-bold
                text-cyan-400
                mb-4
                "

              >

                {project.title}

              </h3>






              <p

                className="
                text-gray-300
                mb-6
                "

              >

                {project.description}

              </p>







              <div

                className="
                flex
                flex-wrap
                gap-3
                mb-6
                "

              >

              {
                project.tech.map((item,i)=>(

                  <span

                    key={i}

                    className="
                    bg-cyan-500/20
                    text-cyan-300
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    "

                  >

                    {item}

                  </span>

                ))
              }

              </div>








              {/* BUTTONS */}


              <div

                className="
                flex
                gap-5
                "

              >



              <a

                href={project.github}

                target="_blank"

                rel="noreferrer"

                className="
                flex
                items-center
                gap-2
                text-white
                hover:text-cyan-400
                transition
                "

              >

                <FaGithub/>

                GitHub

              </a>





              <a

                href={project.demo}

                className="
                flex
                items-center
                gap-2
                text-white
                hover:text-cyan-400
                transition
                "

              >

                <FaExternalLinkAlt/>

                Demo

              </a>



              </div>





              </div>



            </motion.div>


          ))
        }



        </div>




      </div>



    </section>


  );

}



export default Projects;