import { motion } from "framer-motion";
import { FaGraduationCap, FaBrain, FaDatabase } from "react-icons/fa";


function About() {

  return (

    <section
      id="about"
      className="
      min-h-screen
      bg-[#020617]
      px-6
      py-20
      "
    >


      <div
        className="
        max-w-7xl
        mx-auto
        "
      >



        {/* TITLE */}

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

          About Me

        </motion.h2>






        <div
          className="
          grid
          md:grid-cols-2
          gap-10
          items-center
          "
        >




          {/* LEFT TEXT */}


          <motion.div

            initial={{
              opacity:0,
              x:-50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:0.8
            }}

            className="
            bg-white/10
            backdrop-blur-lg
            border
            border-white/10
            rounded-2xl
            p-8
            "

          >


            <p
              className="
              text-gray-300
              text-lg
              leading-8
              "
            >

              I am <span className="text-cyan-400 font-bold">
              Mohammed Jishad
              </span>,
              an AI & Data Science enthusiast passionate about
              building intelligent solutions using Machine Learning,
              Deep Learning and Data Analytics.


              <br />
              <br />


              I enjoy transforming data into meaningful insights
              and developing AI applications that solve real-world
              problems.

            </p>


          </motion.div>








          {/* RIGHT CARDS */}


          <motion.div

            initial={{
              opacity:0,
              x:50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:0.8
            }}

            className="
            grid
            gap-6
            "

          >




            {/* Education */}


            <div

              className="
              bg-white/10
              backdrop-blur-lg
              border
              border-white/10
              rounded-2xl
              p-6
              hover:-translate-y-2
              transition
              "

            >

              <FaGraduationCap
                className="
                text-cyan-400
                text-4xl
                mb-4
                "
              />


              <h3
                className="
                text-2xl
                font-bold
                text-white
                "
              >
                Education
              </h3>


              <p
                className="
                text-gray-400
                mt-2
                "
              >
                Data Science Course
                <br />
                G-TEC Center of Excellence Perinthalmanna 
              </p>


            </div>







            {/* AI Focus */}


            <div

              className="
              bg-white/10
              backdrop-blur-lg
              border
              border-white/10
              rounded-2xl
              p-6
              hover:-translate-y-2
              transition
              "

            >

              <FaBrain

                className="
                text-cyan-400
                text-4xl
                mb-4
                "

              />


              <h3

                className="
                text-2xl
                font-bold
                text-white
                "

              >

                AI & Machine Learning

              </h3>


              <p

                className="
                text-gray-400
                mt-2
                "

              >

                Machine Learning,
                Deep Learning,
                Computer Vision and AI Applications.

              </p>


            </div>







            {/* Data */}


            <div

              className="
              bg-white/10
              backdrop-blur-lg
              border
              border-white/10
              rounded-2xl
              p-6
              hover:-translate-y-2
              transition
              "

            >


              <FaDatabase

                className="
                text-cyan-400
                text-4xl
                mb-4
                "

              />



              <h3

                className="
                text-2xl
                font-bold
                text-white
                "

              >

                Data Analytics

              </h3>



              <p

                className="
                text-gray-400
                mt-2
                "

              >

                Data Visualization,
                Power BI,
                SQL and Business Intelligence.

              </p>



            </div>





          </motion.div>




        </div>



      </div>



    </section>

  );

}


export default About;