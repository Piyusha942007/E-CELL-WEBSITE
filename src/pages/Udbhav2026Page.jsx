import React, { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Trophy,
  Calendar,
  Lightbulb,
  Rocket,
  CheckCircle2,
  Layers,
  Clock,
  FileText,
  Video,
  Award,
  MapPin,
  ArrowRight,
  Users,
  GraduationCap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FadeIn from '../components/FadeIn';
import GalleryLightbox from '../components/GalleryLightbox';

const Udbhav2026Page = () => {
  const publicUrl = import.meta.env.BASE_URL;
  const unstopUrl =
    'https://unstop.com/hackathons/udbhav26-idea-build-pitch-pimpri-chinchwad-college-of-engineering-research-1749090';

  const [lightboxImage, setLightboxImage] = useState(null);

  // Confirmed top 3 winners (with exact rankings, prizes, colleges, and short project labels)
  const topWinners = [
    {
      name: 'Goal Diggers',
      college: 'Vishwakarma Institute of Technology, Pune, Maharashtra',
      project: 'Privacy-first elderly monitoring',
      rank: '1st Place',
      prize: '₹8,000',
      badgeClass: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      iconClass: 'text-yellow-600',
      image: `${publicUrl}udbhav26/winners/${encodeURIComponent('Goal Diggers.jpeg')}`,
      caption: "Goal Diggers receiving the 1st Place Winner cheque of ₹8,000 at Udbhav '26.",
    },
    {
      name: 'Chai Recyclers',
      college: 'Symbiosis Institute of Computer Studies and Research (SICSR), Pune',
      project: 'Tea-waste recycling system',
      rank: '2nd Place',
      prize: '₹5,000',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      iconClass: 'text-slate-500',
      image: `${publicUrl}udbhav26/winners/${encodeURIComponent('Chai Recyclers.jpeg')}`,
      caption: "Chai Recyclers receiving the 2nd Place First Runner-Up cheque of ₹5,000 at Udbhav '26.",
    },
    {
      name: 'Skill Swap Portal',
      college: 'Pimpri Chinchwad College of Engineering and Research, Pune',
      project: 'Peer-to-peer skill learning',
      rank: '3rd Place',
      prize: '₹3,000',
      badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
      iconClass: 'text-orange-600',
      image: `${publicUrl}udbhav26/winners/${encodeURIComponent('Skill Swap Portal.jpeg')}`,
      caption: "Skill Swap Portal receiving the 3rd Place Second Runner-Up cheque of ₹3,000 at Udbhav '26.",
    },
  ];

  // Additional winning teams (strictly no rank, position, medal, or numerical placement)
  const otherWinningTeams = [
    {
      name: 'Novergis',
      college: 'Pimpri Chinchwad College of Engineering (PCCOE), Pune',
      project: 'Used cooking oil recovery',
      prize: '₹1,000',
      image: `${publicUrl}udbhav26/winners/${encodeURIComponent('Team Novergis.jpeg')}`,
      caption: "Novergis receiving their Udbhav '26 certificate on stage.",
    },
    {
      name: 'Vortex',
      college: 'Pimpri Chinchwad College of Engineering and Research, Pune',
      project: 'Transparent career guidance',
      prize: '₹1,000',
      image: `${publicUrl}udbhav26/winners/${encodeURIComponent('Team Vortex.jpeg')}`,
      caption: "Vortex receiving their Udbhav '26 certificate of achievement on stage.",
    },
    {
      name: 'Campus Bite',
      college: 'Pimpri Chinchwad College of Engineering and Research, Pune',
      project: 'An End-to-End Institutional Food Commerce and Operational Automation Platform',
      prize: '₹1,000',
      image: `${publicUrl}udbhav26/winners/${encodeURIComponent('Campus Bite.jpeg')}`,
      caption: "Campus Bite receiving the Udbhav '26 certificate on stage.",
    },
  ];

  // Exclusive Event Gallery photos with meaningful captions
  const galleryImages = [
    {
      src: `${publicUrl}udbhav26/gallery/1.jpeg`,
      alt: "Lamp-lighting and Saraswati Vandana ceremony at Udbhav '26",
      caption: "Faculty and organizers during the inaugural lamp-lighting and Saraswati Vandana ceremony at Udbhav '26.",
    },
    {
      src: `${publicUrl}udbhav26/gallery/2.jpeg`,
      alt: "Student team pitching their startup idea before the judges at Udbhav '26",
      caption: "A student team pitching their startup concept to the judging panel during the evaluation round.",
    },
    {
      src: `${publicUrl}udbhav26/gallery/3.jpeg`,
      alt: 'Guest lecture on How Startups Are Actually Built',
      caption: 'Guest lecture session titled "How Startups Are Actually Built: From an idea to a real company".',
    },
    {
      src: `${publicUrl}udbhav26/gallery/4.jpeg`,
      alt: "Udbhav '26 winning teams and faculty on stage with cheques and certificates",
      caption: "Udbhav '26 winning teams, faculty mentors, and organizers gathered on stage with cheques and certificates.",
    },
    {
      src: `${publicUrl}udbhav26/gallery/5.jpeg`,
      alt: "Judges and PCCOER E-Cell faculty coordinators at Udbhav '26",
      caption: "Judges, faculty advisors, and E-Cell coordinators at PCCOER during the Udbhav '26 evaluation session.",
    },
    {
      src: `${publicUrl}udbhav26/gallery/6.jpeg`,
      alt: "Participating team demonstrating their prototype on a laptop before judges",
      caption: 'A finalist team presenting their working prototype on a laptop before the judging panel.',
    },
    {
      src: `${publicUrl}udbhav26/gallery/7.jpeg`,
      alt: "Group photograph of Udbhav '26 organizers, faculty, and participants",
      caption: "Group photograph of the Udbhav '26 organizing team, faculty mentors, and participants on the auditorium stage.",
    },
    {
      src: `${publicUrl}udbhav26/gallery/8.jpeg`,
      alt: 'Keynote speaker presenting the Whole Product Concept framework',
      caption: 'Keynote speaker presenting the "Whole Product Concept" framework to participants in the auditorium.',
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
            {/* Banner Container */}
            <div className="w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 mb-10">
              <img
                src={`${publicUrl}udbhav/udbhav26-banner.png`}
                alt="UDBHAV '26 Official Event Banner"
                className="w-full h-auto object-cover max-h-[480px] mx-auto"
              />
            </div>

            {/* Header Content */}
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-block bg-blue-900/50 border border-blue-500/30 text-accent font-extrabold text-xs md:text-sm px-4 py-1.5 rounded-full uppercase tracking-[0.15em] mb-4 backdrop-blur-md">
                Event Concluded • Sept 29, 2026
              </div>
              <h1 className="text-4xl sm:text-6xl font-heading font-extrabold text-white mb-4 tracking-tight">
                UDBHAV '26
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 font-light mb-8">
                IDEA • BUILD • PITCH
              </p>

              {/* Stats Highlights */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-10">
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <Trophy className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-white">₹16,000</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">Prize Pool</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <Calendar className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">Sept 29, 2026</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">Offline Finals</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <Layers className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-white">2 Rounds</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">Competition Format</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl">
                  <MapPin className="w-6 h-6 text-red-400 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">PCCOER</p>
                  <p className="text-[11px] text-blue-200 uppercase font-semibold">Venue (Pune)</p>
                </div>
              </div>

              {/* Unstop Archive Link */}
              <a
                href={unstopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-accent hover:bg-blue-600 text-white font-bold rounded-full shadow-lg hover:shadow-accent/40 transition-all transform hover:-translate-y-0.5 text-base md:text-lg gap-3"
              >
                <span>View Event on Unstop</span>
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ABOUT & ROUNDS SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-16 text-center md:text-left">
              <span className="text-accent font-semibold tracking-wider uppercase text-xs">
                About The Event
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">
                Turned Ideas into Working Startups
              </h2>
              <p className="text-secondary text-base md:text-lg leading-relaxed max-w-3xl">
                <strong className="text-primary">Udbhav '26</strong> was PCCOER E-Cell's flagship startup competition where student innovators identified real-world problems under{' '}
                <span className="text-primary font-semibold">Open Innovation</span>, built working MVP solutions, and presented before investor-style judges.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8 text-center md:text-left flex items-center justify-center md:justify-start gap-3">
                <Layers className="w-7 h-7 text-accent" />
                <span>Round-by-Round Breakdown</span>
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                {/* ROUND 1 */}
                <div className="bg-surface rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all relative flex flex-col justify-between">
                  <div className="absolute top-0 right-0 bg-blue-100 text-accent font-extrabold text-xs px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider flex items-center gap-1">
                    <span>On</span>
                    <span className="font-bold text-blue-900">unstop</span>
                  </div>

                  <div>
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-accent">
                      <Lightbulb className="w-6 h-6" />
                    </div>

                    <span className="text-accent text-xs font-bold uppercase tracking-wider">Online Round</span>
                    <h4 className="text-2xl font-bold text-primary mt-1 mb-4">
                      Round 1 – Idea + Build: Idea Deck &amp; MVP Demonstration
                    </h4>

                    <p className="text-secondary text-sm leading-relaxed mb-6">
                      Teams identified a <strong>real-world problem</strong> and proposed an innovative startup solution under{' '}
                      <strong>Open Innovation</strong>.
                    </p>

                    <div className="space-y-3 mb-6 bg-white p-4 rounded-2xl border border-gray-100">
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-secondary leading-normal">
                          <strong className="text-primary">7-Slide Idea Deck:</strong> Covered problem, solution, research, technology, target customers, business model, and scalability.
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Video className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-secondary leading-normal">
                          <strong className="text-primary">2–3 Minute MVP Video:</strong> Demonstrated the working solution and key features (60–70% focus on MVP).
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200/70 pt-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                      <Award className="w-4 h-4 text-emerald-500" />
                      <span>
                        <strong>Evaluation:</strong> Validation, Innovation, MVP, USP, Feasibility, UX &amp; Business Potential.
                      </span>
                    </div>
                    <p className="text-[11px] text-accent font-bold">
                      Shortlisted teams advanced to Round 2 — SHARK TANK!
                    </p>
                  </div>
                </div>

                {/* ROUND 2 */}
                <div className="bg-surface rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all relative flex flex-col justify-between">
                  <div className="absolute top-0 right-0 bg-accent text-white font-extrabold text-xs px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
                    Final Round
                  </div>

                  <div>
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-accent">
                      <Rocket className="w-6 h-6" />
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-accent mb-1">
                      <Clock className="w-4 h-4" />
                      <span>29 Sep 2026, 09:00 AM – 06:00 PM IST</span>
                    </div>

                    <h4 className="text-2xl font-bold text-primary mb-4">
                      Shark Tank – Final Round
                    </h4>

                    <p className="text-secondary text-sm leading-relaxed mb-6">
                      Shortlisted teams attended the offline Final Round at <strong>PCCOER, Pune</strong> for an MVP showcase, pitch, and Q&amp;A.
                    </p>

                    <div className="space-y-3 mb-6 bg-white p-4 rounded-2xl border border-gray-100">
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-secondary leading-normal">
                          <strong className="text-primary">7-Minute Time Slot:</strong> Each finalist received 7 minutes for an MVP showcase, investor-style pitch, and judge Q&amp;A.
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-secondary leading-normal">
                          <strong className="text-primary">Pitch Focus:</strong> Teams demonstrated their working MVP, business potential, USP, scalability, competition, revenue model, and financials.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200/70 pt-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                      <MapPin className="w-4 h-4 text-red-500" />
                      <span>
                        <strong>Venue:</strong> PCCOER Campus, Ravet, Pune
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* EVENT WINNERS SECTION */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12 md:mb-16">
              <span className="text-accent font-semibold tracking-wider uppercase text-xs">
                UDBHAV '26 Champions
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-primary mt-2 mb-4">
                Event Winners
              </h2>
              <p className="text-secondary text-base md:text-lg max-w-2xl mx-auto">
                Honored the standout winning teams from UDBHAV '26 hosted at PCCOER.
              </p>
            </div>
          </FadeIn>

          {/* Confirmed Top 3 Podium */}
          <div className="mb-16">
            <FadeIn>
              <div className="flex items-center justify-center md:justify-start gap-3 mb-8">
                <Trophy className="w-6 h-6 text-accent" />
                <h3 className="text-2xl font-bold text-primary">Top 3 Winners</h3>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {topWinners.map((winner, idx) => (
                <FadeIn key={winner.name} delay={idx * 0.1} className="h-full">
                  <div className="flex flex-col h-full bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group">
                    <div className="p-6 border-b border-gray-100 flex-grow">
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl bg-surface border border-gray-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <Trophy className={`w-5 h-5 ${winner.iconClass}`} />
                          </div>
                          <span
                            className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${winner.badgeClass}`}
                          >
                            {winner.rank}
                          </span>
                        </div>
                        <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full flex-shrink-0">
                          {winner.prize}
                        </span>
                      </div>

                      <h4 className="text-xl font-bold text-primary mb-2">{winner.name}</h4>

                      <p className="inline-block bg-blue-50 text-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        {winner.project}
                      </p>

                      <div className="flex items-start gap-2 text-xs text-secondary leading-relaxed">
                        <GraduationCap className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="font-bold text-primary">{winner.college}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openLightbox(winner.image, winner.caption)}
                      className="relative bg-slate-900 h-64 w-full overflow-hidden flex items-center justify-center cursor-zoom-in focus:outline-none"
                      aria-label={`View ${winner.name} photo`}
                    >
                      <img
                        src={winner.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
                      />
                      <img
                        src={winner.image}
                        alt={winner.caption}
                        className="relative z-10 w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </button>

                    <p className="px-5 py-3.5 text-xs text-secondary bg-surface/60 border-t border-gray-100 leading-relaxed">
                      {winner.caption}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Remaining 3 Winning Teams (Strictly No Rank, Position, Medal, or Numerical Placement) */}
          <div className="pt-10 border-t border-gray-200/80">
            <FadeIn>
              <div className="flex items-center justify-center md:justify-start gap-3 mb-8">
                <Users className="w-6 h-6 text-accent" />
                <h3 className="text-2xl font-bold text-primary">Winning Teams</h3>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {otherWinningTeams.map((team, idx) => (
                <FadeIn key={team.name} delay={idx * 0.1} className="h-full">
                  <div className="flex flex-col h-full bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group">
                    <div className="p-6 border-b border-gray-100 flex-grow">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="inline-block bg-blue-50 text-accent text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          UDBHAV '26 Winner
                        </span>
                        <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full flex-shrink-0">
                          {team.prize}
                        </span>
                      </div>

                      <h4 className="text-xl font-bold text-primary mb-2">{team.name}</h4>

                      {team.project && (
                        <p className="inline-block bg-blue-50 text-accent text-xs font-semibold px-3 py-1.5 rounded-xl mb-3 leading-snug">
                          {team.project}
                        </p>
                      )}

                      <div className="flex items-start gap-2 text-xs text-secondary leading-relaxed">
                        <GraduationCap className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="font-bold text-primary">{team.college}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openLightbox(team.image, team.caption)}
                      className="relative bg-slate-900 h-72 w-full overflow-hidden flex items-center justify-center cursor-zoom-in focus:outline-none"
                      aria-label={`View ${team.name} photo`}
                    >
                      <img
                        src={team.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
                      />
                      <img
                        src={team.image}
                        alt={team.caption}
                        className="relative z-10 w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </button>

                    <p className="px-5 py-3.5 text-xs text-secondary bg-surface/60 border-t border-gray-100 leading-relaxed">
                      {team.caption}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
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
                Captured Moments
              </span>
            </div>

            {/* Responsive masonry preserves original image aspect ratios without cropping */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
              {galleryImages.map((img) => (
                <button
                  type="button"
                  key={img.src}
                  onClick={() => openLightbox(img.src)}
                  className="break-inside-avoid mb-6 w-full block rounded-2xl overflow-hidden shadow-sm hover:shadow-xl group relative cursor-zoom-in border border-gray-100 bg-gray-100 text-left focus:outline-none"
                  aria-label={`View photo: ${img.alt}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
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

      {/* LIGHTBOX MODAL */}
      <GalleryLightbox
        imageSrc={lightboxImage?.src}
        alt={lightboxImage?.caption || "UDBHAV '26 Photo"}
        caption={lightboxImage?.caption}
        onClose={closeLightbox}
      />

      <Footer />
    </div>
  );
};

export default Udbhav2026Page;
