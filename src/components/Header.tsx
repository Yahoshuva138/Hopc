import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../data/churchData';

interface HeaderProps {
  language: Language;
  onOpenPrayerModal: () => void;
}

export function Header({ language, onOpenPrayerModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: language === 'en' ? 'About' : 'పరిచయం' },
    { href: '#gatherings', label: language === 'en' ? 'Gatherings' : 'కూడికలు' },
    { href: '#messages', label: language === 'en' ? 'Messages' : 'సందేశాలు' },
    { href: '#visit', label: language === 'en' ? 'Visit' : 'సందర్శించండి' },
  ];

  const ctaLabel = language === 'en' ? 'Prayer Request' : 'ప్రార్థన విన్నపం';

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DFD7]/90 bg-[#FAF9F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-5 md:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#141E2B] whitespace-nowrap shrink-0"
        >
          House of Prayer
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label={language === 'en' ? 'Primary navigation' : 'ప్రధాన నావిగేషన్'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#47505C]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E3A5F] hover:text-[#141E2B] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + menu button (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPrayerModal}
            className="hidden md:inline-flex items-center justify-center bg-[#1E3A5F] px-4 py-2 text-sm font-medium text-white rounded-md hover:bg-[#162B47] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-md text-[#141E2B] hover:bg-[#EAE6DE] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E3DFD7] bg-[#FAF9F7] px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-[#E3DFD7]/70">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#1E242B] hover:text-[#1E3A5F] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPrayerModal();
            }}
            className="mt-4 w-full min-h-[44px] bg-[#1E3A5F] px-4 py-2.5 text-sm font-medium text-white rounded-md hover:bg-[#162B47] transition-colors cursor-pointer"
          >
            {ctaLabel}
          </button>
        </nav>
      )}
    </header>
  );
}
