import React, { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';
import GalleryLightbox from './GalleryLightbox';
import { achievements } from '../data/achievements';

const AchievementCard = ({ achievement, delay, onOpenLightbox }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const currentImage = achievement.images[activeImageIndex];
  const hasMultipleImages = achievement.images.length > 1;

  return (
    <FadeIn delay={delay} className="h-full">
      <article className="flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:border-accent/25 transition-all duration-300 group">
        {/* Media Showcase (uniform height for both cards, uncropped with blurred backdrop) */}
        <div className="relative h-80 sm:h-[360px] w-full bg-slate-900 overflow-hidden">
          <button
            type="button"
            onClick={() => onOpenLightbox(currentImage)}
            className="w-full h-full relative flex items-center justify-center cursor-zoom-in focus:outline-none"
            aria-label={`View full photo: ${currentImage.alt}`}
          >
            <img
              src={currentImage.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
            />
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="relative z-10 w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </button>

          {/* Top-left subtle stat badge */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 bg-primary/85 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1.5 rounded-full border border-white/15 shadow-sm">
              <Award className="w-3.5 h-3.5 text-yellow-300" />
              {achievement.metaPill}
            </span>
          </div>

          {/* Bottom interactive photo switcher (for MosaicX Tech's two photos) */}
          {hasMultipleImages && (
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15"
              role="tablist"
              aria-label={`${achievement.title} photos`}
            >
              {achievement.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  role="tab"
                  aria-selected={activeImageIndex === idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    activeImageIndex === idx
                      ? 'bg-accent text-white shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <ImageIcon className="w-3 h-3" />
                  {img.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 flex flex-col flex-grow">
          <div className="mb-3">
            <span className="inline-block bg-blue-50 text-accent text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {achievement.badge}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary leading-snug mb-3">
            {achievement.title}
          </h3>

          <p className="text-secondary text-sm sm:text-[15px] leading-relaxed mb-5">
            {achievement.shortDescription}
          </p>

          {/* Key Highlights */}
          <ul className="space-y-2.5 mb-7 bg-surface rounded-2xl p-4 border border-gray-100">
            {achievement.cardHighlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-primary/90 font-medium">
                <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Bottom CTA */}
          <div className="mt-auto pt-1 flex items-center justify-between gap-4">
            <Link
              to={`/achievements/${achievement.slug}`}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-accent transition-all shadow-md hover:shadow-lg group/btn"
            >
              <span>Read More</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>

            <span className="text-xs font-medium text-secondary/75 hidden sm:inline">
              {hasMultipleImages ? '2 photos • Tap to enlarge' : 'Tap photo to enlarge'}
            </span>
          </div>
        </div>
      </article>
    </FadeIn>
  );
};

const FeaturedAchievements = () => {
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <section id="achievements" className="py-20 bg-white relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-100/60 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <FadeIn>
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 text-accent font-semibold tracking-wider uppercase text-sm">
              <Award className="w-4 h-4" />
              Student Milestones
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-primary mt-2 tracking-tight">
              Featured Achievements
            </h2>
            <p className="text-secondary mt-3 max-w-2xl mx-auto text-base md:text-lg">
              Celebrating the latest breakthroughs and national-level recognitions earned by E-Cell PCCOE&amp;R students.
            </p>
            <div className="w-24 h-1 bg-accent mx-auto mt-5 rounded-full" />
          </div>
        </FadeIn>

        {/* Two Equal-Importance Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.slug}
              achievement={achievement}
              delay={index * 0.12}
              onOpenLightbox={setLightboxImage}
            />
          ))}
        </div>
      </div>

      <GalleryLightbox
        imageSrc={lightboxImage?.src}
        alt={lightboxImage?.alt || 'Achievement photograph'}
        caption={lightboxImage?.caption}
        onClose={() => setLightboxImage(null)}
      />
    </section>
  );
};

export default FeaturedAchievements;
