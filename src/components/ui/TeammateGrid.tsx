import React, { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Swiper as SwiperInstance } from 'swiper';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import type { TeamMember } from '../../types/app';
import { useAppState } from '../../context/AppStateContext';
import TiltedCard, { TiltedCardLayer } from './TiltedCard';

interface TeammateGridProps {
  members: TeamMember[];
  currentUserId?: string;
}

export const TeammateGrid: React.FC<TeammateGridProps> = ({ members, currentUserId }) => {
  const { pushToast } = useAppState();
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [flippedMobileId, setFlippedMobileId] = useState<string | null>(null);

  const selfIndex = currentUserId
    ? members.findIndex((member) => member.user_id === currentUserId)
    : -1;
  const initialSlide =
    selfIndex >= 0 ? selfIndex : Math.min(2, Math.max(0, members.length - 1));
  const [activeIndex, setActiveIndex] = useState<number>(initialSlide);

  const handleCopy = async (
    event: React.MouseEvent<HTMLButtonElement>,
    value: string,
    key: string,
    label: string
  ) => {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      pushToast(`Đã sao chép ${label}.`, 'success');
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      pushToast(`Không thể sao chép tự động ${label}.`, 'warning');
    }
  };

  const handleMobileCardActivate = (member: TeamMember, index: number) => {
    if (index !== activeIndex) {
      swiperRef.current?.slideTo(index);
      return;
    }
    setFlippedMobileId((prev) => (prev === member.user_id ? null : member.user_id));
  };

  const renderFrontText = (member: TeamMember, orderTitle: string, isSelf: boolean) => (
    <div className="flex h-full w-full flex-col justify-end p-5 text-left text-[#071936]">
      <h3
        className={`font-display text-6xl font-extrabold leading-none tracking-[-0.04em] select-none ${
          isSelf ? 'text-[#0b7a68]' : 'text-[#071936]'
        }`}
      >
        {orderTitle}
      </h3>
      <p className="mt-2 font-display text-lg font-bold leading-snug text-[#071936]">
        {member.full_name}
      </p>
    </div>
  );

  const renderBackFace = (
    member: TeamMember,
    emailKey: string,
    phoneKey: string,
    orderTitle: string
  ) => (
    <div className="relative z-10 flex h-full w-full flex-col justify-between bg-[linear-gradient(160deg,#ffffff_0%,#eef4f9_100%)] p-5 text-[#071936]">
      <div>
        <h3 className="font-display text-3xl font-extrabold leading-none tracking-[-0.03em] text-[#0b7a68]">
          {orderTitle}
        </h3>
        <p className="mt-2 font-display text-base font-bold leading-snug text-[#071936]">
          {member.full_name}
        </p>
      </div>

      <div className="space-y-2 text-xs">
        <button
          type="button"
          onClick={(e) => handleCopy(e, member.email, emailKey, 'email đồng đội')}
          className="flex min-h-[38px] w-full items-center justify-between gap-2 rounded-[var(--radius-control)] border border-[#0f2a4a]/12 bg-white px-3 py-2 text-left text-[#1d3557] transition-colors hover:border-[#0b7a68] hover:text-[#0b7a68] cursor-pointer"
          title={`Sao chép email ${member.email}`}
        >
          <span className="truncate">{member.email}</span>
          {copiedKey === emailKey ? (
            <Check size={14} strokeWidth={2} aria-hidden="true" className="shrink-0 text-[#0b7a68]" />
          ) : (
            <Copy size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 opacity-65" />
          )}
        </button>

        <button
          type="button"
          onClick={(e) => handleCopy(e, member.phone, phoneKey, 'SĐT đồng đội')}
          className="flex min-h-[38px] w-full items-center justify-between gap-2 rounded-[var(--radius-control)] border border-[#0f2a4a]/12 bg-white px-3 py-2 text-left font-mono-tabular text-[#1d3557] transition-colors hover:border-[#0b7a68] hover:text-[#0b7a68] cursor-pointer"
          title={`Sao chép SĐT ${member.phone}`}
        >
          <span className="truncate">{member.phone}</span>
          {copiedKey === phoneKey ? (
            <Check size={14} strokeWidth={2} aria-hidden="true" className="shrink-0 text-[#0b7a68]" />
          ) : (
            <Copy size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 opacity-65" />
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile: Swiper Coverflow Carousel defaulting to 3rd card ("bạn") */}
      <div className="-mx-4 overflow-hidden sm:hidden">
        <Swiper
          effect="coverflow"
          grabCursor
          slidesPerView="auto"
          centeredSlides
          initialSlide={initialSlide}
          spaceBetween={0}
          coverflowEffect={{
            rotate: 40,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{ clickable: true }}
          onSwiper={(instance) => {
            swiperRef.current = instance;
            setActiveIndex(instance.activeIndex);
          }}
          onSlideChange={(instance) => {
            setActiveIndex(instance.activeIndex);
            setFlippedMobileId(null);
          }}
          modules={[EffectCoverflow, Pagination]}
          className="teammate-swiper"
        >
          {members.map((member, index) => {
            const isSelf = currentUserId === member.user_id;
            const emailKey = `${member.user_id}-m-email`;
            const phoneKey = `${member.user_id}-m-phone`;
            const orderTitle = `0${member.member_order}`;
            const isFlipped = flippedMobileId === member.user_id;

            return (
              <SwiperSlide key={member.user_id}>
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`${orderTitle} ${member.full_name}`}
                  aria-pressed={isFlipped}
                  data-flipped={isFlipped ? 'true' : 'false'}
                  onClick={() => handleMobileCardActivate(member, index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleMobileCardActivate(member, index);
                    }
                  }}
                  className="teammate-flip h-full w-full cursor-pointer select-none"
                >
                  <div className="teammate-flip__inner">
                    <div
                      className={`teammate-flip__face border shadow-[0_18px_40px_-20px_rgba(2,10,28,0.62)] ${
                        isSelf
                          ? 'border-[#0b7a68]/45 bg-[linear-gradient(155deg,#ffffff_0%,#e6f7f3_58%,#d4efe8_100%)]'
                          : 'border-white/75 bg-[linear-gradient(155deg,#ffffff_0%,#f1f6fa_58%,#e3edf5_100%)]'
                      }`}
                    >
                      {renderFrontText(member, orderTitle, isSelf)}
                    </div>

                    <div className="teammate-flip__face teammate-flip__back border border-white/80 shadow-[0_18px_40px_-20px_rgba(2,10,28,0.62)]">
                      {renderBackFace(member, emailKey, phoneKey, orderTitle)}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* Tablet & Desktop: TiltedCard 3D 5-column Grid */}
      <div className="hidden sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
        {members.map((member) => {
          const isSelf = currentUserId === member.user_id;
          const emailKey = `${member.user_id}-email`;
          const phoneKey = `${member.user_id}-phone`;
          const orderTitle = `0${member.member_order}`;

          return (
            <TiltedCard
              key={member.user_id}
              altText={member.full_name}
              captionText={member.full_name}
              containerHeight="268px"
              containerWidth="100%"
              imageHeight="268px"
              imageWidth="100%"
              rotateAmplitude={12}
              scaleOnHover={1.05}
              glare={0.5}
              shadow={0.45}
              radius={15}
              style={
                {
                  '--tc-rim-color': isSelf
                    ? 'rgba(11, 122, 104, 0.42)'
                    : 'rgba(15, 42, 74, 0.14)',
                  '--tc-rim-light': 'rgba(255, 255, 255, 0.9)',
                  '--tc-shadow-color': 'rgba(2, 10, 28, 0.35)',
                } as React.CSSProperties
              }
              backContent={renderBackFace(member, emailKey, phoneKey, orderTitle)}
            >
              <div
                className={`absolute inset-0 ${
                  isSelf
                    ? 'bg-[linear-gradient(155deg,#ffffff_0%,#e6f7f3_58%,#d4efe8_100%)]'
                    : 'bg-[linear-gradient(155deg,#ffffff_0%,#f1f6fa_58%,#e3edf5_100%)]'
                }`}
              />
              <TiltedCardLayer depth={30}>
                {renderFrontText(member, orderTitle, isSelf)}
              </TiltedCardLayer>
            </TiltedCard>
          );
        })}
      </div>
    </>
  );
};
