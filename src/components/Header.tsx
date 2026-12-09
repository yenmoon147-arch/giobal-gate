import { useState } from 'react';
import { Menu, PhoneCall, X } from 'lucide-react';
import { BRAND } from '../data/taxiData';

const NAV_LINKS = [
  { href: '#trang-chu', label: 'Trang chủ' },
  { href: '#dich-vu', label: 'Dịch vụ' },
  { href: '#san-bay', label: 'Sân bay & Du lịch' },
  { href: '#bang-gia', label: 'Tuyến đường' },
  { href: '#dat-xe', label: 'Liên hệ' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative sm:sticky sm:top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#00B5AD]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#trang-chu"
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#006661] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B5AD] rounded"
        >
          {BRAND.wordmark}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#006661] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#00B5AD]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Xanh SM Call CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={`tel:${BRAND.hotlineRaw}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00A8A0] hover:bg-[#006661] text-white font-bold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006661]"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span className="font-mono-tabular">{BRAND.hotlineDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#006661] hover:bg-[#E6F8F7] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="lg:hidden border-t border-[#00B5AD]/20 bg-white px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 rounded-lg text-base font-medium text-slate-800 hover:bg-[#E6F8F7] hover:text-[#006661] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
