import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Rocket,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FadeIn from '../components/FadeIn';
import GalleryLightbox from '../components/GalleryLightbox';
import { getAchievementBySlug } from '../data/achievements';

const statIcons = {
  rocket: { Icon: Rocket, color: 'text-blue-400' },
  users: { Icon: Users, color: 'text-emerald-400' },
  award: { Icon: Award, color: 'text-yellow-400' },
  pin: { Icon: MapPin, color: 'text-red-400' },
  trophy: { Icon: Trophy, color: 'text-yellow-400' },
  star: { Icon: Star, color: 'text-blue-400' },
  check: { Icon: CheckCircle2, color: 'text-emerald-400' },
};

const AchievementDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const achievement = getAchievementBySlug(slug);
  const [lightboxImage, setLightboxImage] = useState(null);

  const handleBackToAchievements = () => {
    navigate('/');
    setTimeout(() => {
      const section = document.getElementById('achievements');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  if (!achievement) {
    return (
      <div className="bg-white min-h-screen font-sans text-secondary flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center pt-28 pb-20 px-4">
          <div className="text-center max-w-md bg-surface rounded-3xl p-10 border border-gray-100 shadow-lg">
            <Award className="w-12 h-12 text-accent mx-auto mb-4" />
            <h1 className="text-2xl font-heading font-bold text-primary mb-3">
              Achievement Not Found
            </h1>
            <p className="text-secondary text-sm mb-6">
              The achievement you are looking for could not be found.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-accent transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const isMosaicX = achievement.slug === 'mosaicx-tech';

  return (
    <div className="bg-white min-h-screen font-sans text-secondary flex flex-col">
      <Navbar />

      {/* HERO HEADER */}
      <div className="relative w-full bg-primary pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <Link
              to="/"
              className="inline-flex items-center text-blue-200 hover:text-white transition-colors border border-white/20 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm text-sm font-medium hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Link>
            <button
              type="button"
              onClick={handleBackToAchievements}
              className="inline-flex items-center text-white/80 hover:text-white transition-colors px-3 py-1.5 text-sm font-medium"
            >
              Featured Achievements
            </button>
          </div>

          <FadeIn>
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-block bg-blue-900/50 border border-blue-500/30 text-blue-200 font-bold text-xs md:text-sm px-4 py-1.5 rounded-full uppercase tracking-[0.15em] mb-5 backdrop-blur-md">
                {achievement.badge}
              </div>

              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight leading-tight">
                {achievement.title}
              </h1>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8">
                {achievement.stats.map((stat) => {
                  const { Icon, color } = statIcons[stat.icon] || statIcons.award;
                  return (
                    <div
                      key={stat.label}
                      className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl"
                    >
                      <Icon className={`w-6 h-6 ${color} mx-auto mb-1.5`} />
                      <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-[11px] text-blue-200 uppercase font-semibold tracking-wide">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* PHOTOGRAPHS & FULL OVERVIEW */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isMosaicX ? (
            <>
              {/* Prominent Dual Gallery for MosaicX Tech */}
              <FadeIn>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 items-stretch">
                  {achievement.images.map((img) => (
                    <div
                      key={img.src}
                      className="flex flex-col rounded-3xl overflow-hidden border border-gray-100 shadow-lg bg-white lg:col-span-6"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxImage(img)}
                        className="relative h-80 sm:h-[420px] w-full bg-slate-900 overflow-hidden flex items-center justify-center cursor-zoom-in group focus:outline-none"
                        aria-label={`View full photograph: ${img.alt}`}
                      >
                        <img
                          src={img.src}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
                        />
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="relative z-10 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                        />
                        <div className="absolute inset-0 z-20 bg-primary/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="bg-white/95 text-primary p-3 rounded-full shadow-lg">
                            <ArrowRight className="w-5 h-5" />
                          </span>
                        </div>
                      </button>
                      <p className="px-5 py-3.5 text-xs sm:text-sm text-secondary bg-surface border-t border-gray-100">
                        <strong className="text-primary">{img.label}:</strong> {img.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* Overview & Highlights */}
              <FadeIn delay={0.1}>
                <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
                  <div className="lg:col-span-7 space-y-5">
                    <span className="text-accent font-semibold tracking-wider uppercase text-xs">
                      Achievement Overview
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                      Representing PCCOE&amp;R on the Startup Stage
                    </h2>
                    {achievement.fullDescription.map((paragraph, i) => (
                      <p key={i} className="text-secondary text-base sm:text-lg leading-relaxed">
                        {paragraph}
                      </p>
                    ))}

                    {/* Startup Ideas Presented */}
                    <div className="pt-4">
                      <h3 className="text-lg font-heading font-bold text-primary mb-4 flex items-center gap-2">
                        <Rocket className="w-5 h-5 text-accent" />
                        Startup Ideas Presented
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3.5">
                        {achievement.startupIdeas.map((idea) => (
                          <div
                            key={idea.name}
                            className="bg-surface rounded-2xl p-4 border border-gray-100 flex items-center justify-between gap-3"
                          >
                            <span className="font-bold text-primary text-sm sm:text-base">
                              {idea.name}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-accent px-2.5 py-1 rounded-full flex-shrink-0">
                              {idea.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-surface rounded-3xl p-7 border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-heading font-bold text-primary mb-5 flex items-center gap-2.5">
                      <Award className="w-6 h-6 text-accent" />
                      Achievement Highlights
                    </h3>
                    <ul className="space-y-4">
                      {achievement.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-secondary text-sm sm:text-[15px] leading-relaxed font-medium">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 pt-4 border-t border-gray-200/80 text-xs text-secondary/80 italic">
                      Note: {achievement.disclaimerNote}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </>
          ) : (
            /* Sakshi Patil Layout: Prominent IIT Bombay photo + full details */
            <FadeIn>
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5">
                  <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-xl bg-white">
                    <button
                      type="button"
                      onClick={() => setLightboxImage(achievement.images[0])}
                      className="relative h-[420px] sm:h-[520px] w-full bg-slate-900 overflow-hidden flex items-center justify-center cursor-zoom-in group focus:outline-none"
                      aria-label={`View full photograph: ${achievement.images[0].alt}`}
                    >
                      <img
                        src={achievement.images[0].src}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
                      />
                      <img
                        src={achievement.images[0].src}
                        alt={achievement.images[0].alt}
                        className="relative z-10 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </button>
                    <p className="px-5 py-3.5 text-xs sm:text-sm text-secondary bg-surface border-t border-gray-100">
                      {achievement.images[0].caption}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-accent font-semibold tracking-wider uppercase text-xs">
                      Achievement Overview
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary mt-1 mb-4">
                      E-Summit 2026 Campus Ambassador Recognition
                    </h2>
                    <div className="space-y-4">
                      {achievement.fullDescription.map((paragraph, i) => (
                        <p key={i} className="text-secondary text-base sm:text-lg leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Key Details Card */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-surface rounded-2xl p-4 border border-gray-100 flex items-start gap-3">
                      <GraduationCap className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Student &amp; Division
                        </p>
                        <p className="font-bold text-primary text-sm">
                          {achievement.recognitionDetails.student}
                        </p>
                        <p className="text-xs text-secondary">
                          {achievement.recognitionDetails.classDiv} • {achievement.recognitionDetails.department}
                        </p>
                      </div>
                    </div>

                    <div className="bg-surface rounded-2xl p-4 border border-gray-100 flex items-start gap-3">
                      <BookOpen className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Special Book Presentation
                        </p>
                        <p className="font-bold text-primary text-sm">
                          {achievement.recognitionDetails.bookPresenter}
                        </p>
                        <p className="text-xs text-secondary">
                          {achievement.recognitionDetails.presenterBio}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Checklist */}
                  <div className="bg-surface rounded-3xl p-7 border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-heading font-bold text-primary mb-5 flex items-center gap-2.5">
                      <Trophy className="w-6 h-6 text-accent" />
                      Achievement Highlights
                    </h3>
                    <ul className="space-y-4">
                      {achievement.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-secondary text-sm sm:text-[15px] leading-relaxed font-medium">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* MOSAICX TEAM & FACULTY LEADERSHIP SECTIONS */}
      {isMosaicX && (
        <section className="py-16 md:py-20 bg-surface border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Founders & Co-founders */}
            <FadeIn>
              <div className="mb-6">
                <span className="text-accent font-semibold tracking-wider uppercase text-xs">
                  Founding Team
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary mt-1">
                  Founders and Co-founders – SY COMP
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {achievement.founders.map((member) => (
                  <div
                    key={member.no}
                    className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
                  >
                    <span className="w-9 h-9 rounded-xl bg-accent/10 text-accent font-heading font-bold text-sm flex items-center justify-center flex-shrink-0">
                      {String(member.no).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-bold text-primary text-base">{member.name}</h3>
                      <p className="text-accent text-xs font-semibold mt-0.5">{member.role}</p>
                      <p className="text-secondary text-xs mt-1">{member.yearDept}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* All Team Members (5–15) */}
            <FadeIn delay={0.1}>
              <div className="mb-6">
                <span className="text-accent font-semibold tracking-wider uppercase text-xs">
                  Cross-Departmental Contributors
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary mt-1">
                  Team Members
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievement.teamMembers.map((member) => (
                  <div
                    key={member.no}
                    className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-lg bg-surface border border-gray-200 text-primary font-bold text-xs flex items-center justify-center flex-shrink-0">
                        {String(member.no).padStart(2, '0')}
                      </span>
                      <span className="font-bold text-primary text-sm sm:text-base">
                        {member.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold bg-blue-50 text-accent px-2.5 py-1 rounded-full flex-shrink-0">
                      {member.yearDept}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Faculty & Department Leadership */}
            <FadeIn delay={0.15}>
              <div className="mb-6">
                <span className="text-accent font-semibold tracking-wider uppercase text-xs">
                  Guidance &amp; Support
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary mt-1">
                  Faculty and Department Leadership
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {achievement.facultyLeadership.map((leader) => (
                  <div
                    key={leader.name}
                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary text-base">{leader.name}</h3>
                      <p className="text-secondary text-sm mt-1 leading-snug">{leader.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* RETURN CTA */}
      <div className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleBackToAchievements}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-bold text-sm hover:bg-accent transition-all shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Featured Achievements
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gray-200 text-primary font-bold text-sm hover:border-accent hover:text-accent transition-all"
          >
            Return to Homepage
          </Link>
        </div>
      </div>

      <GalleryLightbox
        imageSrc={lightboxImage?.src}
        alt={lightboxImage?.alt || achievement.title}
        caption={lightboxImage?.caption}
        onClose={() => setLightboxImage(null)}
      />

      <Footer />
    </div>
  );
};

export default AchievementDetailPage;
