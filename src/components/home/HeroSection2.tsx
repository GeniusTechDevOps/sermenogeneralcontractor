import { motion } from 'framer-motion';
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import type { RootObject, SectionsHomeAbout } from "../../interfaces/dbData";
import ButtonContent from "../buttons/Buttons";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from "react";
import LazyImage from '../global/LazyImage';




interface HeroSection2Props {
  data: RootObject;
  slidesPerView?: number;
}

const HeroSection2: React.FC<HeroSection2Props> = ({ data }) => {

  const dataBlocks = data?.sectionsHomeAbout.filter(
    (section: SectionsHomeAbout) => section.section === "blocks",
  );

  useEffect(() => {
    AOS.init({
      duration: 1000, // Duración de las animaciones
      easing: 'ease-in-out', // Efecto de transición
    });
  }, []);

  const [isVisible, setIsVisible] = useState(false);





  return (
    <div className="flex flex-col md:flex-row w-full relative md:px-0 h-auto md:h-auto  overflow-hidden">
      <div className="w-full h-auto relative">
        <div className="w-1/4 h-full bg-[#ffffff] z-10 absolute left-0 top-0">
          <div className="bg-[url(/assets/img/dots.png)] w-full h-full bg-cover opacity-30 bg-bottom"></div>
        </div>
        <div className="w-[94%] md:w-[86%] h-auto pt-[20px] md:pt-[140px] ml-auto relative z-10">
          <div className="w-full h-auto md:h-[85vh] relative flex justify-start items-center ">
            
            <LazyImage
            alt='Hero Image Preview'
            src={dataBlocks[0].additionalImages[0]}
            height={600}
            className="w-full h-full absolute left-0 top-0 z-10 rounded-l-3xl object-cover"
            imgLoading="lazy"
            priority={true}
            />
            <div className="w-full h-full absolute left-0 top-0 bg-gradient-to-r from-black/60 to-transparent  z-10 rounded-l-3xl"></div>
            <div className="w-full md:w-3/5 h-4/5 text-white py-10 md:py-0 pl-5 md:pl-10 pr-5 md:pr-28 relative z-10 flex flex-col justify-center items-start gap-y-5">
              <h1 className="text-3xl md:text-5xl capitalize font-black">{dataBlocks[0].title}</h1>
              <p className=" text-base text-white">{dataBlocks[0].text}</p>
              <ButtonContent />
            </div>
            <div className="w-2/5 relative h-4/5 z-10 hidden md:block" >
              <div className=" absolute top-20 left-12">
                <button
                  onMouseEnter={() => setIsVisible(true)}
                  onMouseLeave={() => setIsVisible(false)}
                  type="button"
                  aria-label='Best Services'
                  className="mb-2 md:mb-0 text-white bg-secondary hover:bg-primary focus:ring-4 focus:outline-none focus:ring-secondary font-medium rounded-full text-sm px-4 py-3 text-center dark:bg-primary dark:hover:bg-secondary dark:focus:ring-secondary transform transition-all duration-300 hover:scale-110 shadow-lg relative overflow-hidden"
                >
                  <i className="fa-solid fa-plus relative z-10"></i>
                  {/* Animación de ondas expansivas */}
                  <span className="wave-animation absolute inset-0 w-full h-full bg-slate-500 opacity-30 rounded-full animate-wave"></span>
                </button>

                {isVisible && (
                  <div
                    role="tooltip"
                    className="absolute z-10 inline-block px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-lg opacity-90 tooltip dark:bg-gray-700 transform transition-opacity duration-300 animate-fade-in"
                  >
                    Best Services!
                    <div className="tooltip-arrow" data-popper-arrow></div>
                  </div>
                )}
              </div>
              <div className=" absolute bottom-20 left-60">
                <button
                  onMouseEnter={() => setIsVisible(true)}
                  onMouseLeave={() => setIsVisible(false)}
                  type="button"
                  aria-label='Professionalism'
                  className="mb-2 md:mb-0 text-white bg-secondary hover:bg-primary focus:ring-4 focus:outline-none focus:ring-secondary font-medium rounded-full text-sm px-4 py-3 text-center dark:bg-primary dark:hover:bg-secondary dark:focus:ring-secondary transform transition-all duration-300 hover:scale-110 shadow-lg relative overflow-hidden"
                >
                  <i className="fa-solid fa-plus relative z-10"></i>
                  {/* Animación de ondas expansivas */}
                  <span className="wave-animation absolute inset-0 w-full h-full bg-slate-500 opacity-30 rounded-full animate-wave"></span>
                </button>

                {isVisible && (
                  <div
                    role="tooltip"
                    className="absolute z-10 inline-block px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-lg opacity-90 tooltip dark:bg-gray-700 transform transition-opacity duration-300 animate-fade-in"
                  >
                    Professionalism!
                    <div className="tooltip-arrow" data-popper-arrow></div>
                  </div>
                )}
              </div>
              <div className=" absolute top-40 right-24">
                <button
                  onMouseEnter={() => setIsVisible(true)}
                  onMouseLeave={() => setIsVisible(false)}
                  type="button"
                  aria-label='Quality work'
                  className="mb-2 md:mb-0 text-white bg-secondary hover:bg-primary focus:ring-4 focus:outline-none focus:ring-secondary font-medium rounded-full text-sm px-4 py-3 text-center dark:bg-primary dark:hover:bg-secondary dark:focus:ring-secondary transform transition-all duration-300 hover:scale-110 shadow-lg relative overflow-hidden"
                >
                  <i className="fa-solid fa-plus relative z-10"></i>
                  {/* Animación de ondas expansivas */}
                  <span className="wave-animation absolute inset-0 w-full h-full bg-slate-500 opacity-30 rounded-full animate-wave"></span>
                </button>

                {isVisible && (
                  <div
                    role="tooltip"
                    className="absolute z-10 inline-block px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-lg opacity-90 tooltip dark:bg-gray-700 transform transition-opacity duration-300 animate-fade-in"
                  >
                    Quality work!
                    <div className="tooltip-arrow" data-popper-arrow></div>
                  </div>
                )}
              </div>


            </div>
          </div>
        </div>
        <div className='py-0 md:py-10'>
          {
            data.redesSociales.length >= 6 ? (
              <div className="flex flex-wrap justify-center items-center gap-4">
                {/* Mapeo de redesSociales */}
                {data.redesSociales.map((item: any, index: any) => (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md:w-[260px] w-[150px] h-[100px] flex justify-center items-center bg-white transition-all duration-300 ease-in-out transform hover:scale-105 logo-container"
                    key={index}
                    aria-label={item.name}
                  >
                    <img
                      src={item.logo}
                      alt={item.name}
                      style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </a>
                ))}

                {/* Mapeo de directorios */}
                {data.directorios.map((item: any, index: any) => (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md:w-[260px] w-[150px] h-[100px] flex justify-center items-center bg-white transition-all duration-300 ease-in-out transform hover:scale-105 logo-container"
                    key={index} // Asegúrate de que la clave sea única en todo el conjunto de datos
                    aria-label={item.name}
                  >
                    <img
                      src={item.logo}
                      alt={item.name}
                      style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </a>
                ))}
              </div>
            ) : (
              <div className="overflow-hidden relative">
                <motion.div
                  className="flex space-x-2 md:space-x-10"
                  animate={{ x: ['100%', '-10%'] }}
                  transition={{ repeat: Infinity, repeatType: 'loop', duration: 30, ease: 'linear' }}
                >
                  {/* Redes Sociales */}
                  {data.redesSociales.map((item: any, index: any) => (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-[200px] md:w-[260px] min-w-[200px] h-[120px] flex justify-center items-center bg-white transition-all duration-300 ease-in-out transform hover:scale-105"
                      key={`red-${index}`}
                      aria-label={item.name}
                    >
                      <img
                        src={item.logo}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </a>
                  ))}

                  {/* Directorios */}
                  {data.directorios.map((item: any, index: any) => (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-[200px] md:w-[260px] min-w-[200px] h-[120px] flex justify-center items-center bg-white transition-all duration-300 ease-in-out transform hover:scale-105"
                      key={`dir-${index}`}
                      aria-label={item.name}
                    >
                      <img
                        src={item.logo}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </a>
                  ))}
                </motion.div>
              </div>

            )
          }
        </div>
      </div>


    </div>
  );
};

export default HeroSection2;
