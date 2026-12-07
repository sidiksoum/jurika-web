import { useState, useEffect, useRef } from 'react'
import logoJurika from '../assets/jurika-mark.png'

interface LandingPageProps {
  onNavigate: (path: string) => void
}

// Composant utilitaire pour animer les éléments au défilement avec choix de direction
function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up'
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right'
}) {
  const [isVisible, setIsVisible] = useState(false)
  const domRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const current = domRef.current
    if (current) {
      observer.observe(current)
    }

    return () => {
      if (current) observer.unobserve(current)
    }
  }, [])

  const getTranslationClass = () => {
    if (isVisible) return 'opacity-100 translate-x-0 translate-y-0 scale-100'
    switch (direction) {
      case 'left':
        return 'opacity-0 translate-x-16 scale-98' // Entre depuis la droite vers la gauche
      case 'right':
        return 'opacity-0 -translate-x-16 scale-98' // Entre depuis la gauche vers la droite
      case 'down':
        return 'opacity-0 -translate-y-12 scale-98'
      case 'up':
      default:
        return 'opacity-0 translate-y-16 scale-98' // Entre depuis le bas vers le haut
    }
  }

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform ${getTranslationClass()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-brand-gold selection:text-brand-navy overflow-x-hidden relative">

      {/* Styles CSS pour les effets de flottement et micro-animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(0.5deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out forwards;
        }
        .text-gradient {
          background: linear-gradient(120deg, #03144d 0%, #376ae5 55%, #eda900 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* Header / Navigation */}
      <header className="relative z-50 mx-auto max-w-7xl px-6 py-5 flex items-center justify-between border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 transition duration-350">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1 border border-brand-mist shadow-sm transform hover:scale-105 transition duration-300">
            <img src={logoJurika} alt="Logo Jurika" className="h-full w-full object-contain rounded-lg" />
          </div>
          <div className="leading-tight">
            <span className="text-lg font-black tracking-tight text-slate-900">Jurika</span>
            <p className="mt-0.5 text-[10px] font-semibold tracking-wide text-slate-500">Apprends. Comprends. Réussis.</p>
          </div>
        </div>

        {/* Liens de navigation pour grands écrans */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition duration-300">Fonctionnalités</a>
          <a href="#filiere" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition duration-300">Matières</a>
          <a href="#download" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition duration-300">Application mobile</a>
          <button
            onClick={() => onNavigate('/politique-confidentialite')}
            className="text-sm font-semibold text-slate-500 hover:text-brand-blue transition duration-300 cursor-pointer bg-transparent border-none p-0"
          >
            Confidentialité
          </button>
        </nav>

        {/* Bouton Hamburger pour mobiles */}
        <button
          onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
          className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 transition duration-300 cursor-pointer"
          aria-label="Menu de navigation"
        >
          {isMobileNavOpen ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
          )}
        </button>

        {/* Menu déroulant mobile */}
        {isMobileNavOpen && (
          <div className="absolute top-full left-0 right-0 border-b border-slate-100 bg-white/95 backdrop-blur-md px-6 py-4 shadow-xl flex flex-col gap-4 md:hidden z-45 transition-all duration-300 animate-fadeIn">
            <a
              href="#features"
              onClick={() => setIsMobileNavOpen(false)}
              className="text-sm font-bold text-slate-700 hover:text-brand-blue py-2 border-b border-slate-50"
            >
              Fonctionnalités
            </a>
            <a
              href="#filiere"
              onClick={() => setIsMobileNavOpen(false)}
              className="text-sm font-bold text-slate-700 hover:text-brand-blue py-2 border-b border-slate-50"
            >
              Matières
            </a>
            <a
              href="#download"
              onClick={() => setIsMobileNavOpen(false)}
              className="text-sm font-bold text-slate-700 hover:text-brand-blue py-2 border-b border-slate-50"
            >
              Application mobile
            </a>
            <button
              onClick={() => {
                setIsMobileNavOpen(false)
                onNavigate('/politique-confidentialite')
              }}
              className="text-sm font-bold text-left text-slate-700 hover:text-brand-blue py-2 cursor-pointer bg-transparent border-none p-0"
            >
              Politique de Confidentialité
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-20 lg:pt-24 lg:pb-28 grid gap-12 lg:grid-cols-12 items-center">

        {/* Texte du Hero - Glisse depuis la gauche */}
        <ScrollReveal direction="right" className="space-y-8 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-mist/60 px-4 py-1.5 text-xs font-bold text-brand-navy border border-brand-mist backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-brand-gold animate-pulse" />
            APPRENDRE LE DROIT, AUTREMENT
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-tight">
            Votre réussite en droit commence <span className="text-gradient font-black">avec Jurika.</span>
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed">
            Des cours clairs, des quiz ciblés et un suivi de progression pour apprendre le droit avec méthode, à votre rythme.
          </p>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button onClick={() => document.getElementById('filiere')?.scrollIntoView({ behavior: 'smooth' })} className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-brand-navy px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-navy/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-blue">Explorer les matières</button>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-brand-mist bg-white hover:bg-brand-mist/40 px-8 py-4 text-base font-bold text-brand-navy transition-all duration-300"
            >
              Découvrir Jurika
            </a>
          </div>

          {/* Statistiques clés */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100">
            <div>
              <div className="text-2xl font-black text-brand-navy">Cours</div>
              <div className="text-xs text-slate-500 font-semibold mt-1">Fiches de révision</div>
            </div>
            <div>
              <div className="text-2xl font-black text-brand-blue">Quiz</div>
              <div className="text-xs text-slate-500 font-semibold mt-1">Pour s'entraîner</div>
            </div>
            <div>
              <div className="text-2xl font-black text-brand-teal">Suivi</div>
              <div className="text-xs text-slate-500 font-semibold mt-1">Votre progression</div>
            </div>
          </div>
        </ScrollReveal>

        {/* Visuel du Hero - Glisse depuis la droite */}
        <ScrollReveal direction="left" className="lg:col-span-6 relative flex items-center justify-center w-full">
          <div className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-white shadow-brand-navy/15 bg-brand-mist aspect-[4/3] z-10 hover:scale-101 transition duration-500">
            <img
              src="/images/students/study-community.jpg"
              alt="Des étudiants révisent ensemble dans une bibliothèque"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/65 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 rounded-2xl border border-white/25 bg-brand-navy/75 px-4 py-3 text-white shadow-lg backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">Apprendre ensemble</p>
              <p className="mt-1 text-sm font-semibold">Le droit, pas à pas.</p>
            </div>
          </div>

          {/* Téléphone CSS flottant chevauchant l'image */}
          <div className="animate-float absolute -bottom-10 -right-6 lg:-right-8 w-[180px] h-[360px] rounded-[30px] border-[6px] border-slate-800 bg-slate-950 shadow-2xl overflow-hidden flex flex-col z-20 ring-1 ring-white/10 hidden sm:flex">
            <div className="h-6 pt-2 px-4 flex justify-between items-center text-[7px] font-bold text-slate-400 select-none z-30 shrink-0">
              <span>09:41</span>
              <span className="w-2.5 h-1.5 bg-slate-400 rounded-xs inline-block" />
            </div>
            <div className="flex-1 p-2.5 bg-slate-900 text-slate-100 overflow-hidden flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[7px] font-bold text-brand-gold">Droit civil</span>
                  <span className="rounded-full bg-brand-gold/15 px-1.5 py-0.5 text-[6px] font-bold text-brand-gold">L2</span>
                </div>
                <div className="rounded-lg bg-slate-800 p-2 border border-slate-700/30">
                  <p className="text-[8px] font-bold text-white leading-tight">À quoi sert un contrat ?</p>
                  <div className="mt-2 space-y-1">
                    <div className="rounded-md border border-slate-700 bg-slate-850 p-1 text-[7px] text-slate-350">A. Créer des obligations</div>
                    <div className="rounded-md border border-brand-teal/40 bg-brand-teal/10 p-1 text-[7px] text-brand-teal flex items-center justify-between">
                      <span>B. Organiser des obligations</span>
                      <span className="text-[6px]">✔️</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-6 rounded-lg bg-brand-gold flex items-center justify-center text-[8px] font-bold text-brand-navy shadow-md">
                Progression validée
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section Description & Fonctionnalités Clés */}
      <section id="features" className="relative z-10 bg-slate-50/70 py-24 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 lg:grid-cols-12 items-center">

          {/* Image illustrative gauche - Glisse depuis la gauche */}
          <ScrollReveal direction="right" className="lg:col-span-5 flex justify-center w-full">
            <div className="relative w-full max-w-xl rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 aspect-[3/4] hover:scale-101 transition duration-500">
              <img
                src="/images/students/study-group.jpg"
                alt="Des étudiants échangent autour de leurs notes de cours"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/35 to-transparent" />
            </div>
          </ScrollReveal>

          {/* Caractéristiques de l'application - Glissent depuis la droite */}
          <ScrollReveal direction="left" className="space-y-8 lg:col-span-7">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Des outils pour vos études</span>
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
                Étudiez efficacement avec nos outils intégrés
              </h2>
              <p className="text-slate-650 max-w-2xl leading-relaxed">
                Notre plateforme permet de centraliser et d'organiser les apprentissages pour que chaque session de révision soit synonyme de progression.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Fiches de cours",
                  desc: "Retrouvez les notions juridiques essentielles organisées par matière.",
                  icon: (
                    <svg className="h-5 w-5 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  )
                },
                {
                  title: "Quiz d'entraînement",
                  desc: "Vérifiez votre compréhension des cours avec des questions ciblées.",
                  icon: (
                    <svg className="h-5 w-5 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                    </svg>
                  )
                },
                {
                  title: "Suivi de progression",
                  desc: "Suivez vos résultats et repérez les matières à approfondir.",
                  icon: (
                    <svg className="h-5 w-5 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  )
                },
                {
                  title: "Sauvegarde & Synchronisation",
                  desc: "Grâce à notre intégration Firebase, vos scores sont sauvegardés et synchronisés automatiquement dès que vous retrouvez du réseau.",
                  icon: (
                    <svg className="h-5 w-5 text-brand-purple" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 11 2 2 4-4" />
                    </svg>
                  )
                }
              ].map((feat, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-100 bg-white p-5 flex items-start gap-4 hover:border-brand-blue/40 hover:shadow-lg hover:shadow-slate-100/50 transition duration-300">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-mist/50 shrink-0">
                    {feat.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900">{feat.title}</h3>
                    <p className="text-xs text-slate-550 leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section Matières - Glissent vers le haut */}
      <section id="filiere" className="relative z-10 py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 space-y-16">

          <ScrollReveal direction="up" className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Des matières à explorer</span>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
              Les grandes branches du droit
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Retrouvez des ressources organisées par matière et approfondissez les notions à votre rythme.
            </p>
          </ScrollReveal>

          {/* Domaines juridiques */}
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                label: "Droit civil",
                desc: "Personnes, famille, contrats et responsabilité civile.",
                img: "/images/students/study-community.jpg",
                imageAlt: "Étudiants qui révisent ensemble à la bibliothèque",
                badgeColor: "bg-brand-mist/70 text-brand-navy border-brand-mist",
                delay: 0
              },
              {
                label: "Droit pénal",
                desc: "Infractions, responsabilités et principes de procédure pénale.",
                img: "/images/students/study-collaboration.jpg",
                imageAlt: "Étudiants qui collaborent autour de leurs cours",
                badgeColor: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
                delay: 100
              },
              {
                label: "Droit public",
                desc: "Institutions, droit constitutionnel et fonctionnement de l'administration.",
                img: "/images/students/study-session.jpg",
                imageAlt: "Étudiants réunis sur le campus",
                badgeColor: "bg-brand-teal/10 text-brand-teal border-brand-teal/20",
                delay: 200
              }
            ].map((fil, idx) => (
              <ScrollReveal
                key={idx}
                delay={fil.delay}
                direction="up"
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-xl hover:border-brand-blue/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-black border ${fil.badgeColor}`}>
                      {idx + 1}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900">{fil.label}</h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed min-h-[48px]">{fil.desc}</p>
                </div>

                {/* Illustration Jurika */}
                <div className="mt-6 rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 aspect-13/10 shadow-inner">
                  <img
                    src={fil.img}
                    alt={fil.imageAlt}
                    className="w-full h-full object-cover transform hover:scale-103 transition duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Nouvelle grande section dédiée à la couverture des programmes */}
      <section id="progression" className="relative z-10 py-24 bg-slate-50/70 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-6 space-y-16">

          <ScrollReveal direction="up" className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Matières proposées</span>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
              Les matières de droit
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Les contenus de chaque matière seront publiés au fur et à mesure de leur préparation.
            </p>
          </ScrollReveal>

          {/* Cartes statistiques grand format */}
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                level: "Droit civil",
                status: "À préparer",
                statusColor: "bg-brand-gold/10 text-brand-navy border-brand-gold/30",
                details: [
                  "Cours et notions à ajouter",
                  "Quiz à préparer",
                  "Fiches de révision à compléter",
                  "Contenus publiés après validation"
                ],
                delay: 0
              },
              {
                level: "Droit pénal",
                status: "À préparer",
                statusColor: "bg-brand-gold/10 text-brand-navy border-brand-gold/30",
                details: [
                  "Cours et notions à ajouter",
                  "Quiz à préparer",
                  "Fiches de révision à compléter",
                  "Contenus publiés après validation"
                ],
                delay: 100
              },
              {
                level: "Droit public",
                status: "À préparer",
                statusColor: "bg-brand-gold/10 text-brand-navy border-brand-gold/30",
                details: [
                  "Cours et notions à ajouter",
                  "Quiz à préparer",
                  "Fiches de révision à compléter",
                  "Contenus publiés après validation"
                ],
                delay: 200
              }
            ].map((stat, idx) => (
              <ScrollReveal
                key={idx}
                delay={stat.delay}
                direction="up"
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-800">{stat.level}</h3>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${stat.statusColor}`}>
                      {stat.status}
                    </span>
                  </div>

                  {/* Détail du contenu */}
                  <div className="border-t border-slate-50 pt-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Contenu prévu</h4>
                    <ul className="space-y-3">
                      {stat.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-600">
                          <svg className="h-4 w-4 text-brand-teal shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Revision tools */}
      <section id="revision-tools" className="relative z-10 py-24 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-6 space-y-16">
          <ScrollReveal direction="up" className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Fonctionnalités</span>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
              Des outils pour vos révisions
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Des outils pour organiser et accompagner vos révisions juridiques.
            </p>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Fiches de cours",
                description: "Retrouvez les notions juridiques essentielles organisées par matière.",
                delay: 0
              },
              {
                title: "Quiz",
                description: "Entraînez-vous pour vérifier votre compréhension des cours.",
                delay: 100
              },
              {
                title: "Progression",
                description: "Suivez vos résultats et repérez les matières à approfondir.",
                delay: 200
              }
            ].map((tool, idx) => (
              <ScrollReveal
                key={idx}
                delay={tool.delay}
                direction="up"
                className="rounded-3xl border border-slate-100 bg-slate-50/40 p-8 shadow-xs hover:shadow-lg hover:border-brand-blue/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-mist/60 text-brand-navy font-extrabold text-sm border border-brand-mist">
                    {idx + 1}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-slate-900">{tool.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{tool.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application availability */}
      <section id="download" className="relative z-10 bg-brand-navy py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center space-y-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md ring-1 ring-brand-gold/60">
            <img src={logoJurika} alt="Logo" className="h-full w-full object-contain rounded-xl" />
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold">Apprends. Comprends. Réussis.</p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Faites grandir votre réussite en droit.
          </h2>
          <p className="text-base text-white/75 max-w-xl mx-auto">
            Jurika réunit les outils essentiels pour apprendre et réviser le droit avec confiance.
          </p>

          <div className="flex flex-col items-center gap-4">
            <button disabled className="inline-flex cursor-not-allowed items-center justify-center rounded-2xl bg-brand-gold px-10 py-5 text-base font-bold text-brand-navy opacity-90">Application mobile bientôt disponible</button>
            <p className="text-xs text-white/55">Le lancement sera annoncé ici.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-brand-mist bg-white py-12 text-slate-500 text-sm">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-0.5 border border-brand-mist">
              <img src={logoJurika} alt="Jurika Logo" className="h-full w-full object-contain rounded-md" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900">Jurika</span>
              <p className="text-[10px] font-medium text-slate-500">Apprends. Comprends. Réussis.</p>
            </div>
          </div>

          <div className="flex gap-6">
            <button
              onClick={() => onNavigate('/politique-confidentialite')}
              className="hover:text-brand-blue transition duration-300 cursor-pointer bg-transparent border-none p-0 text-slate-500 font-semibold"
            >
              Politique de Confidentialité
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => onNavigate('/guide-usage')}
              className="hover:text-brand-blue transition duration-300 cursor-pointer bg-transparent border-none p-0 text-slate-500 font-semibold"
            >
              Guide d'usage
            </button>
            <span className="text-slate-300">|</span>
            <span>Support: Support Jurika</span>
          </div>

          <p>© {new Date().getFullYear()} Jurika. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
