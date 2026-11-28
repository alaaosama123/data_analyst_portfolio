import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { contact } from '@/data/portfolio';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-navy-100 bg-white/90 shadow-sm backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          className={`text-lg font-bold tracking-tight transition-colors duration-300 ${
            scrolled || open ? 'text-navy-950' : 'text-white'
          }`}
        >
          Alaa<span className="text-teal-500">.</span>
        </a>

        <div className="hidden items-center gap-8 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-300 ${
                scrolled ? 'text-navy-700 hover:text-teal-600' : 'text-navy-200 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-teal-400 px-4 py-2 text-sm font-semibold text-navy-950 transition-all duration-300 hover:bg-teal-300"
          >
            Hire Me
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className={`sm:hidden ${scrolled || open ? 'text-navy-950' : 'text-white'}`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-navy-100 bg-white px-6 pb-4 pt-2 sm:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-medium text-navy-700 hover:text-teal-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-lg bg-teal-400 px-4 py-2.5 text-center text-sm font-semibold text-navy-950"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
