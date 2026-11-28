import { Code2, Database, Table2 } from 'lucide-react';
import { skills } from '@/data/portfolio';

const highlights = [
  {
    icon: Database,
    title: 'End-to-End Projects',
    text: 'From raw tables to polished dashboards — I own every step of the analysis pipeline.',
  },
  {
    icon: Table2,
    title: 'Story-Driven Analysis',
    text: 'Every dataset tells a story, and EDA is where that story starts. I find the narrative in the numbers.',
  },
  {
    icon: Code2,
    title: 'Business Impact',
    text: 'My reports and queries are built to answer real business questions, not just display data.',
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">About Me</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Turning data into decisions
          </h2>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-navy-800">
              I am a Data Analyst who turns raw data into clear, actionable
              insights. I work on end-to-end projects — from data cleaning and
              exploration to dashboards and reports.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-navy-700">
              Every dataset tells a story, and EDA is where that story starts.
              My approach is hands-on: I design the database, clean the data,
              ask the right questions, and present findings that people can
              actually act on.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-xl border border-navy-100 bg-navy-50/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-navy-900/5"
                >
                  <Icon className="h-6 w-6 text-teal-600" />
                  <h3 className="mt-3 font-semibold text-navy-950">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="skills" className="scroll-mt-24 lg:col-span-2">
            <div className="rounded-2xl bg-navy-950 p-8 text-white">
              <h3 className="text-lg font-semibold">Skills &amp; Tools</h3>
              <p className="mt-1 text-sm text-navy-300">What I work with every day</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-navy-100 transition-colors duration-200 hover:border-teal-400/50 hover:bg-white/10"
                  >
                    <skill.icon className="h-3.5 w-3.5 text-teal-300" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
