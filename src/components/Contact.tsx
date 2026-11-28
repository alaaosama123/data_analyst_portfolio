import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contact } from '@/data/portfolio';

export default function Contact() {
  const links = [
    {
      label: 'WhatsApp',
      href: contact.whatsapp,
      icon: MessageCircle,
      className: 'border-emerald-300/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-300/60',
    },
    {
      label: 'LinkedIn',
      href: contact.linkedin,
      icon: Linkedin,
      className: 'border-sky-300/30 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20 hover:border-sky-300/60',
    },
    {
      label: 'GitHub',
      href: contact.github,
      icon: Github,
      className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40',
    },
    {
      label: 'Email',
      href: `mailto:${contact.email}`,
      icon: Mail,
      className: 'border-amber-300/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:border-amber-300/60',
    },
  ];

  return (
    <section id="contact" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl bg-navy-950 px-8 py-16 text-center text-white sm:px-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">Contact</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s turn your data into answers
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-navy-300">
            Have a dataset to explore or a dashboard to build? I&apos;d love to
            hear about it. Reach out on any of the channels below.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {links.map(({ label, href, icon: Icon, className }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 rounded-lg border px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-0.5 ${className}`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </a>
            ))}
          </div>

          <p className="mt-8 text-sm text-navy-400">{contact.email}</p>
        </div>
      </div>
    </section>
  );
}
