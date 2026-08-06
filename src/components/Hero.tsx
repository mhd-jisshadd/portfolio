import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/images/profile.jpg";


function Hero() {

  return (

    <section
      id="home"
      className="
      min-h-screen
      bg-gradient-to-br
      from-[#050816]
      via-[#0b1120]
      to-[#020617]
      flex
      items-center
      px-6
      pt-28
      relative
      overflow-hidden
      "
    >


      {/* Glow */}

      <div
        className="
        absolute
        top-20
        left-10
        w-60
        h-60
        bg-cyan-500
        rounded-full
        blur-[120px]
        opacity-30
        "
      />



      <div
        className="
        max-w-7xl
        mx-auto
        w-full
        grid
        md:grid-cols-2
        gap-12
        items-center
        relative
        z-10
        "
      >




        {/* LEFT CONTENT */}


        <motion.div

          initial={{
            opacity:0,
            x:-50
          }}

          animate={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:1
          }}

          className="
          text-center
          md:text-left
          "

        >


          <p
            className="
            text-cyan-400
            text-lg
            md:text-xl
            mb-4
            "
          >
            👋 Hello, I'm
          </p>



          <h1
            className="
            text-4xl
            md:text-6xl
            font-extrabold
            text-white
            mb-5
            "
          >
            Mohammed Jishad
          </h1>




          <TypeAnimation

            sequence={[
              "AI & Data Scientist",
              2000,
              "Machine Learning Engineer",
              2000,
              "Deep Learning Developer",
              2000
            ]}

            wrapper="h2"

            speed={50}

            repeat={Infinity}

            className="
            text-2xl
            md:text-3xl
            text-cyan-400
            font-semibold
            "

          />




          <p

            className="
            text-gray-400
            mt-6
            text-base
            md:text-lg
            leading-7
            "

          >

            Passionate about Artificial Intelligence,
            Machine Learning, Deep Learning and building
            intelligent applications that solve real-world problems.

          </p>






          {/* BUTTONS */}


          <div

            className="
            flex
            flex-col
            sm:flex-row
            justify-center
            md:justify-start
            gap-5
            mt-8
            "

          >


            <a

              href="/Jishad_Resume.pdf"

              download

              className="
              bg-cyan-500
              hover:bg-cyan-600
              px-8
              py-4
              rounded-xl
              font-bold
              text-center
              transition
              "

            >

              Download Resume

            </a>




            <a

              href="#projects"

              className="
              border
              border-cyan-500
              hover:bg-cyan-500
              hover:text-white
              px-8
              py-4
              rounded-xl
              font-bold
              text-center
              transition
              "

            >

              View Projects

            </a>


          </div>






          {/* SOCIAL ICONS */}


          <div

            className="
            flex
            justify-center
            md:justify-start
            gap-8
            mt-8
            text-3xl
            "

          >


            <a
              href="https://github.com/mhd-jisshadd"
              target="_blank"
              rel="noreferrer"
            >

              <FaGithub
                className="
                text-white
                hover:text-cyan-400
                transition
                "
              />

            </a>




            <a
              href="https://www.linkedin.com/in/mhd-jishad/"
              target="_blank"
              rel="noreferrer"
            >

              <FaLinkedin
                className="
                text-white
                hover:text-cyan-400
                transition
                "
              />

            </a>


          </div>




        </motion.div>








        {/* IMAGE */}



        <motion.div

          initial={{
            opacity:0,
            x:50
          }}

          animate={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:1
          }}

          className="
          flex
          justify-center
          "

        >


          <img

            src={profile}

            alt="Mohammed Jishad"

            className="
            w-64
            h-64
            md:w-[380px]
            md:h-[380px]
            rounded-full
            object-cover
            border-4
            border-cyan-400
            shadow-[0_0_60px_#06b6d4]
            "

          />


        </motion.div>



      </div>


    </section>

  );

}


export default Hero;