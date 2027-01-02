import React, { useRef, useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { YHR_ACTIVITIES } from '../../content/siteContent';

interface ActivityItem {
  id: string;
  imageSrc: string;
  title: string;
  year: string;
}

const ActivityCardFace: React.FC<{ item: ActivityItem }> = ({ item }) => (
  <div className="flex w-full flex-col items-center">
    <div className="aspect-[4/5] w-full overflow-hidden rounded-[15px] bg-[#041026] shadow-[0_18px_40px_-20px_rgba(2,10,28,0.72)]">
      <img
        src={item.imageSrc}
        alt={`${item.title} — ${item.year}`}
        loading="lazy"
        draggable={false}
        className="h-full w-full object-cover object-center select-none"
      />
    </div>
    <div className="mt-3 flex flex-col items-center px-1 text-center">
      <h3 className="font-display text-sm font-extrabold leading-snug tracking-tight text-[var(--text-primary)] sm:text-base">
        {item.title}
      </h3>
      <p className="mt-0.5 font-mono-tabular text-[11px] font-medium tracking-[0.12em] text-[var(--text-secondary)]">
        {item.year}
      </p>
    </div>
  </div>
);

export const YhrActivitiesShowcase: React.FC = () => {
  const items = YHR_ACTIVITIES.items;
  const swiperRef = useRef<SwiperInstance | null>(null);
  const c2cIndex = Math.max(0, items.findIndex((item) => item.id === 'yhr-c2c'));
  const [activeIndex, setActiveIndex] = useState<number>(c2cIndex);

  const handleMobileSelect = (index: number) => {
    if (index !== activeIndex) {
      swiperRef.current?.slideTo(index);
    }
  };

  return (
    <section
      aria-label={YHR_ACTIVITIES.heading}
      className="w-full overflow-x-clip pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="mx-auto mb-8 max-w-7xl px-4 text-center sm:mb-10 sm:px-6 lg:px-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
          {YHR_ACTIVITIES.heading}
        </h2>
      </div>

      {/* Mobile: Swiper 3D EffectCoverflow centered initially on C2C */}
      <div className="w-full overflow-hidden md:hidden">
        <Swiper
          effect="coverflow"
          grabCursor
          slidesPerView="auto"
          centeredSlides
          initialSlide={c2cIndex}
          spaceBetween={0}
          coverflowEffect={{
            rotate: 36,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
          }}
          pagination={{ clickable: true }}
          onSwiper={(instance) => {
            swiperRef.current = instance;
            setActiveIndex(instance.activeIndex);
          }}
          onSlideChange={(instance) => {
            setActiveIndex(instance.activeIndex);
          }}
          modules={[EffectCoverflow, Pagination]}
          className="yhr-activity-swiper"
        >
          {items.map((item, index) => (
            <SwiperSlide key={item.id}>
              <div
                role="group"
                aria-label={`${item.title} — ${item.year}`}
                onClick={() => handleMobileSelect(index)}
                className="w-full cursor-pointer select-none"
              >
                <ActivityCardFace item={item} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Tablet & Desktop: Infinite smooth horizontal marquee loop starting centered on C2C */}
      <div
        className="yhr-marquee-viewport hidden w-full overflow-hidden py-2 md:block"
        style={{ ['--yhr-center-idx' as string]: c2cIndex }}
      >
        <div className="yhr-marquee-anchor">
          <div className="yhr-marquee-track flex w-max">
            {[0, 1, 2].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx !== 0}
                className="yhr-marquee-set flex shrink-0 items-start"
              >
                {items.map((item) => (
                  <article key={`${dupIdx}-${item.id}`} className="yhr-marquee-card shrink-0">
                    <ActivityCardFace item={item} />
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
