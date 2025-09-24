//Links
import Links from "next/link";

// data
const workSlides = {
  slides: [
    {
      images: [
        {
          title: "Conversor de Moedas",
          path: "/conversor-de-moedas.png",
          url: "https://conversor-de-moedas-rho-one.vercel.app/",
        },
        {
          title: "Barra Dinamica",
          path: "/barra-dinamica.png",
          url: "https://barra-din-mica.vercel.app/",
        },
        {
          title: "Chatbot com Gemini API",
          path: "/chatbot.png",
          url: "https://chatbot-com-google-gemini-api.vercel.app/",
        },
        {
          title: "Gerador de Senhas",
          path: "/gerador-de-senha.png",
          url: "https://pass-generator-eight-peach.vercel.app/",
        },
      ],
    },
    {
      images: [
        {
          title: "Contador de Informações",
          path: "/contador-de-informações.app.png",
          url: "https://contador-de-informa-es-de-site.vercel.app/",
        },
        {
          title: "Contador Simples",
          path: "/contador-simples.png",
          url: "https://contador-two-silk.vercel.app/",
        },
        {
          title: "Gerador de Cores Gradiente",
          path: "/gerador-de-cores.png",
          url: "https://gerador-de-cores-gradientes.vercel.app/",
        },
        {
          title: "Card Slider",
          path: "/card-slider.png",
          url: "https://card-slider-kappa.vercel.app/",
        },
      ],
    },
  ],
};

// import swiper react components
import { Swiper, SwiperSlide } from "swiper/react";

//import swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

// import required moddules
import { Pagination } from "swiper";

//icons
import { BsArrowRight } from "react-icons/bs";

//next image
import Image from "next/image";

const WorkSlider = () => {
  return (
    <Swiper
      spaceBetween={10}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className="h-[280px] sm:h-[430px]"
    >
      {workSlides.slides.map((slide, index) => {
        return (
          <SwiperSlide key={index}>
            <div className="grid grid-cols-2 grid-rows-2 gap-4 cursor-pointer">
              {slide.images.map((image, index) => {
                return (
                  <div
                    className="relative rounded-lg overflow-hidden flex items-center justify-center group"
                    key={index}
                  >
                    <div className="flex items-center justify-center relative overflow-hidden group">
                      {/* image */}
                      <Links
                        href={image.url}
                        target="_blank"
                        className="hover:text-accent transition-all duration-300"
                      >
                        <Image
                          src={image.path}
                          width={500}
                          height={300}
                          alt={image.title}
                          style={{ borderRadius: "5px" }}
                          className="w-full h-auto"
                        />

                        {/* overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#e838cc] to-[#4a22bd] opacity-0 group-hover:opacity-80 transition-all duration-700"></div>
                      </Links>
                      {/* title */}
                      <div className="absolute bottom-0 translate-y-full group-hover:-translate-y-10 group-hover:xl-translate-y-20 transition-all duration-300">
                        <div className="flex items-center gap-x-2 text-[13px] tracking [0.2em]">
                          {/* title part 1 */}
                          <div className="delay-100">LIVE</div>
                          {/* title part 2 */}
                          <div className="translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                            PROJECT
                          </div>
                          {/* icon */}
                          <div className="text-xl translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-200">
                            <BsArrowRight />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default WorkSlider;
