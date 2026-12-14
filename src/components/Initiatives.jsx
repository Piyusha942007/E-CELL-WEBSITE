import React from 'react';
import { ArrowRight, Sparkles, FileText, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';

const Initiatives = () => {
  const publicUrl = import.meta.env.BASE_URL;

  const legacyEvents = [
    {
      title: "UDBHAV '26",
      date: 'SEPT 29, 2026',
      image: `${publicUrl}udbhav/udbhav26-banner.png`,
      alt: "Udbhav 2026 Banner",
      imageBg: 'bg-slate-900',
      description: (
        <>
          The premier innovation challenge where student teams turned startup ideas into working prototypes and pitched across 2 competitive rounds for a{' '}
          <span className="text-white font-semibold">₹16,000 prize pool</span>.
        </>
      ),
      link: '/udbhav-2026',
    },
    {
      title: "UDBHAV '25",
      date: 'OCT 1, 2025',
      image: `${publicUrl}udbhav/udbhav-poster.jpg`,
      alt: "Udbhav 2025 Poster",
      imageBg: 'bg-gray-900',
      description: (
        <>
          The flagship Entrepreneurship Development event by PCCOER E-Cell that brought together{' '}
          <span className="text-white font-semibold">120+ students</span> and{' '}
          <span className="text-white font-semibold">30 shortlisted teams</span> to develop innovative solutions for real-world problems.
        </>
      ),
      link: '/udbhav',
    },
  ];

  return (
    <section id="initiatives" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION 1: OUR LEGACY */}
        <FadeIn>
          <div className="mb-12 text-center">
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">
              Phase 0 : Archive
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary mt-2 tracking-tight">
              Our Legacy
            </h2>
          </div>
        </FadeIn>

        <div className="flex flex-col items-center gap-10 mb-12">
          {legacyEvents.map((event, idx) => (
            <FadeIn key={event.title} delay={idx * 0.15} className="w-full flex justify-center">
              <div className="max-w-5xl w-full bg-primary rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                {/* Top: Full-Width Banner */}
                <div className={`w-full ${event.imageBg}`}>
                  <img
                    src={event.image}
                    alt={event.alt}
                    className="w-full h-auto block"
                  />
                </div>

                {/* Bottom: Content & CTA */}
                <div className="p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
                        {event.title}
                      </h3>
                      <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        {event.date}
                      </span>
                    </div>
                    <p className="text-blue-100 text-sm md:text-base leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <Link
                    to={event.link}
                    className="inline-flex items-center justify-between md:w-auto min-w-[190px] p-1 pl-6 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all group flex-shrink-0"
                  >
                    <span className="text-sm font-bold text-white uppercase tracking-wider mr-4">
                      Know More
                    </span>
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* BHAU VISIT EVENT CARD (Opens dedicated BAHU detail page) */}
        <FadeIn delay={0.1}>
          <div className="max-w-5xl mx-auto mb-24">
            <Link
              to="/bahu-visit"
              className="group block bg-surface rounded-3xl p-8 md:p-10 border border-gray-100 shadow-lg hover:shadow-2xl hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    <FileText className="w-7 h-7" />
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-accent text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                      <span>Incubation Visit • Event Archive</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-primary group-hover:text-accent transition-colors leading-snug mb-3">
                      1 Day Visit to Ignited Innovators of India and Incubation, BHAU’s COEP Technological University, Pune
                    </h3>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs md:text-sm text-secondary">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-accent" />
                        25/03/2026
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-accent" />
                        BHAU’S Institute, COEP Technological University, Pune
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-primary text-white font-bold text-sm group-hover:bg-accent transition-colors shadow-md">
                    <span>Know More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </FadeIn>

        {/* SECTION 2: FUTURE FRONTIERS */}
        <FadeIn>
          <div className="mb-12 text-center md:text-left">
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">
              What's Next
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">
              Future Frontiers
            </h2>
            <p className="text-secondary mt-2 max-w-2xl">
              Upcoming opportunities designed to accelerate your startup journey.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="max-w-4xl mx-auto bg-surface rounded-3xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-accent text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>In Preparation</span>
              </div>
              <h4 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-2">
                New Initiatives Coming Soon
              </h4>
              <p className="text-secondary text-sm md:text-base leading-relaxed max-w-xl">
                We are preparing upcoming startup programs, workshops, and incubation opportunities at PCCOER E-Cell.
              </p>
            </div>
            <Link
              to="/coming-soon"
              className="inline-flex items-center px-6 py-3.5 bg-accent text-white font-bold text-sm rounded-full hover:bg-blue-600 transition-all shadow-md hover:shadow-lg flex-shrink-0 group"
            >
              <span>Explore Preview</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Initiatives;
