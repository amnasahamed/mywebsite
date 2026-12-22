import React, { useState } from 'react';
import { ExternalLink, Video, UsersRound, ScanSearch, ArrowRight, GraduationCap, Heart, FileText, Smartphone } from 'lucide-react';
import portfolio from '../../../content/portfolio.json';

const VISUALS = { teachup: GraduationCap, invitestory: Heart, clapsboard: Video, neatcv: FileText, closelist: Smartphone, weddingtracker: UsersRound, rapidseo: ScanSearch };
const categories = ['All', ...new Set(portfolio.projects.map(p => p.category))];
export const ProjectsSection: React.FC = () => {
  const [category, setCategory] = useState('All');
  const projects = portfolio.projects.filter(p => category === 'All' || p.category === category);
  return <section>
    <h2 className="font-handwriting">Useful things, built from real life.</h2>
    <p className="section-description">Products, tools and experiments from education, digital experiences and business operations. Here is what I have been building.</p>
    <div className="portfolio-filters" aria-label="Filter projects">{categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
    <div className="projects-list" aria-live="polite">
      {projects.map((project) => {
        const Icon = VISUALS[project.visual as keyof typeof VISUALS] || FileText;
        return <article className="project-card" key={project.id}>
          {project.id === 'closelist' ? <div className="project-visual project-visual-photo"><img src="/closelist/screenshot1.png" alt="CloseList invitation dashboard and guest list preview" loading="lazy"/><span>APP PREVIEW</span></div> : <div className={`project-visual project-visual-${project.visual}`} aria-hidden="true"><Icon size={46} strokeWidth={1.2}/><span>{project.category}</span><i/><i/><i/></div>}
          <div className="project-card-body">
            <div className="project-card-top"><span>{project.category}</span><span>{project.status}</span></div>
            <h3>{project.title}</h3><p>{project.summary}</p>
            <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <details className="project-details"><summary>Project details</summary><p>{project.detail}</p></details>
            <div className="project-card-action">{'url' in project && project.url ? <a className="text-action" href={project.url} target={project.url.startsWith('/') ? undefined : '_blank'} rel="noreferrer">{project.linkLabel} <ExternalLink size={16}/></a> : <a className="text-action" href="#contact">Ask about this project <ArrowRight size={16}/></a>}</div>
          </div>
        </article>;
      })}
    </div>
  </section>;
};
