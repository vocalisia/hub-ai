'use client'
import { useState, type JSX } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import Link from '@/components/CanonicalLink'
import dynamic from 'next/dynamic'
import { usePathname, useRouter } from 'next/navigation'

const Logo3D = dynamic(() => import('./Logo3D'), { ssr: false })

export default function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [langOpen, setLangOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const FLAGS: Record<string, JSX.Element> = {
    fr: (
      <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" style={{ borderRadius: '2px', display: 'block', flexShrink: 0 }}>
        <rect width="6.67" height="14" fill="#002395" />
        <rect x="6.67" width="6.67" height="14" fill="#fff" />
        <rect x="13.33" width="6.67" height="14" fill="#ED2939" />
      </svg>
    ),
    en: (
      <svg width="20" height="14" viewBox="0 0 60 40" aria-hidden="true" style={{ borderRadius: '2px', display: 'block', flexShrink: 0 }}>
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="5" />
        <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="12" />
        <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="8" />
      </svg>
    ),
    de: (
      <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" style={{ borderRadius: '2px', display: 'block', flexShrink: 0 }}>
        <rect width="20" height="4.67" fill="#000" />
        <rect y="4.67" width="20" height="4.67" fill="#DD0000" />
        <rect y="9.33" width="20" height="4.67" fill="#FFCE00" />
      </svg>
    ),
    it: (
      <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" style={{ borderRadius: '2px', display: 'block', flexShrink: 0 }}>
        <rect width="6.67" height="14" fill="#009246" />
        <rect x="6.67" width="6.67" height="14" fill="#fff" />
        <rect x="13.33" width="6.67" height="14" fill="#CE2B37" />
      </svg>
    ),
  }

  const LANGS = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
    { code: 'it', label: 'IT' },
  ]

  const NAV = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/simulateur`, label: t('simulator') },
    { href: `/${locale}/contact`, label: t('contact') },
    { href: `/${locale}/architecture`, label: t('ecosystem') },
    { href: `/${locale}/blog`, label: t('blog') },
    { href: `/${locale}/careers`, label: t('careers') },
    { href: `/${locale}/contact`, label: t('contact') },
  ]

  const switchLocale = (newLocale: string) => {
    const path = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(path)
    setLangOpen(false)
    setMobileOpen(false)
  }

  return (
    <nav
      className="sticky top-0 z-50"
      style={{
        background: 'rgba(15,15,35,0.96)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(249,115,22,0.15)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-[5%]">
        <div className="flex items-center justify-between h-[68px] gap-4">
          {/* Logo final — Minimalist hexagon + animated pulse dot (architecture metaphor) */}
          <Link href={`/${locale}`} className="flex items-center gap-2.5 group shrink-0">
            <div className="logo-v3 relative w-9 h-9 grid place-items-center transition-transform group-hover:scale-110">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden>
                <defs>
                  <linearGradient id="logo-v3-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#9333EA" />
                  </linearGradient>
                </defs>
                {/* Hexagon outline — architecture/layered metaphor */}
                <path
                  d="M20 4 L34 12 L34 28 L20 36 L6 28 L6 12 Z"
                  stroke="url(#logo-v3-grad)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fill="none"
                  className="logo-v3-hex"
                />
                {/* Central pulse dot */}
                <circle cx="20" cy="20" r="4" fill="url(#logo-v3-grad)" className="logo-v3-dot" />
                <circle cx="20" cy="20" r="4" fill="url(#logo-v3-grad)" className="logo-v3-ping" />
              </svg>
            </div>
            <span className="text-white font-bold text-[17px] tracking-tight leading-none">
              AI<span className="text-white/30 mx-0.5">·</span>
              <span style={{ background: 'linear-gradient(90deg, #F97316, #9333EA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 800 }}>DUE</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5">
            {NAV.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-gold font-semibold'
                      : 'text-white/82 hover:text-gold'
                  }`}
                  style={{ color: isActive ? '#F97316' : 'rgba(255,255,255,0.82)' }}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(173,125,78,0.35)',
                  color: '#F97316',
                }}
              >
                {FLAGS[locale] ?? null}
                {locale.toUpperCase()}
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50"
                    style={{
                      background: '#0f1648',
                      border: '1px solid rgba(173,125,78,0.3)',
                      boxShadow: '0 15px 35px rgba(0,0,0,0.45)',
                      minWidth: '130px',
                    }}
                  >
                    {LANGS.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => switchLocale(lang.code)}
                        className={`flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-left transition-all ${
                          locale === lang.code
                            ? 'text-gold bg-[rgba(173,125,78,0.15)]'
                            : 'text-white/85 hover:text-gold hover:bg-[rgba(173,125,78,0.1)]'
                        }`}
                      >
                        {FLAGS[lang.code] ?? null}
                        {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA button desktop */}
            <Link
              href={`/${locale}/contact`}
              className="hidden lg:inline-flex items-center px-5 py-2 rounded-full text-[13px] font-bold transition-opacity hover:opacity-90"
              style={{ background: '#F97316', color: '#0F0F23' }}
            >
              {t('pricing')}
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-1.5"
              aria-label="Menu"
            >
              <span
                className="block w-6 h-[2.5px] rounded-sm transition-all duration-300"
                style={{
                  background: '#F97316',
                  transform: mobileOpen ? 'translateY(7.5px) rotate(45deg)' : 'none',
                }}
              />
              <span
                className="block w-6 h-[2.5px] rounded-sm transition-all duration-300"
                style={{ background: '#F97316', opacity: mobileOpen ? 0 : 1 }}
              />
              <span
                className="block w-6 h-[2.5px] rounded-sm transition-all duration-300"
                style={{
                  background: '#F97316',
                  transform: mobileOpen ? 'translateY(-7.5px) rotate(-45deg)' : 'none',
                }}
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-1" style={{ borderTop: '1px solid rgba(173,125,78,0.18)' }}>
                {NAV.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                        isActive
                          ? 'text-gold bg-[rgba(173,125,78,0.1)]'
                          : 'text-white/82 hover:text-gold hover:bg-[rgba(173,125,78,0.08)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
