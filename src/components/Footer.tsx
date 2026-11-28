import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contact } from '@/data/portfolio';

export default function Footer() {
  const socials = [
    { label: 'WhatsApp', href: contact.whatsapp, icon: MessageCircle },
    { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
    { label: 'GitHub', href: contact.github, icon: Github },
    { label: 'Email', href: `mailto:${contact.email}`, icon: Mail },
  ];

  return (
    <footer className="border-t border-navy-100 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <p className="text-sm font-bold tracking-tight text-navy-950">
          Alaa<span className="text-teal-500">.</span>
          <span className="ml-3 font-normal text-navy-500">Data Analyst</span>
        </p>

        <div className="flex items-center gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="rounded-lg border border-navy-100 p-2.5 text-navy-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-600"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-xs text-navy-400">
          © {new Date().getFullYear()} Alaa Osama. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
