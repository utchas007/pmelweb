import { useEffect, useState } from 'react';
import { carouselSlides } from '../data';
import { useReveal } from '../hooks/useReveal';

export function AudienceCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reveal = useReveal();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % carouselSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: y * -4, ry: x * 5 });
  };

  const slide = carouselSlides[activeSlide];

  return (
    <section ref={reveal.ref} className={`reveal ${reveal.visible ? 'show' : ''} mt-8`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-3 md:px-5">
        <div className="flex flex-wrap gap-2">
          {carouselSlides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${activeSlide === index ? 'bg-slate-900 text-white shadow-sm' : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'}`}
            >
              {item.title}
            </button>
          ))}
        </div>
        <p className="text-sm font-semibold text-slate-600">
          Slide {activeSlide + 1} of {carouselSlides.length}
        </p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm md:p-5">
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          className={`relative min-h-[20rem] overflow-hidden rounded-2xl bg-gradient-to-r ${slide.gradient} px-8 py-14 text-white shadow-xl transition-all duration-500 md:min-h-[24rem] md:px-12 md:py-16`}
          style={{
            transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 120ms ease-out',
          }}
        >
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_right,rgba(255,255,255,0.22),transparent_60%)]" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">AI Solutions by Sector</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{slide.title}</h2>
          <p className="mt-2 text-base font-semibold text-white/90">{slide.subtitle}</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/85 md:text-base">{slide.body}</p>
        </div>
      </div>
    </section>
  );
}
