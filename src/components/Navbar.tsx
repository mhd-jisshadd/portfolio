import { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";


function Navbar() {

  const [open, setOpen] = useState(false);


  const menuItems = [
    {
      name: "Home",
      link: "#home"
    },
    {
      name: "About",
      link: "#about"
    },
    {
      name: "Skills",
      link: "#skills"
    },
    {
      name: "Projects",
      link: "#projects"
    },
    {
      name: "Contact",
      link: "#contact"
    }
  ];


  return (

    <motion.nav

      initial={{
        y:-100
      }}

      animate={{
        y:0
      }}

      transition={{
        duration:0.8
      }}

      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      backdrop-blur-xl
      bg-[#050816]/70
      border-b
      border-white/10
      "

    >


      <div
        className="
        max-w-7xl
        mx-auto
        flex
        justify-between
        items-center
        px-8
        py-5
        "
      >



        {/* LOGO */}

        <h1
          className="
          text-3xl
          font-extrabold
          text-cyan-400
          "
        >
          Jishad.dev
        </h1>





        {/* DESKTOP MENU */}

        <div
          className="
          hidden
          md:flex
          gap-8
          text-white
          font-medium
          "
        >

          {
            menuItems.map((item,index)=>(

              <a

                key={index}

                href={item.link}

                className="
                hover:text-cyan-400
                transition
                "

              >
                {item.name}

              </a>

            ))
          }


        </div>





        {/* MOBILE BUTTON */}

        <button

          onClick={() => setOpen(!open)}

          className="
          md:hidden
          text-white
          text-3xl
          "

        >

          {
            open 
            ?
            <FaTimes />
            :
            <FaBars />
          }


        </button>



      </div>






      {/* MOBILE MENU */}


      {
        open && (

          <motion.div

            initial={{
              opacity:0,
              height:0
            }}

            animate={{
              opacity:1,
              height:"auto"
            }}

            className="
            md:hidden
            bg-[#050816]
            px-8
            pb-6
            "

          >

            <div
              className="
              flex
              flex-col
              gap-5
              text-white
              text-lg
              "
            >

              {
                menuItems.map((item,index)=>(

                  <a

                    key={index}

                    href={item.link}

                    onClick={() => setOpen(false)}

                    className="
                    hover:text-cyan-400
                    transition
                    "

                  >

                    {item.name}

                  </a>

                ))
              }


            </div>


          </motion.div>

        )
      }



    </motion.nav>


  );

}


export default Navbar;