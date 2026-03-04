'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, Globe } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { navigation, type NavigationItem } from '@/lib/data'

function DesktopDropdown({ item }: { item: NavigationItem }) {
  const [open, setOpen] = useState(false)

  if (!item.submenu) {
    return (
      <Link
        href={item.href}
        className="text-sm font-medium text-white/80 hover:text-brand-green transition-colors duration-200 uppercase tracking-wide"
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 text-sm font-medium text-white/80 hover:text-brand-green transition-colors duration-200 uppercase tracking-wide">
        {item.label}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        className={`absolute top-full left-0 mt-2 w-56 bg-dark-card border border-white/10 rounded shadow-2xl transition-all duration-200 z-50 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        {item.submenu.map((sub) => (
          <Link
            key={sub.href}
            href={sub.href}
            className="block px-4 py-3 text-sm text-white/70 hover:text-brand-green hover:bg-white/5 transition-colors duration-150 border-b border-white/5 last:border-0"
          >
            {sub.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

function MobileNav({ items, onClose }: { items: NavigationItem[]; onClose: () => void }) {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggle = (label: string) => {
    setOpenItems((prev) =>
      prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label]
    )
  }

  return (
    <nav className="flex flex-col gap-1 p-4">
      {items.map((item) => (
        <div key={item.label}>
          {item.submenu ? (
            <>
              <button
                onClick={() => toggle(item.label)}
                className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-white/80 hover:text-brand-green transition-colors uppercase tracking-wide"
              >
                {item.label}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    openItems.includes(item.label) ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openItems.includes(item.label) && (
                <div className="ml-4 border-l border-white/10 pl-4 mb-2">
                  {item.submenu.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={onClose}
                      className="block py-2 text-sm text-white/60 hover:text-brand-green transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <Link
              href={item.href}
              onClick={onClose}
              className="block px-4 py-3 text-sm font-medium text-white/80 hover:text-brand-green transition-colors uppercase tracking-wide"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-lg tracking-tight">ANDINA</span>
              <span className="text-brand-green text-xs font-semibold tracking-widest uppercase">Copper Corp</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <DesktopDropdown key={item.label} item={item} />
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Language selector */}
            <div className="hidden md:flex items-center gap-1 text-white/60 hover:text-brand-green transition-colors cursor-pointer text-sm">
              <Globe size={14} />
              <span>EN</span>
            </div>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  className="lg:hidden p-2 text-white/80 hover:text-brand-green transition-colors"
                  aria-label="Open navigation menu"
                >
                  <Menu size={22} />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-dark-card border-white/10 w-72 p-0"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                  <div className="flex flex-col leading-none">
                    <span className="text-white font-bold text-base tracking-tight">ANDINA</span>
                    <span className="text-brand-green text-xs font-semibold tracking-widest uppercase">Copper Corp</span>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="text-white/60 hover:text-white transition-colors"
                    aria-label="Close menu"
                  >
                    <X size={20} />
                  </button>
                </div>
                <MobileNav items={navigation} onClose={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
