import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  ExternalLink,
  FileText,
  Layers,
  Lightbulb,
  MapPin,
  Target,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FadeIn from '../components/FadeIn';
import GalleryLightbox from '../components/GalleryLightbox';

const BahuVisitPage = () => {
  const publicUrl = import.meta.env.BASE_URL;
  const pdfUrl = `${publicUrl}udbhav26/pdf/BAHU-Report.pdf`;
  const [lightboxImage, setLightboxImage] = useState(null);

  const eventPhotos = [
    {
      src: `${publicUrl}bahu/1.jpg`,
      alt: 'PCCOER students and Dr. Vaishali C. Kulloli at the Ignited Innovators of India showcase backdrop',
      caption:
        'PCCOER students and Dr. Vaishali C. Kulloli in front of the Ignited Innovators of India (i2i) showcase backdrop at COEP Mechanical Drawing Hall, Pune.',
    },
    {
      src: `${publicUrl}bahu/2.jpg`,
      alt: 'Students and faculty interacting with the SAFEZONE project stall at COEP Main Building',
      caption:
        'Visiting students and Dr. Vaishali C. Kulloli interacting with a shortlisted startup stall (SAFEZONE) inside COEP Main Building.',
    },
    {
      src: `${publicUrl}bahu/3.jpg`,
      alt: 'PCCOER delegation outside Gate No. 1 of COEP Technological University, Pune',
      caption:
        'The PCCOER SE/TE student delegation and Dr. Vaishali C. Kulloli at Gate No. 1 of COEP Technological University, Pune.',
    },
    {
      src: `${publicUrl}bahu/4.jpg`,
      alt: 'Students exploring shortlisted startup project demonstrations inside COEP Main Building',
      caption:
        'Students exploring shortlisted project demonstrations and incubated startup stalls inside the COEP Main Building hall.',
    },
  ];

  const openLightbox = (src, caption = '') => {
    setLightboxImage({ src, caption });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <div className="bg-white min-h-screen font-sans text-secondary flex flex-col">
      <Navbar />

      {/* HERO SECTION */}
      <div className="relative w-full bg-primary pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center text-blue-200 hover:text-white mb-8 transition-colors border border-white/20 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm text-sm font-medium hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>

          <FadeIn>
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-block bg-blue-900/50 border border-blue-500/30 text-accent font-extrabold text-xs md:text-sm px-4 py-1.5 rounded-full uppercase tracking-[0.15em] mb-5 backdrop-blur-md">
                Visit Concluded • March 25, 2026
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white mb-5 tracking-tight leading-tight">
                1 Day Visit to Ignited Innovators of India and Incubation, BHAU’s COEP Technological University, Pune
              </h1>

              <p className="text-base md:text-xl text-blue-100 font-light mb-10 max-w-3xl mx-auto">
                Organized by the Department of Computer Engineering &amp; E-CELL PCCOER at BHAU’s Institute, COEP Technological University, Pune.
              </p>

              {/* Stats Highlights */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10">
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <Layers className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-white">40</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">Shortlisted Projects</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <Lightbulb className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-white">800+</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">Entries in Maharashtra</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <Users className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">7 Students</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">SE/TE &amp; Faculty</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <Calendar className="w-6 h-6 text-red-400 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">25 Mar 2026</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">3:00 PM IST</p>
                </div>
              </div>

              {/* Separate Optional Button to Open Original PDF */}
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white/10 hover:bg-accent border border-white/20 text-white font-bold rounded-full shadow-lg transition-all text-sm md:text-base gap-2.5"
              >
                <FileText className="w-5 h-5" />
                <span>View Original PDF Report</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* OVERVIEW & OBJECTIVES SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid lg:grid-cols-2 gap-8 md:gap-14 border border-gray-100 rounded-[2.5rem] p-6 md:p-12 shadow-2xl shadow-gray-200/50 bg-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/80 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3"></div>

              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <Lightbulb className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary">About the Visit</h2>
                </div>

                <p className="text-secondary text-base md:text-lg leading-relaxed mb-6">
                  The one-day visit included interaction with incubated startups, project demonstrations, and guided sessions by experts at{' '}
                  <strong className="text-primary">BHAU’s Institute, COEP Technological University, Pune</strong>. Participants explored{' '}
                  <strong className="text-primary">40 shortlisted projects</strong> selected from over{' '}
                  <strong className="text-primary">800 entries</strong> across Maharashtra, gaining practical insights into innovation processes.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-surface px-5 py-4 rounded-xl border border-gray-100 flex items-center gap-3.5">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Schedule</p>
                      <p className="text-primary font-bold text-sm">25/03/2026 • 3:00 PM</p>
                    </div>
                  </div>
                  <div className="bg-surface px-5 py-4 rounded-xl border border-gray-100 flex items-center gap-3.5">
                    <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Venue</p>
                      <p className="text-primary font-bold text-sm">BHAU’s Institute, COEP Pune</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-5">
                  <Target className="w-6 h-6 text-red-500" />
                  <h3 className="text-xl font-bold text-primary">Objectives of the Event</h3>
                </div>
                <p className="text-secondary text-base leading-relaxed mb-6">
                  The visit aimed to expose students and faculty to a high-impact innovation ecosystem and a real startup incubation environment. It focused on understanding how ideas evolve into scalable ventures through structured mentorship and institutional support.
                </p>
                <div className="pt-4 border-t border-gray-200/80 text-xs text-secondary space-y-1">
                  <p>
                    <strong className="text-primary">Organizing Team:</strong> E-CELL PCCOER (Department of Computer Engineering)
                  </p>
                  <p>
                    <strong className="text-primary">Report Prepared by:</strong> Dr. Vaishali C. Kulloli • <strong className="text-primary">Ref:</strong> ACAD/R/16
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* OUTCOMES & PARTICIPATION SECTION */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <h3 className="text-2xl font-bold text-primary">Program Outcomes Achieved</h3>
                </div>
                <p className="text-secondary text-base leading-relaxed">
                  The visit enhanced participants’ understanding of entrepreneurship, innovation frameworks, and real-world problem-solving approaches. It also motivated students to pursue their own startup ideas with a clearer vision and practical exposure.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-accent" />
                  <h3 className="text-2xl font-bold text-primary">Target Audience &amp; Participation</h3>
                </div>
                <p className="text-secondary text-base leading-relaxed">
                  The event was attended by 7 SE/TE students and a faculty member interested in innovation and entrepreneurship, who actively participated in the one-day visit.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* EVENT GALLERY SECTION */}
      <section className="py-16 md:py-24 bg-white flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center justify-between mb-10">
              <div className="flex flex-col">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">Event Gallery</h2>
                <div className="h-1 w-20 bg-accent mt-2 rounded-full"></div>
              </div>
              <span className="text-sm font-semibold text-gray-400 hidden md:block border border-gray-200 px-4 py-2 rounded-full">
                Visit Photographs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {eventPhotos.map((photo) => (
                <button
                  type="button"
                  key={photo.src}
                  onClick={() => openLightbox(photo.src)}
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 bg-slate-900 cursor-zoom-in group focus:outline-none"
                  aria-label={`View photo: ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-white p-3.5 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                      <ArrowRight className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <GalleryLightbox
        imageSrc={lightboxImage?.src}
        alt={lightboxImage?.caption || 'BHAU Visit Photo'}
        caption={lightboxImage?.caption}
        onClose={closeLightbox}
      />

      <Footer />
    </div>
  );
};

export default BahuVisitPage;
