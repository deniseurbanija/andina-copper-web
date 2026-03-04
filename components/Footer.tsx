import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { navigation, footerData } from '@/lib/data'

export default function Footer() {
  const navGroups = navigation.filter((item) => item.submenu)
  const half = Math.ceil(navGroups.length / 2)
  const firstHalf = navGroups.slice(0, half)
  const secondHalf = navGroups.slice(half)

  return (
    <footer className="bg-dark border-t border-white/5" aria-label="Site footer">
      {/* Decorative brand line */}
      <div
        className="h-px w-full"
        style={{ background: 'linear-gradient(90deg, transparent, #88c651, #223573, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Col 1: Logo + description */}
          <div className="lg:col-span-1">
            <div className="flex flex-col leading-none mb-5">
              <span className="text-white font-bold text-xl tracking-tight">ANDINA</span>
              <span className="text-brand-green text-xs font-semibold tracking-widest uppercase">Copper Corp</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {footerData.description}
            </p>
            {/* Stock exchanges */}
            <div className="flex flex-wrap gap-2">
              {['TSXV: ANDC', 'OTCQX: ANDC'].map((ticker) => (
                <span
                  key={ticker}
                  className="text-xs font-mono text-brand-green border border-brand-green/30 rounded px-2 py-1"
                >
                  {ticker}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2: Contact */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-400">
                <MapPin size={16} className="text-brand-green flex-shrink-0 mt-0.5" />
                <span>{footerData.contact.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${footerData.contact.phone}`}
                  className="flex gap-3 text-sm text-gray-400 hover:text-brand-green transition-colors"
                >
                  <Phone size={16} className="text-brand-green flex-shrink-0 mt-0.5" />
                  <span>{footerData.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${footerData.contact.email}`}
                  className="flex gap-3 text-sm text-gray-400 hover:text-brand-green transition-colors"
                >
                  <Mail size={16} className="text-brand-green flex-shrink-0 mt-0.5" />
                  <span>{footerData.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation group 1 */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">
              Company
            </h3>
            <nav aria-label="Footer navigation group 1">
              <ul className="space-y-2">
                {firstHalf.map((group) => (
                  <li key={group.label}>
                    <span className="text-white/70 text-sm font-medium block mb-1">{group.label}</span>
                    {group.submenu && (
                      <ul className="ml-3 space-y-1">
                        {group.submenu.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="text-xs text-gray-500 hover:text-brand-green transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-gray-400 hover:text-brand-green transition-colors font-medium"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Col 4: Navigation group 2 */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">
              Investors
            </h3>
            <nav aria-label="Footer navigation group 2">
              <ul className="space-y-2">
                {secondHalf.map((group) => (
                  <li key={group.label}>
                    <span className="text-white/70 text-sm font-medium block mb-1">{group.label}</span>
                    {group.submenu && (
                      <ul className="ml-3 space-y-1">
                        {group.submenu.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="text-xs text-gray-500 hover:text-brand-green transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            {footerData.copyright}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={footerData.legal.disclaimer}
              className="text-gray-500 text-xs hover:text-brand-green transition-colors"
            >
              Disclaimer
            </Link>
            <Link
              href={footerData.legal.privacyPolicy}
              className="text-gray-500 text-xs hover:text-brand-green transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
