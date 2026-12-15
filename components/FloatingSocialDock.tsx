'use client'

import { useEffect, useRef, useState } from 'react'
import { Share2, X } from 'lucide-react'
import { SocialBrandIcon, getSocialMeta } from './SocialIcons'
import { trackContactClick } from '@/lib/analytics'

const PLATFORM_ORDER = ['facebook', 'instagram', 'youtube', 'tiktok', 'x']

export function FloatingSocialDock({
  socialLinks,
}: {
  socialLinks: Record<string, string>
}) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const entries = Object.entries(socialLinks || {})
    .filter(([, url]) => typeof url === 'string' && /^https?:\/\//i.test(url.trim()))
    .sort(([a], [b]) => {
      const ia = PLATFORM_ORDER.indexOf(a.toLowerCase())
      const ib = PLATFORM_ORDER.indexOf(b.toLowerCase())
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
    })

  useEffect(() => {
    if (!open) return
    function onPointerDown(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (entries.length === 0) return null

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-8 sm:right-7"
    >
      {/* Expanded social icons list */}
      <div
        aria-hidden={!open}
        className={`flex flex-col items-end gap-2 transition-all duration-200 origin-bottom ${
          open
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-3 scale-95 opacity-0'
        }`}
      >
        {entries.map(([platform, url]) => {
          const meta = getSocialMeta(platform)
          return (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              onClick={() => trackContactClick('social', platform)}
              aria-label={`Visit Walle Smart Furniture on ${meta.label}`}
              className="group flex items-center gap-2.5 rounded-full bg-white/95 py-1.5 pl-3.5 pr-1.5 shadow-lg shadow-stone-900/15 ring-1 ring-stone-200/90 backdrop-blur-md transition-transform hover:-translate-x-0.5"
            >
              <span className="text-xs font-semibold text-stone-800">{meta.label}</span>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-colors ${meta.bgClass}`}
              >
                <SocialBrandIcon platform={platform} className="h-4 w-4" />
              </span>
            </a>
          )
        })}
      </div>

      {/* Main floating trigger button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close social channels' : 'Open official social channels'}
        className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#8B2626] text-white shadow-xl shadow-red-950/30 ring-2 ring-white/90 transition-all hover:scale-105 hover:bg-[#6D1B1B] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#8B2626]/40"
      >
        {open ? (
          <X className="h-5 w-5 transition-transform duration-200" />
        ) : (
          <Share2 className="h-5 w-5 transition-transform duration-200 group-hover:rotate-6" />
        )}
      </button>
    </div>
  )
}
