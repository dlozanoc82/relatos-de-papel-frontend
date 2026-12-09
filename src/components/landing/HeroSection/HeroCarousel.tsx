import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  A11y,
  Autoplay,
  Navigation,
  Pagination,
  Keyboard,
} from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { HERO_SLIDES } from "../../../constants/landing";
import { HeroBanner } from "./HeroBanner";

export function HeroCarousel() {
  const swiperRef = useRef<SwiperInstance | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section
      className="hero-section"
      aria-label="Campañas destacadas"
      aria-roledescription="carrusel"
    >
      <h1 className="sr-only">Relatos de Papel, tu librería online</h1>

      <Swiper
        modules={[A11y, Autoplay, Navigation, Pagination, Keyboard]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onAutoplayStart={() => setIsPlaying(true)}
        onAutoplayStop={() => setIsPlaying(false)}
        slidesPerView={1}
        spaceBetween={0}
        speed={600}
        loop
        navigation
        allowTouchMove={false}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
          waitForTransition: false,
        }}
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        a11y={{
          prevSlideMessage: "Campaña anterior",
          nextSlideMessage: "Campaña siguiente",
          paginationBulletMessage: "Ir a la campaña {{index}}",
        }}
        className="hero-carousel"
      >
        {HERO_SLIDES.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <HeroBanner slide={slide} isPriority={index === 0} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
