import { useEffect } from 'react';

interface HeroProps {
  onViewWork: () => void;
  onContact: () => void;
}

export default function Hero({ onViewWork, onContact }: HeroProps) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.fade-up'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-navy-600/40 blur-3xl" />
        <div className="absolute top-1/2 -left-32 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-grid opacity-[0.35]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-28 pb-24 sm:pt-36 sm:pb-32">
        <div className="flex flex-col items-center text-center">
          <div className="fade-up group relative">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-teal-400/50 to-navy-400/50 opacity-60 blur-md transition-opacity duration-500 group-hover:opacity-90" />
            <img
              src="/images/alaa-osama.svg"
              alt="Professional photo placeholder for Alaa Osama"
              className="relative h-32 w-32 rounded-full object-cover ring-4 ring-white/20 shadow-2xl sm:h-40 sm:w-40"
            />
          </div>

          <p className="fade-up mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-teal-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
            </span>
            Available for data analysis opportunities
          </p>

          <h1 className="fade-up mt-6 text-4xl font-bold tracking-tight sm:text-6xl" style={{ transitionDelay: '80ms' }}>
            Alaa <span className="text-teal-300">Osama</span>
          </h1>
          <p className="fade-up mt-4 text-xl font-medium text-navy-100 sm:text-2xl" style={{ transitionDelay: '160ms' }}>
            Data Analyst
          </p>
          <p className="fade-up mt-3 text-lg italic text-navy-200/80" style={{ transitionDelay: '240ms' }}>
            “From raw data to insights”
          </p>

          <p className="fade-up mt-6 max-w-2xl text-base leading-relaxed text-navy-200 sm:text-lg" style={{ transitionDelay: '320ms' }}>
            I turn raw data into clear, actionable insights — from cleaning and
            exploration to dashboards and reports that drive decisions.
          </p>

          <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-4" style={{ transitionDelay: '400ms' }}>
            <button
              onClick={onViewWork}
              className="rounded-lg bg-teal-400 px-6 py-3 font-semibold text-navy-950 shadow-lg shadow-teal-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-300 hover:shadow-xl hover:shadow-teal-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              View My Work
            </button>
            <button
              onClick={onContact}
              className="rounded-lg border border-white/25 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Get in Touch
            </button>
          </div>

          <div className="fade-up mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-navy-300" style={{ transitionDelay: '480ms' }}>
            <span>SQL</span>
            <span className="hidden sm:inline text-navy-700">•</span>
            <span>Python</span>
            <span className="hidden sm:inline text-navy-700">•</span>
            <span>Excel</span>
            <span className="hidden sm:inline text-navy-700">•</span>
            <span>Power BI</span>
            <span className="hidden sm:inline text-navy-700">•</span>
            <span>EDA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
