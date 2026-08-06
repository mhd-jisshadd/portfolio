import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";


function Footer() {


  return (

    <footer

      className="
      bg-[#020617]
      border-t
      border-white/10
      px-6
      py-8
      "

    >



      <div

        className="
        max-w-7xl
        mx-auto
        flex
        flex-col
        md:flex-row
        justify-between
        items-center
        gap-5
        "

      >





        {/* COPYRIGHT */}


        <p

          className="
          text-gray-400
          text-center
          "

        >

          © {new Date().getFullYear()} Mohammed Jishad.
          All Rights Reserved.

        </p>







        {/* SOCIAL LINKS */}



        <div

          className="
          flex
          gap-6
          text-2xl
          "

        >



          <a

            href="https://github.com/mhd-jisshadd"

            target="_blank"

            rel="noreferrer"

            className="
            text-white
            hover:text-cyan-400
            transition
            "

          >

            <FaGithub />

          </a>





          <a

            href="https://www.linkedin.com/in/mhd-jishad/"

            target="_blank"

            rel="noreferrer"

            className="
            text-white
            hover:text-cyan-400
            transition
            "

          >

            <FaLinkedin />

          </a>




        </div>




      </div>




    </footer>


  );

}


export default Footer;