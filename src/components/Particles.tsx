import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";


function ParticleBackground() {


  const particlesInit = async (engine: any) => {
    await loadFull(engine);
  };


  return (

    <Particles

      init={particlesInit}

      className="
      absolute
      inset-0
      -z-10
      "

      options={{

        background: {
          color: {
            value: "#050816"
          }
        },


        fpsLimit: 60,


        particles: {

          number: {
            value: 60
          },


          color: {
            value: "#06b6d4"
          },


          links: {

            enable: true,

            color: "#06b6d4",

            distance: 150

          },


          move: {

            enable: true,

            speed: 1

          },


          size: {

            value: {
              min: 1,
              max: 3
            }

          }

        },


        detectRetina: true

      }}

    />

  );

}


export default ParticleBackground;