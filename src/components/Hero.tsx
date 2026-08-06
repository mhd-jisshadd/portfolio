import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import profile from "../assets/images/profile.jpg";
import background from "../assets/images/ai-bg.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-[#050816] via-[#0b1120] to-[#020617] flex items-center px-6 pt-28 relative overflow-hidden"
    
    >{/* Background Image */}
  <img
    src={background}
    alt="Background"
    className="
      absolute
      inset-0
      w-full
      h-full
      object-cover
      opacity-100
      blur-sm
      -z-20
    "
  />

  {/* Dark Overlay */}
  <div
    className="
      absolute
      inset-0
      bg-[#050816]/70
      -z-10
    "
  />
      {/* Glow Effect */}
      <div className="absolute top-20 left-10 w-60 h-60 bg-cyan-500 rounded-full blur-[120px] opacity-30" />

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <p className="text-cyan-400 text-lg md:text-xl mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-5">
            Mohammed Jishad
          </h1>

          <TypeAnimation
            sequence={[
              "AI & Data Scientist",
              2000,
              "Machine Learning Engineer",
              2000,
              "Deep Learning Developer",
              2000,
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="text-2xl md:text-3xl text-cyan-400 font-semibold"
          />

          <p className="text-gray-400 mt-6 text-base md:text-lg leading-7">
            Passionate about Artificial Intelligence, Machine Learning,
            Deep Learning, and building intelligent applications that solve
            real-world problems.
          </p>

          {/* Buttons */}
<div className="mt-8 flex justify-center md:justify-start">
              <a
  href="/Jishad_Resume.pdf"
  download
  className="
    inline-flex
    items-center
    justify-center
    px-6
    py-3
    rounded-lg
    bg-cyan-500
    text-white
    font-semibold
    shadow-lg
    hover:bg-cyan-600
    hover:scale-105
    transition-all
    duration-300
  "
>
  📄 Resume
</a>

          </div>

          {/* Social Icons */}
<div className="flex justify-center md:justify-start gap-8 mt-8 text-3xl">
  {/* GitHub */}
  <a
    href="https://github.com/mhd-jisshadd"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <FaGithub className="text-white hover:text-cyan-400 transition duration-300 hover:scale-125" />
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/mhd-jishad/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedin className="text-white hover:text-cyan-400 transition duration-300 hover:scale-125" />
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/jissh4d.d/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram className="text-white hover:text-pink-500 transition duration-300 hover:scale-125" />
  </a>
</div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src={profile}
            alt="Mohammed Jishad"
            className="w-64 h-64 md:w-[380px] md:h-[380px] rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_60px_#06b6d4]"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;