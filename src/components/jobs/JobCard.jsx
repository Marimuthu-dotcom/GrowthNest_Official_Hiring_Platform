import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  Clock,
  Leaf,
  MapPin,
  Monitor,
  Sparkles,
} from 'lucide-react';

// Reuse your existing image imports (adjust relative path if JobCard is in src/components/jobs/)
import ReactLogo from '../../assets/images/React.png';
import NodejsLogo from '../../assets/images/Nodejs.png';
import SystemDesignLogo from '../../assets/images/SystemDesign.png';
import PostgreSQLLogo from '../../assets/images/PostgreSQL.png';
import TailwindcssLogo from '../../assets/images/Tailwindcss.png';
import CloudLogo from '../../assets/images/cloud.png';
import UILogo from '../../assets/images/UI.png';

const skillLogoMap = {
  react: ReactLogo,
  'react.js': ReactLogo,
  node: NodejsLogo,
  'node.js': NodejsLogo,
  nodejs: NodejsLogo,
  'system design': SystemDesignLogo,
  postgresql: PostgreSQLLogo,
  postgres: PostgreSQLLogo,
  mysql: PostgreSQLLogo,
  sql: PostgreSQLLogo,
  'tailwind css': TailwindcssLogo,
  tailwind: TailwindcssLogo,
  tailwindcss: TailwindcssLogo,
  cloud: CloudLogo,
  devops: CloudLogo,
  'ui/ux': UILogo,
  figma: UILogo,
  design: UILogo,
};

function getSkillLogo(skill) {
  const key = String(skill || '').trim().toLowerCase();
  if (skillLogoMap[key]) return skillLogoMap[key];
  // Partial match fallback (e.g. "React 19" -> ReactLogo)
  const matchedKey = Object.keys(skillLogoMap).find((k) => key.includes(k));
  return matchedKey ? skillLogoMap[matchedKey] : null;
}

export function JobCard({ job }) {
  const [saved, setSaved] = useState(Boolean(job.saved));
  const skills = Array.isArray(job.skills) ? job.skills.slice(0, 4) : [];

  return (
    <article className="group flex flex-col justify-between bg-canvas rounded-2xl border border-border-hairline p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-brand-forest/35">
      <div>
        {/* Top Row: Department, Type & Bookmark */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-brand-forest text-[11px] font-medium border border-emerald-200/80">
              <Leaf className="w-3 h-3" aria-hidden="true" />
              <span>{job.department}</span>
            </span>

            {job.type && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-saffron/25 text-brand-ochre-dark text-[11px] font-semibold border border-brand-saffron/40">
                {job.type}
              </span>
            )}

            {job.isNew !== false && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-brand-forest text-[11px] font-semibold">
                <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                <span>New</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSaved((prev) => !prev)}
            aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
            aria-pressed={saved}
            className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer ${
              saved
                ? 'bg-brand-forest text-white border-brand-forest'
                : 'bg-canvas text-ink-secondary border-border-hairline hover:border-brand-forest/40 hover:text-brand-forest'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Job Title */}
        <h3 className="font-display text-lg sm:text-xl font-bold text-ink tracking-tight leading-snug mb-2 group-hover:text-brand-forest transition-colors">
          <Link to={`/candidate/jobs/${job.id}`} className="focus:outline-none">
            {job.title}
          </Link>
        </h3>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-ink-secondary mb-3">
          {job.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
              <span>{job.location}</span>
            </span>
          )}
          {job.workMode && (
            <>
              <span aria-hidden="true" className="text-border-strong">·</span>
              <span className="inline-flex items-center gap-1">
                <Monitor className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                <span>{job.workMode}</span>
              </span>
            </>
          )}
          {job.experience && (
            <>
              <span aria-hidden="true" className="text-border-strong">·</span>
              <span className="inline-flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                <span>{job.experience}</span>
              </span>
            </>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2 mb-4">
          {job.description || job.summary}
        </p>

        {/* Skill Pills with Hover Logo Popup */}
        {skills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mb-4">
            {skills.map((skill, idx) => {
              const logo = getSkillLogo(skill);
              return (
                <span
                  key={skill}
                  className={`relative group/skill inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors cursor-default ${
                    idx === 0
                      ? 'bg-sky-50 text-sky-700 border-sky-200/80'
                      : 'bg-canvas text-ink-secondary border-border-hairline hover:border-brand-forest/40 hover:text-ink'
                  }`}
                >
                  {skill}

                  {/* Floating Logo Popup on Hover */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 flex items-center justify-center w-11 h-11 p-1.5 rounded-xl bg-canvas border border-border-hairline shadow-lg opacity-0 scale-75 translate-y-1 transition-all duration-200 ease-out group-hover/skill:opacity-100 group-hover/skill:scale-100 group-hover/skill:translate-y-0"
                  >
                    {logo ? (
                      <img
                        src={logo}
                        alt={`${skill} logo`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="font-mono text-xs font-bold text-brand-forest">
                        {skill.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    {/* Little pointer arrow */}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-canvas border-r border-b border-border-hairline rotate-45"
                    />
                  </span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Row */}
      <div className="pt-3.5 border-t border-border-hairline flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{job.postedDate || job.postedAt || 'Recently posted'}</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-surface text-ink-secondary text-[11px] font-medium border border-border-hairline">
            Fast-Track Review
          </span>
        </div>

        <Link
          to={`/candidate/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-forest hover:bg-brand-forest-hover text-white text-xs font-semibold transition-all duration-200 shadow-sm shrink-0"
        >
          <span>Apply now</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export default JobCard;