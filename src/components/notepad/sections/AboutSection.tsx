import React from 'react';
import { ArrowUpRight, ArrowRight, MapPin, Code2, GraduationCap, Workflow } from 'lucide-react';
import portfolio from '../../../content/portfolio.json';
import type { NotepadTab } from '../NotepadTabs';
export const AboutSection: React.FC<{onNavigate: (tab: NotepadTab) => void}> = ({onNavigate}) => (
  <section className="about-page">
    <div className="intro-grid">
      <div className="intro-copy">
        <div className="eyebrow"><span className="status-dot"/> Entrepreneur · Builder · Educator</div>
        <h1>{portfolio.profile.headline}</h1>
        <p className="intro-name">Hey, I’m Amnas <span className="hand-wave">↗</span></p>
        <p className="intro-description">{portfolio.profile.intro}</p>
        <div className="intro-actions"><button className="primary-action" onClick={() => onNavigate('projects')}>Explore my work <ArrowUpRight size={17}/></button><button className="text-action" onClick={() => onNavigate('contact')}>Leave a note <ArrowRight size={16}/></button></div>
        <div className="location-note"><MapPin size={13}/> {portfolio.profile.location} <span>·</span> Building for everywhere</div>
      </div>
      <figure className="portrait-note"><div className="photo-tape"/><img src="/media/amnas_me.webp" alt="Amnas Ahamed" width="320" height="380"/><figcaption>Builder by instinct.<br/><span>Learner, always.</span></figcaption><span className="portrait-number">01 / ME, IN MY ELEMENT</span></figure>
    </div>
    <section className="currently-note"><span className="currently-label"><span className="status-dot"/> ON MY DESK RIGHT NOW · {portfolio.updated.toUpperCase()}</span><div><h2>{portfolio.profile.nowTitle}</h2><p>{portfolio.profile.nowText}</p></div><GraduationCap size={30} strokeWidth={1.2}/></section>
    <div className="home-project-heading"><div><span className="section-label">A FEW RECENT PROJECTS</span><h2>From the notebook.</h2></div><button className="text-action" onClick={() => onNavigate('projects')}>All work <ArrowUpRight size={16}/></button></div>
    <div className="home-projects">{portfolio.projects.filter(project => 'url' in project && project.url).slice(0,4).map((project) => <a href={'url' in project ? project.url : undefined} key={project.id} className="home-project-card" target="_blank" rel="noreferrer"><span>{project.category}</span><strong>{project.title}</strong><p>{project.summary}</p><ArrowUpRight size={16}/></a>)}</div>
    <div className="section-label"><span>A FEW THINGS I CARE ABOUT</span><span>01 — 03</span></div>
    <div className="interests-grid">
      {[{icon: Code2,title:'Products with purpose',body:'Small, thoughtful tools that solve a real frustration. Built to be used, not just launched.'},{icon:Workflow,title:'Systems that make sense',body:'Turning messy workflows into clear, reliable operations with automation and a little patience.'},{icon:GraduationCap,title:'Learning by doing',body:'Helping curious people move from “what is AI?” to “look what I made.”'}].map(({icon: Icon,title,body}, i) => <article key={title}><span className="interest-number">0{i+1}</span><Icon size={21} strokeWidth={1.4}/><h3>{title}</h3><p>{body}</p></article>)}
    </div>
    <figure className="kerala-note"><img src="/media/kerala-backwaters.webp" alt="Coconut palms reflected in the quiet Kerala backwaters at dawn" loading="lazy"/><figcaption><span>A little perspective from home.</span><span>KERALA, INDIA ↗</span></figcaption></figure>
    <div className="home-project-heading"><div><span className="section-label">FROM THE MARGINS</span><h2>Things I write about.</h2></div><a className="text-action" href="/blog/">All notes <ArrowUpRight size={16}/></a></div>
    <div className="reading-list">{portfolio.reading.map(item => <a key={item.url} href={item.url}>{item.title}<ArrowUpRight size={15}/></a>)}</div>
    <div className="about-footnote"><p>Computer science roots. An MBA in Operations & Marketing.<br/>A winding path through entrepreneurship, technology, and education.</p><button className="text-action" onClick={() => onNavigate('journey')}>Read my journey <ArrowUpRight size={16}/></button></div>
  </section>
);
