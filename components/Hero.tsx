'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const slides = [
  {
    id: 1,
    bgImage: '/hero.png',
    albumArt: '/assets/album_cover_in_this_moment_1764328875672.png',
    title: 'In This Moment',
    artist: 'Hadley Monroe',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    id: 2,
    bgImage: '/hero.png',
    albumArt: '/assets/category_hip_hop_1764328929233.png',
    title: 'Urban Beats',
    artist: 'DJ Flow',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    id: 3,
    bgImage: '/hero.png',
    albumArt: '/assets/category_rock_n_roll_1764329004898.png',
    title: 'Electric Soul',
    artist: 'The Rockers',
    color: 'from-blue-600 to-cyan-600',
  },
];

const Hero = () => {
  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden group relative">
      <Swiper
        modules={[Navigation, Pagination, EffectFade]}
        effect={'fade'}
        speed={800}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        pagination={{
          clickable: true,
          el: '.swiper-pagination-custom',
          bulletClass: 'swiper-pagination-bullet-custom',
          bulletActiveClass: 'swiper-pagination-bullet-active-custom',
          renderBullet: function (index, className) {
            return (
              '<span class="' +
              className +
              ' w-4 h-1 bg-white rounded-full cursor-pointer transition-all duration-300 block"></span>'
            );
          },
        }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative h-full w-full">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={slide.bgImage}
                alt="Hero Background"
                fill
                quality={100}
                unoptimized={true}
                className="object-cover object-top"
                priority={slide.id === 1}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-end pb-12 px-12">
              <div className="flex items-center gap-8">
                {/* Album Art */}
                <div className="w-40 h-40 rounded-lg overflow-hidden shadow-2xl shadow-black/50 relative">
                  <Image
                    src={slide.albumArt}
                    alt={slide.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text Content */}
                <div className="space-y-2">
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                      {slide.title}
                    </h1>
                    <p className="text-gray-300 text-base font-medium mb-2">
                      {slide.artist}
                    </p>
                  </div>

                  <button className="flex items-center gap-3 bg-transparent text-white py-3 rounded-full font-base">
                    <div
                      className={`bg-linear-to-r ${slide.color} rounded-full p-2 flex items-center justify-center`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-white"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                    <span className="text-base">Play Now</span>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Controls */}
      <div className="absolute bottom-8 right-8 flex items-center gap-3 z-20">
        {/* Custom Pagination */}
        <div className="swiper-pagination-custom flex gap-2"></div>

        {/* Custom Arrows */}
        <div className="flex gap-1 text-white">
          <button className="swiper-button-prev-custom p-2 rounded-full hover:text-purple-400 transition-all active:scale-95 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
          </button>
          <button className="swiper-button-next-custom p-2 rounded-full hover:text-purple-400 transition-all active:scale-95 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
