import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub
} from "react-icons/fa";


function Contact() {


  return (


    <section

      id="contact"

      className="
      min-h-screen
      bg-[#020617]
      px-6
      py-20
      "

    >



      <div className="max-w-5xl mx-auto">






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

          Contact Me

        </motion.h2>








        <motion.div


          initial={{
            opacity:0,
            scale:0.9
          }}


          whileInView={{
            opacity:1,
            scale:1
          }}


          transition={{
            duration:0.8
          }}



          className="
          bg-white/10
          backdrop-blur-xl
          border
          border-white/10
          rounded-3xl
          p-8
          md:p-12
          "

        >





          <p

            className="
            text-gray-300
            text-lg
            text-center
            mb-10
            "

          >

            Let's connect and build something amazing together 🚀

          </p>







          <div

            className="
            grid
            md:grid-cols-2
            gap-6
            "

          >






            {/* EMAIL */}


            <a

              href="mailto:jishadmhd67@gmail.com"

              className="
              flex
              items-center
              gap-4
              bg-white/10
              p-5
              rounded-xl
              text-white
              hover:border-cyan-400
              border
              border-transparent
              transition
              "

            >

              <FaEnvelope

                className="
                text-cyan-400
                text-3xl
                "

              />


              <div>

                <h3 className="font-bold">
                  Email
                </h3>

                <p className="text-gray-400 text-sm">
                  jishadmhd67@gmail.com
                </p>

              </div>


            </a>









            {/* PHONE */}


            <a

              href="tel:+916235487008"

              className="
              flex
              items-center
              gap-4
              bg-white/10
              p-5
              rounded-xl
              text-white
              hover:border-cyan-400
              border
              border-transparent
              transition
              "

            >

              <FaPhone

                className="
                text-cyan-400
                text-3xl
                "

              />


              <div>

                <h3 className="font-bold">
                  Phone
                </h3>


                <p className="text-gray-400 text-sm">
                  +91 6235487008
                </p>


              </div>


            </a>









            {/* LINKEDIN */}


            <a

              href="https://www.linkedin.com/in/mhd-jishad/"

              target="_blank"

              rel="noreferrer"


              className="
              flex
              items-center
              gap-4
              bg-white/10
              p-5
              rounded-xl
              text-white
              hover:border-cyan-400
              border
              border-transparent
              transition
              "

            >

              <FaLinkedin

                className="
                text-cyan-400
                text-3xl
                "

              />


              <div>

                <h3 className="font-bold">
                  LinkedIn
                </h3>

                <p className="text-gray-400 text-sm">
                  mhd-jishad
                </p>


              </div>


            </a>









            {/* GITHUB */}


            <a


              href="https://github.com/mhd-jisshadd"


              target="_blank"


              rel="noreferrer"


              className="
              flex
              items-center
              gap-4
              bg-white/10
              p-5
              rounded-xl
              text-white
              hover:border-cyan-400
              border
              border-transparent
              transition
              "

            >


              <FaGithub

                className="
                text-cyan-400
                text-3xl
                "

              />


              <div>

                <h3 className="font-bold">
                  GitHub
                </h3>


                <p className="text-gray-400 text-sm">
                  mhd-jisshadd
                </p>


              </div>


            </a>





          </div>







        </motion.div>





      </div>




    </section>


  );


}



export default Contact;