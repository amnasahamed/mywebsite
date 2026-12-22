import React from 'react';
import portfolio from '../../../content/portfolio.json';
const MILESTONES = portfolio.journey;

export const JourneySection: React.FC = () => {
  return (
    <div className="space-y-8 text-[var(--text-main)]">

      <div className="space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold font-handwriting text-blue-900 dark:text-blue-200">
          A winding path, a curious mind.
        </h2>
        <p className="text-xs md:text-sm opacity-80 leading-relaxed">
          From computer science to operations, education, and hands-on product development.
        </p>
      </div>

      {/* Ruled Timeline */}
      <div className="relative border-l-2 border-dashed border-[var(--line-color)] ml-3 md:ml-4 pl-5 md:pl-6 space-y-6">
        {MILESTONES.map((m, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline bullet knot */}
            <div className="absolute -left-[27px] md:-left-[31px] top-1.5 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-[var(--paper-bg)] group-hover:scale-125 transition-transform" />

            {/* Period Stamp */}
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-[11px] font-bold tracking-wider text-amber-800 dark:text-amber-300">
                {m.period}
              </span>
            </div>

            {/* Title & Role */}
            <h3 className="text-base md:text-lg font-bold text-blue-950 dark:text-blue-100">
              {m.title}
            </h3>
            <div className="text-xs md:text-sm font-semibold opacity-75 font-mono mb-1.5">
              {m.role}
            </div>

            {/* Narrative text */}
            <p className="text-xs md:text-sm leading-relaxed opacity-85">
              {m.details}
            </p>
          </div>
        ))}
      </div>
      <section><h3 className="font-handwriting">Also studied</h3>{portfolio.educationAdditional.map(e => <p key={e.title} className="section-description">{e.degree}, {e.title} ({e.period})</p>)}</section>
    </div>
  );
};
