import { useEffect, useRef, useState, type ReactNode } from 'react'
import logoJurika from '../assets/jurika-mark.png'

const mobileScreens = [
  {
    src: '/images/mobile/dashboard.jpg',
    alt: 'Accueil Jurika avec objectifs et reprise des révisions',
    label: 'Votre accueil',
    description: 'Retrouvez vos cours et reprenez vos révisions là où vous les avez laissées.',
  },
  {
    src: '/images/mobile/course.jpg',
    alt: 'Fiche de cours de droit avec les onglets Résumé, Vidéo et Quiz',
    label: 'Des cours clairs',
    description: 'Avancez dans les notions juridiques avec des fiches organisées et faciles à parcourir.',
  },
  {
    src: '/images/mobile/quiz.jpg',
    alt: 'Question de quiz de droit avec plusieurs réponses à sélectionner',
    label: 'Des quiz pour pratiquer',
    description: 'Testez votre compréhension et entraînez-vous question après question.',
  },
  {
    src: '/images/mobile/reward.jpg',
    alt: 'Résultat d’un quiz avec le score et les options de correction',
    label: 'Vos progrès en vue',
    description: 'Consultez vos résultats et gardez le cap sur vos objectifs.',
  },
]

interface LandingPageProps {
  onNavigate: (path: string) => void
}

function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right'
}) {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const hiddenTransform = {
    up: 'translate3d(0, 24px, 0)',
    left: 'translate3d(24px, 0, 0)',
    right: 'translate3d(-24px, 0, 0)',
  }[direction]

  return (
    <div
      ref={elementRef}
      className={`landing-reveal ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

function FeatureIcon({ kind }: { kind: 'book' | 'quiz' | 'progress' }) {
  const paths = {
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" />
        <path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h8" />
      </>
    ),
    quiz: (
      <>
        <path d="M12 3 2.5 8 12 13l9.5-5L12 3Z" />
        <path d="M6 10v5c3.5 3 8.5 3 12 0v-5M21.5 8v7" />
      </>
    ),
    progress: (
      <>
        <path d="M3 17 9 11l4 4 8-9" />
        <path d="M15 6h6v6" />
      </>
    ),
  }[kind]

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths}
    </svg>
  )
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const [activeScreenIndex, setActiveScreenIndex] = useState(0)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const intervalId = window.setInterval(() => {
      setActiveScreenIndex((index) => (index + 1) % mobileScreens.length)
    }, 5200)

    return () => window.clearInterval(intervalId)
  }, [])

  const activeScreen = mobileScreens[activeScreenIndex]

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f8fc] font-sans text-[#15213d] selection:bg-brand-gold/30 selection:text-brand-navy">
      <style>{`
        @keyframes jurika-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }
        @keyframes jurika-screen-enter {
          from { opacity: .7; transform: scale(.985); }
          to { opacity: 1; transform: scale(1); }
        }
        .jurika-float { animation: jurika-float 7s ease-in-out infinite; }
        .jurika-screen-enter { animation: jurika-screen-enter .45s ease-out both; }
        .landing-reveal { transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }
        @media (prefers-reduced-motion: reduce) {
          .jurika-float, .jurika-screen-enter { animation: none !important; }
          .landing-reveal { transition: none !important; }
          html { scroll-behavior: auto !important; }
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Jurika, accueil">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white p-1 shadow-sm">
              <img src={logoJurika} alt="" className="h-full w-full object-contain" />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-black tracking-tight text-brand-navy">Jurika</span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-wide text-slate-500">
                Apprends. Comprends. Réussis.
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
            <a href="#features" className="text-sm font-semibold text-slate-600 transition hover:text-brand-navy">
              L’expérience
            </a>
            <a href="#apercu" className="text-sm font-semibold text-slate-600 transition hover:text-brand-navy">
              L’application
            </a>
            <a href="#ambition" className="text-sm font-semibold text-slate-600 transition hover:text-brand-navy">
              Notre ambition
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => onNavigate('/politique-confidentialite')}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:text-brand-navy"
            >
              Confidentialité
            </button>
            <a
              href="#download"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#10265f]"
            >
              Découvrir Jurika <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileNavOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-navy md:hidden"
            aria-label={isMobileNavOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileNavOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {isMobileNavOpen && (
          <nav
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-slate-200 bg-white px-5 py-4 shadow-lg md:hidden"
            aria-label="Navigation mobile"
          >
            {[
              ['L’expérience', '#features'],
              ['L’application', '#apercu'],
              ['Notre ambition', '#ambition'],
              ['Disponibilité', '#download'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setIsMobileNavOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileNavOpen(false)
                onNavigate('/politique-confidentialite')
              }}
              className="rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Confidentialité
            </button>
          </nav>
        )}
      </header>

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:min-h-[650px] lg:grid-cols-[.94fr_1.06fr] lg:gap-8 lg:pb-24 lg:pt-16">
          <div aria-hidden="true" className="pointer-events-none absolute -left-44 top-8 h-80 w-80 rounded-full bg-[#edf0f8]" />
          <ScrollReveal className="relative z-10 max-w-2xl" direction="right">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#e4e8f0] bg-white px-3.5 py-2 text-[11px] font-extrabold tracking-[.13em] text-brand-navy shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-gold" />
              APPRENDRE LE DROIT, AUTREMENT
            </div>
            <h1 className="max-w-[680px] text-[2.7rem] font-black leading-[1.06] tracking-[-.055em] text-brand-navy sm:text-6xl lg:text-[4.35rem]">
              Le droit devient plus clair, <span className="relative inline-block">à chaque révision<span className="absolute -bottom-1 left-0 h-1.5 w-2/3 rounded-full bg-brand-gold sm:bottom-0" /></span>.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Jurika vous aide à apprendre avec méthode grâce à des fiches de cours, des quiz et un suivi de progression réunis dans une seule application.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#apercu"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-brand-navy px-6 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(3,20,77,.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#10265f]"
              >
                Explorer l’application <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-sm font-bold text-brand-navy transition hover:border-brand-navy/30 hover:bg-slate-50"
              >
                Comment ça marche
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6 text-xs font-semibold text-slate-600 sm:text-sm">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-gold" /> Fiches structurées</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-teal" /> Quiz d’entraînement</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-blue" /> Progression suivie</span>
            </div>
          </ScrollReveal>

          <ScrollReveal className="relative mx-auto w-full max-w-[610px] lg:ml-auto" direction="left">
            <div className="relative h-[390px] sm:h-[500px]">
              <div className="absolute inset-x-0 bottom-5 top-0 overflow-hidden rounded-[2rem] border-[6px] border-white bg-[#e8ebf3] shadow-[0_28px_70px_rgba(3,20,77,.13)] sm:rounded-[2.5rem]">
                <img
                  src="/images/students/graduate-diploma.jpg"
                  alt="Un jeune diplômé africain en toge et toque tient son diplôme"
                  className="h-full w-full object-cover object-[50%_58%]"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute bottom-10 left-4 max-w-[190px] rounded-2xl border border-white/80 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-14 sm:left-7 sm:max-w-[225px] sm:p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-brand-blue">Votre avenir se construit</p>
                <p className="mt-2 text-sm font-bold leading-5 text-brand-navy sm:text-base">Un objectif, une notion, un pas après l’autre.</p>
              </div>
              <div className="jurika-float absolute -bottom-1 right-0 z-10 w-[142px] overflow-hidden rounded-[29px] border-[6px] border-brand-navy bg-brand-navy p-[3px] shadow-[0_22px_50px_rgba(3,20,77,.3)] sm:-right-1 sm:w-[184px] sm:rounded-[36px] sm:border-[7px] sm:p-1">
                <img
                  src="/images/mobile/dashboard.jpg"
                  alt="Aperçu de l’accueil mobile Jurika"
                  className="aspect-[9/18.8] w-full rounded-[21px] object-cover object-top sm:rounded-[27px]"
                />
              </div>
              <div className="absolute right-2 top-5 z-10 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-3 shadow-lg sm:right-5 sm:top-8">
                <p className="text-[10px] font-bold text-slate-500">Votre rythme</p>
                <p className="mt-0.5 text-sm font-extrabold text-brand-navy">Vos révisions, simplement</p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="border-y border-slate-200/80 bg-white">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 sm:py-8">
            {[
              ['01', 'Comprendre', 'Des cours pensés pour faciliter vos révisions.'],
              ['02', 'S’entraîner', 'Des quiz pour passer de la lecture à la pratique.'],
              ['03', 'Progresser', 'Un aperçu de vos résultats pour garder le cap.'],
            ].map(([number, title, description]) => (
              <div key={number} className="flex items-start gap-4 px-2 sm:px-5">
                <span className="mt-0.5 text-xs font-black tracking-widest text-brand-gold">{number}</span>
                <div>
                  <h2 className="text-sm font-extrabold text-brand-navy">{title}</h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-brand-blue">Une méthode qui vous accompagne</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
                Tout pour avancer avec confiance
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Des outils complémentaires pour organiser vos révisions et mieux retenir les notions de droit.
              </p>
            </ScrollReveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                {
                  kind: 'book' as const,
                  title: 'Des fiches faciles à parcourir',
                  text: 'Retrouvez les notions essentielles dans des cours structurés pour réviser à votre rythme.',
                  tone: 'bg-[#eef1fa] text-brand-navy',
                },
                {
                  kind: 'quiz' as const,
                  title: 'Des quiz pour pratiquer',
                  text: 'Vérifiez votre compréhension et entraînez-vous à mobiliser les notions étudiées.',
                  tone: 'bg-[#fff5dc] text-[#9b7000]',
                },
                {
                  kind: 'progress' as const,
                  title: 'Un suivi de vos progrès',
                  text: 'Consultez vos résultats, valorisez vos efforts et identifiez les sujets à revoir.',
                  tone: 'bg-[#e9f7f4] text-[#168f84]',
                },
              ].map((feature, index) => (
                <ScrollReveal key={feature.title} delay={index * 90}>
                  <article className="h-full rounded-[1.6rem] border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(15,35,75,.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,35,75,.09)] sm:p-8">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.tone}`}>
                      <FeatureIcon kind={feature.kind} />
                    </span>
                    <h3 className="mt-6 text-lg font-extrabold tracking-tight text-brand-navy">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{feature.text}</p>
                    <span className="mt-7 block h-px w-full bg-slate-100" />
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-brand-navy">
                      Pensé pour vos révisions <span aria-hidden="true" className="text-brand-gold">↗</span>
                    </span>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="apercu" className="scroll-mt-24 overflow-hidden border-y border-slate-200/80 bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[.92fr_1.08fr]">
            <ScrollReveal className="max-w-xl" direction="right">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-brand-blue">Dans votre poche</p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-brand-navy sm:text-4xl">
                Une expérience claire, du cours au quiz
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Découvrez les écrans de l’application et choisissez une étape de votre parcours de révision.
              </p>

              <div className="mt-8 space-y-2">
                {mobileScreens.map((screen, index) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => setActiveScreenIndex(index)}
                    aria-pressed={activeScreenIndex === index}
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 ${
                      activeScreenIndex === index
                        ? 'border-brand-navy/15 bg-[#f5f6fa] shadow-sm'
                        : 'border-transparent bg-transparent hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black transition ${
                      activeScreenIndex === index ? 'bg-brand-gold text-brand-navy' : 'bg-slate-100 text-slate-500 group-hover:bg-white'
                    }`}>
                      0{index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-extrabold text-brand-navy">{screen.label}</span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500 sm:text-sm">{screen.description}</span>
                    </span>
                    {activeScreenIndex === index && <ArrowIcon className="h-4 w-4 shrink-0 text-brand-navy" />}
                  </button>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="relative flex min-h-[510px] items-center justify-center rounded-[2rem] bg-[#f4f5f9] px-5 py-10 sm:min-h-[620px] sm:rounded-[2.5rem]" direction="left">
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e4e8f0] sm:h-[470px] sm:w-[470px]" />
              <div className="relative z-10 w-[205px] overflow-hidden rounded-[38px] border-[8px] border-brand-navy bg-brand-navy p-1 shadow-[0_28px_70px_rgba(3,20,77,.2)] sm:w-[246px] sm:rounded-[46px] sm:border-[9px]">
                <img
                  key={activeScreen.src}
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  className="jurika-screen-enter aspect-[9/18.8] w-full rounded-[29px] object-cover object-top sm:rounded-[36px]"
                />
              </div>
              <div className="absolute bottom-8 left-4 rounded-2xl border border-white bg-white px-4 py-3 shadow-md sm:bottom-14 sm:left-8">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Votre espace</p>
                <p className="mt-1 text-sm font-extrabold text-brand-navy">{activeScreen.label}</p>
              </div>
              <div className="absolute right-4 top-8 flex gap-2 sm:right-8 sm:top-12">
                {mobileScreens.map((screen, index) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => setActiveScreenIndex(index)}
                    aria-label={`Afficher l’écran : ${screen.label}`}
                    aria-pressed={activeScreenIndex === index}
                    className={`h-2 rounded-full transition-all ${
                      activeScreenIndex === index ? 'w-7 bg-brand-gold' : 'w-2 bg-slate-300 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="ambition" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <ScrollReveal className="relative" direction="right">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#e8ebf3] shadow-[0_24px_60px_rgba(3,20,77,.12)]">
                <img
                  src="/images/students/graduates-nigeria.jpg"
                  alt="Trois diplômées nigérianes en toge et toque célèbrent leur parcours"
                  className="aspect-[4/3] w-full object-cover object-[50%_38%]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute -right-1 top-5 w-[42%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl sm:right-2 sm:top-8 sm:rounded-3xl sm:border-[6px]">
                <img
                  src="/images/students/graduates-ghana.jpg"
                  alt="Des diplômés ghanéens lancent leurs toques lors d’une célébration"
                  className="aspect-[1.45/1] w-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute -bottom-5 right-4 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-lg sm:right-8">
                <p className="text-xs font-bold text-slate-500">Chaque étape compte</p>
                <p className="mt-1 text-sm font-extrabold text-brand-navy">Apprendre. Comprendre. Réussir.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal className="pt-4 lg:pt-0" direction="left">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-brand-blue">Le droit ouvre des chemins</p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-brand-navy sm:text-4xl">
                À chaque ambition, le bon rythme pour apprendre.
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                La réussite se construit dans la durée. Jurika est conçue pour accompagner les étudiants en droit dans leurs révisions, avec des repères simples et des outils accessibles.
              </p>
              <div className="mt-7 space-y-4">
                {[
                  'Révisez quand vous en avez besoin.',
                  'Retrouvez cours, quiz et résultats au même endroit.',
                  'Avancez étape par étape, sans perdre votre fil.',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff3d4] text-[11px] font-black text-brand-navy">✓</span>
                    {point}
                  </div>
                ))}
              </div>
              <a href="#download" className="mt-9 inline-flex items-center gap-2 text-sm font-extrabold text-brand-navy transition hover:text-brand-blue">
                En savoir plus sur Jurika <ArrowIcon className="h-4 w-4" />
              </a>
            </ScrollReveal>
          </div>
        </section>

        <section id="matieres" className="border-y border-slate-200/80 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-brand-blue">Un univers à explorer</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">Les grandes branches du droit</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Un espace organisé pour retrouver les principales matières et approfondir les notions au fil de votre parcours.
              </p>
            </ScrollReveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                ['01', 'Droit civil', 'Personnes, famille, contrats et responsabilité.'],
                ['02', 'Droit pénal', 'Infractions, responsabilités et procédure pénale.'],
                ['03', 'Droit public', 'Institutions, droit constitutionnel et administration.'],
              ].map(([number, title, description], index) => (
                <ScrollReveal key={number} delay={index * 80}>
                  <article className="flex h-full min-h-[170px] flex-col justify-between rounded-[1.5rem] border border-slate-200 bg-[#fbfbfd] p-6 transition hover:border-brand-navy/20 hover:bg-white hover:shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black tracking-widest text-brand-gold">{number}</span>
                      <span className="h-2 w-2 rounded-full bg-brand-teal" />
                    </div>
                    <div className="mt-8">
                      <h3 className="text-lg font-extrabold text-brand-navy">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="download" className="scroll-mt-24 bg-brand-navy px-5 py-20 text-white sm:px-8 sm:py-24">
          <ScrollReveal className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm">
              <img src={logoJurika} alt="" className="h-full w-full object-contain" />
            </div>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[.2em] text-brand-gold">Apprends. Comprends. Réussis.</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Prêt à avancer dans vos études de droit&nbsp;?</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Jurika réunit des outils de révision conçus pour vous aider à apprendre avec méthode et confiance.
            </p>
            <div className="mt-8 inline-flex cursor-default items-center gap-3 rounded-2xl bg-brand-gold px-6 py-4 text-sm font-extrabold text-brand-navy shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-navy/70" />
              Application mobile bientôt disponible
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-9 text-sm text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
          <a href="#" className="flex items-center gap-3" aria-label="Jurika, retour à l’accueil">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 bg-white p-1">
              <img src={logoJurika} alt="" className="h-full w-full object-contain" />
            </span>
            <span>
              <span className="block font-extrabold text-brand-navy">Jurika</span>
              <span className="block text-[10px] font-medium text-slate-500">Apprends. Comprends. Réussis.</span>
            </span>
          </a>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-semibold">
            <button onClick={() => onNavigate('/politique-confidentialite')} className="transition hover:text-brand-navy">
              Politique de confidentialité
            </button>
            <button onClick={() => onNavigate('/guide-usage')} className="transition hover:text-brand-navy">
              Guide d’utilisation
            </button>
            <span>Support Jurika</span>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} Jurika. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
