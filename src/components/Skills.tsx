import { motion } from "framer-motion";
import {
  FaPython,
  FaDatabase,
  FaChartBar,
  FaGitAlt
} from "react-icons/fa";


const skills = [

  {
    title: "Programming",
    icon: <FaPython />,
    items: [
      "Python",
      "SQL",
      "Java",
      "C++"
    ]
  },


  {
    title: "Data Science & AI",
    icon: <FaDatabase />,
    items: [
      "Pandas",
      "NumPy",
      "Scikit Learn",
      "TensorFlow",
      "Machine Learning"
    ]
  },


  {
    title: "Visualization",
    icon: <FaChartBar />,
    items: [
      "Power BI",
      "Tableau",
      "Matplotlib",
      "Excel"
    ]
  },


  {
    title: "Tools",
    icon: <FaGitAlt />,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook"
    ]
  }

];



function Skills() {


  return (

    <section

      id="skills"

      className="
      min-h-screen
      bg-[#050816]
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

          My Skills

        </motion.h2>







        <div

          className="
          grid
          sm:grid-cols-2
          lg:grid-cols-4
          gap-8
          "

        >



          {
            skills.map((skill,index)=>(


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
                  delay:index*0.15
                }}


                className="
                bg-white/10
                backdrop-blur-lg
                border
                border-white/10
                rounded-2xl
                p-6
                hover:-translate-y-3
                hover:border-cyan-400
                transition
                "

              >



                <div

                  className="
                  text-cyan-400
                  text-4xl
                  mb-5
                  "

                >

                  {skill.icon}

                </div>





                <h3

                  className="
                  text-xl
                  font-bold
                  text-white
                  mb-4
                  "

                >

                  {skill.title}

                </h3>






                <div

                  className="
                  flex
                  flex-wrap
                  gap-2
                  "

                >

                  {
                    skill.items.map((item,i)=>(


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




              </motion.div>


            ))
          }




        </div>



      </div>



    </section>


  );

}



export default Skills;