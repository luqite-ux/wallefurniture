'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

const SLIDES = [
  {
    image: `${R2_BASE}/orig-174314081.webp`,
    alt: 'Custom Smart Steel-Wood Height Adjustable Desk manufactured by Changzhou Walle Smart Furniture Co., Ltd.',
    eyebrow: 'WALLE CRAFT',
    title: 'Custom Smart Steel-Wood Furniture Solutions',
    subtitle: 'Height Adjustable Desk, Computer Desk, Dining Table, Storage Cabinet & Display Rack',
    description:
      'We are equipped with production lines tailored for smart home brands, employ over 100 workers, and have an experienced design and pre-shipment inspection team.',
    ctaHref: '/products',
    ctaLabel: 'Explore Products',
  },
  {
    image: `${R2_BASE}/orig-174314080.webp`,
    alt: 'Steel-and-Wood Office Furniture direct from Changzhou Walle Smart Furniture factory',
    eyebrow: 'LARGE FACTORY DIRECT SUPPLY',
    title: 'Specializing in Steel-and-Wood Office Furniture',
    subtitle: 'Rich Export Experience Across USA, Canada, Europe & Japan',
    description:
      'We operate a 6,000+ square-meter automated production facility with ISO9001 & BSCI certifications, strict quality inspections, and OEM/ODM capabilities.',
    ctaHref: '/factory',
    ctaLabel: 'Factory & QC',
  },
  {
    image: `${R2_BASE}/orig-174314082.webp`,
    alt: 'Ergonomic Kids Study Desk and Compact Apartment Steel-Wood Furniture',
    eyebrow: 'OEM / ODM SOURCE MANUFACTURER',
    title: 'Ergonomic Home Office & Kids Study Furniture',
    subtitle: 'MOQ 50–100 pcs · 30-Day Standard Lead Time · Export KD Flat-Pack',
    description:
      'Designed for modern offices, compact apartments, and cross-border retail brands with customizable dimensions, tabletop finishes, and packaging.',
    ctaHref: '/contact',
    ctaLabel: 'Request Quote',
  },
]

export function HeroSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const prevSlide = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  const nextSlide = () => setIndex((i) => (i + 1) % SLIDES.length)
  const current = SLIDES[index]

  return (
    <section className="relative h-[600px] w-full overflow-hidden bg-stone-900 sm:h-[620px] lg:h-[680px]">
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        </div>
      ))}

      {/* Slide Content */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-10 lg:px-14 pt-12 pb-12 sm:pt-16 sm:pb-0">
        <div className="max-w-2xl rounded-xl bg-gradient-to-r from-black/65 via-black/50 to-black/20 p-5 sm:p-8 backdrop-blur-[2px] text-white space-y-3 sm:space-y-4">
          <p className="text-xs font-semibold tracking-[0.22em] text-stone-200 uppercase">
            {current.eyebrow}
          </p>
          {index === 0 ? (
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {current.title}
            </h1>
          ) : (
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {current.title}
            </h2>
          )}
          <p className="text-sm font-medium text-stone-100 sm:text-base">{current.subtitle}</p>
          <p className="max-w-xl text-xs leading-relaxed text-stone-200/95 sm:text-sm">
            {current.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={current.ctaHref}
              className="inline-flex items-center rounded bg-[#8B2626] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6D1B1B]"
            >
              {current.ctaLabel}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded border border-white/70 bg-black/25 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-stone-900"
            >
              Get Quotation
            </Link>
          </div>
        </div>
      </div>

      {/* Left / Right Arrows (matching original site) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-3 top-1/2 z-30 -translate-y-1/2 h-10 w-10 items-center justify-center rounded bg-black/35 text-white transition-colors hover:bg-black/60 sm:left-5"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-3 top-1/2 z-30 -translate-y-1/2 h-10 w-10 items-center justify-center rounded bg-black/35 text-white transition-colors hover:bg-black/60 sm:right-5"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-2 sm:bottom-5">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === index ? 'w-7 bg-[#8B2626]' : 'w-2 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
