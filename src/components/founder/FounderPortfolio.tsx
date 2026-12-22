import React, { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Download, Sun, Moon,
  MapPin, Menu, X, GraduationCap, Heart, PenLine, FileText, Smartphone, UsersRound,
  ScanSearch, Sparkles, Circle, Check, Play, LayoutGrid, MessageSquare, Code2,
} from 'lucide-react';
import data from '../../content/portfolio.json';
import { ContactSection } from '../notepad/sections/ContactSection';
import { ScratchpadSection } from '../notepad/sections/ScratchpadSection';
import './founder.css';

type Project = typeof data.projects[number];
const areas = ['All', ...new Set(data.projects.map(p => p.category))];
const nav = [['Work','projects'],['Ventures','ventures'],['Story','journey'],['Writing','writing'],['Contact','contact']];
const initials = (s:string) => s.split(' ').map(w=>w[0]).join('').slice(0,2);
const icons = {teachup:GraduationCap,invitestory:Heart,clapsboard:PenLine,neatcv:FileText,closelist:Smartphone,weddingtracker:UsersRound,rapidseo:ScanSearch};

function ProductArt({project}:{project:Project}) {
  if(project.id==='teachup') return <div className="fp-art fp-art-teach" aria-hidden="true"><div className="fp-art-grid"/><div className="fp-art-word">Teach<span>Up</span><ArrowUpRight/></div><div className="fp-course-ui"><div className="fp-tinybar"><Circle size={7}/><Circle size={7}/><Circle size={7}/><span>LESSON LAB</span></div><div className="fp-course-body"><div className="fp-play"><Play size={26} fill="currentColor"/></div><div><span>Lesson design</span><i/><i/></div></div><div className="fp-mini-tiles"><span><Sparkles size={12}/> AI tools</span><span><Check size={12}/> Practice</span></div></div><span className="fp-art-caption">Teach with confidence.</span></div>;
  if(project.id==='invitestory') return <div className="fp-art fp-art-invite" aria-hidden="true"><div className="fp-invite-rays"/><div className="fp-invite-paper"><span>YOU'RE INVITED</span><div className="fp-invite-monogram">S <i>&amp;</i> A</div><small>THE CELEBRATION</small><div className="fp-invite-rule"/><span>WITH LOVE</span></div><div className="fp-invite-seal"><Heart size={20}/></div><span className="fp-art-caption">A little more magic.</span></div>;
  if(project.id==='clapsboard') return <div className="fp-art fp-art-board" aria-hidden="true"><div className="fp-board-ui"><div className="fp-tinybar"><Circle size={7}/><Circle size={7}/><Circle size={7}/><span>CLAPSBOARD</span></div><svg viewBox="0 0 280 110" className="fp-board-svg"><path d="M23 85 L67 25 L115 85 Z" fill="none" stroke="#3254db" strokeWidth="3" strokeLinejoin="round"/><path d="M150 82 Q176 19 224 58" fill="none" stroke="#ff885b" strokeWidth="3" strokeLinecap="round"/><path d="M26 96 H116" stroke="#243d83" strokeWidth="2" strokeDasharray="4 4"/><text x="42" y="16" fontSize="11" fill="#243d83">Let's learn.</text></svg><div className="fp-board-pip"><img src="/media/amnas_me.webp" alt=""/></div><div className="fp-board-toolbar"><PenLine size={15}/><Circle size={15}/><LayoutGrid size={15}/></div></div><span className="fp-art-caption">Presence matters.</span></div>;
  if(project.id==='neatcv') return <div className="fp-art fp-art-cv" aria-hidden="true"><div className="fp-cv-card back"><div className="fp-cv-side"/><div className="fp-cv-lines"><b/><i/><i/><i/><i/></div></div><div className="fp-cv-card front"><div className="fp-cv-title">ALEX MORGAN</div><div className="fp-cv-small">PROFESSIONAL PROFILE</div><div className="fp-cv-lines"><b/><i/><i/><b/><i/><i/><b/><i/></div></div><span className="fp-art-caption">Better first impressions.</span></div>;
  if(project.id==='closelist') return <div className="fp-art fp-art-close" aria-hidden="true"><img src="/closelist/screenshot1.png" alt=""/><span className="fp-art-caption">One guest at a time.</span></div>;
  const Icon=icons[project.id as keyof typeof icons]||Code2;
  return <div className={'fp-art fp-art-'+project.id} aria-hidden="true"><div className="fp-art-grid"/><Icon size={55} strokeWidth={1.2}/><span className="fp-art-caption">{project.category}</span></div>;
}

function ProjectCard({project,index}:{project:Project,index:number,key?:string}) {
 return <article className="fp-project">
   <ProductArt project={project}/>
   <div className="fp-project-copy">
     <div className="fp-project-meta"><span>{String(index+1).padStart(2,'0')} / {project.category}</span><span className="fp-project-status"><span/>{project.status}</span></div>
     <div className="fp-project-title"><h3>{project.title}</h3>{'url' in project && project.url ? <a href={project.url} aria-label={'Explore '+project.title} target={project.url.startsWith('/')?undefined:'_blank'} rel="noreferrer"><ArrowUpRight size={22}/></a>:<a href="#contact" aria-label={'Ask about '+project.title}><ArrowUpRight size={22}/></a>}</div>
     <p>{project.summary}</p>
     <div className="fp-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
     <details className="fp-detail"><summary>Behind the project</summary><p>{project.detail}</p></details>
   </div>
 </article>
}

export default function FounderPortfolio() {
 const [filter,setFilter]=useState('All');
 const [more,setMore]=useState(false);
 const [menu,setMenu]=useState(false);
 const [dark,setDark]=useState(()=>{try{return localStorage.getItem('amnas-portfolio-theme')==='dark'||(!localStorage.getItem('amnas-portfolio-theme')&&localStorage.getItem('amnas-paper-theme')==='dark')}catch{return false}});
 const [scratch,setScratch]=useState(window.location.hash==='#scratchpad');
 useEffect(()=>{try{localStorage.setItem('amnas-portfolio-theme',dark?'dark':'light')}catch{}},[dark]);
 useEffect(()=>{const onHash=()=>{setMenu(false);if(window.location.hash==='#scratchpad')setScratch(true)};window.addEventListener('hashchange',onHash);if(window.location.hash){requestAnimationFrame(()=>document.getElementById(window.location.hash.slice(1))?.scrollIntoView())}return()=>window.removeEventListener('hashchange',onHash)},[]);
 const visible=data.projects.filter(p=>filter==='All'||p.category===filter);
 const shown=filter==='All'&&!more?visible.slice(0,4):visible;
 return <div className={'fp-shell'+(dark?' fp-dark':'')} id="about">
  <a className="fp-skip" href="#main-content">Skip to content</a>
  <header className="fp-header"><div className="fp-wrap fp-header-inner">
   <a className="fp-brand" href="#about" aria-label="Amnas Ahamed home"><span className="fp-mark">a<span>.</span></span><span>amnas<span className="fp-brand-accent">.</span></span></a>
   <nav className={'fp-nav'+(menu?' fp-nav-open':'')} aria-label="Main navigation">{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
   <div className="fp-head-actions"><button className="fp-icon-button" aria-label={dark?'Switch to light theme':'Switch to dark theme'} onClick={()=>setDark(!dark)}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button><a className="fp-resume" href="/images/Profile.pdf" target="_blank" rel="noreferrer"><span>Résumé</span><Download size={16}/></a><button className="fp-icon-button fp-menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={21}/>:<Menu size={21}/>}</button></div>
  </div></header>
  <main id="main-content">
   <section className="fp-wrap fp-hero" aria-labelledby="fp-name">
    <div className="fp-hero-left">
     <div className="fp-kicker"><span className="fp-live"/> BUILDER / FOUNDER / EDUCATOR <span className="fp-kicker-index">01</span></div>
     <h1 id="fp-name">Amnas<br/>Ahamed<span>.</span></h1>
     <p className="fp-hero-tagline">I turn everyday problems into products.</p>
     <p className="fp-hero-description">{data.profile.intro}</p>
     <div className="fp-hero-actions"><a className="fp-button fp-primary" href="#projects">Explore my work <ArrowDown size={19}/></a><a className="fp-button fp-outline" href="#contact">Let's talk <ArrowUpRight size={17}/></a></div>
     <div className="fp-location"><MapPin size={15}/>{data.profile.location}<span>·</span><span>Building for everywhere.</span></div>
    </div>
    <div className="fp-hero-right">
     <figure className="fp-portrait">
       <div className="fp-portrait-grid" aria-hidden="true"/>
       <img src="/media/amnas_me.webp" alt="Portrait of Amnas Ahamed" width="320" height="380" fetchPriority="high"/>
       <figcaption><span>ROOTED IN KERALA.<br/>CURIOUS ABOUT EVERYTHING.</span><span>AA<span className="fp-accent">.</span></span></figcaption>
     </figure>
     <div className="fp-current"><div className="fp-current-head"><span className="fp-live"/> CURRENT FOCUS <span>{data.updated}</span></div><p>{data.profile.nowTitle}</p><div className="fp-focus-line"><span>01 Education</span><span>02 Products</span><span>03 Systems</span></div></div>
    </div>
   </section>
   <section className="fp-wrap fp-work" id="projects">
     <div className="fp-section-heading"><div><span className="fp-overline">01 / SELECTED WORK</span><h2>Things I've built<span>.</span></h2></div><p>Practical products, real frustrations, and a few experiments along the way.</p></div>
     <div className="fp-filters" aria-label="Filter projects">{areas.map(area=><button key={area} type="button" aria-pressed={filter===area} onClick={()=>{setFilter(area);setMore(area!=='All')}}>{area}</button>)}</div>
     <div className="fp-projects" aria-live="polite">{shown.map(project=><ProjectCard key={project.id} project={project} index={data.projects.findIndex(p=>p.id===project.id)}/>)}</div>
     {filter==='All'&&<button className="fp-more" type="button" onClick={()=>setMore(!more)}>{more?'Show featured work':'Explore all '+data.projects.length+' projects'} <ArrowDown size={17} className={more?'fp-rotate':''}/></button>}
   </section>
   <section className="fp-companies" id="ventures"><div className="fp-wrap">
     <div className="fp-section-heading"><div><span className="fp-overline">02 / THE COMPANIES</span><h2>Beyond the product<span>.</span></h2></div><p>Building teams, businesses and systems that make technology useful.</p></div>
     <div className="fp-venture-list">{data.ventures.map((v,i)=><article className={'fp-venture'+(i===0?' fp-venture-featured':'')} key={v.title}>
       <div className="fp-venture-name"><div className="fp-venture-mark">{initials(v.title)}<span>.</span></div><div><span>{v.period}</span><h3>{v.title}</h3><small>{v.role}</small></div></div>
       <div className="fp-venture-body"><p>{v.desc}</p>{'metrics' in v&&v.metrics&&<><div className="fp-metrics">{v.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><small className="fp-metric-note">{v.note}</small></>}</div>
       {'url' in v&&v.url?<a className="fp-venture-link" href={v.url} target="_blank" rel="noreferrer" aria-label={'Visit '+v.title}><ArrowUpRight size={22}/></a>:<span/>}
     </article>)}</div>
   </div></section>
   <section className="fp-wrap fp-story" id="journey">
     <div className="fp-section-heading"><div><span className="fp-overline">03 / THE PATH</span><h2>Always in motion<span>.</span></h2></div><p>Computer science, business operations, education and everything in between.</p></div>
     <div className="fp-story-grid"><div className="fp-timeline">{data.journey.slice(0,5).map((m,i)=><article key={i}><span className="fp-time">{m.period}</span><div><h3>{m.title}</h3><small>{m.role}</small><p>{m.details}</p></div></article>)}<details className="fp-history"><summary>Full career journey <ArrowDown size={15}/></summary>{data.journey.slice(5).map((m,i)=><article key={i}><span className="fp-time">{m.period}</span><div><h3>{m.title}</h3><small>{m.role}</small><p>{m.details}</p></div></article>)}{data.educationAdditional.map(e=><article key={e.title}><span className="fp-time">{e.period}</span><div><h3>{e.title}</h3><small>{e.degree}</small></div></article>)}</details></div>
     <aside className="fp-side-story"><figure><img src="/media/esp32_build.webp" alt="A small ESP32 display prototype with a breadboard" loading="lazy"/><figcaption>01 / Small experiments. Real curiosity.</figcaption></figure><figure><img src="/media/kerala-backwaters.webp" alt="Kerala backwaters at sunrise" loading="lazy"/><figcaption>02 / A little perspective from home.</figcaption></figure><a className="fp-button fp-outline" href="/images/Profile.pdf" target="_blank" rel="noreferrer">Download my résumé <Download size={17}/></a></aside></div>
   </section>
   <section className="fp-wrap fp-writing" id="writing"><div className="fp-section-heading"><div><span className="fp-overline">04 / THINKING OUT LOUD</span><h2>Notes from the journey<span>.</span></h2></div><a className="fp-text-link" href="/blog/">All writing <ArrowUpRight size={17}/></a></div><div className="fp-articles">{data.reading.map((a,i)=><a key={a.url} href={a.url}><span>NOTE {String(i+1).padStart(2,'0')}</span><h3>{a.title}</h3><ArrowUpRight size={22}/></a>)}</div></section>
   <section className="fp-contact" id="contact"><div className="fp-wrap fp-contact-grid"><div><span className="fp-overline">05 / SAY HELLO</span><h2>Good ideas start<br/>somewhere<span>.</span></h2><p>Have a project, an interesting problem, or something we can build together?</p><div className="fp-socials"><a href="https://www.linkedin.com/in/amnasahamed/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={21}/></a><a href="https://github.com/amnasahamed" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={21}/></a><a href="mailto:amnaskt05@gmail.com" aria-label="Email"><Mail size={21}/></a></div></div><div className="fp-embedded-contact"><ContactSection/></div></div></section>
   <section id="scratchpad" className="fp-wrap fp-scratch"><button className="fp-scratch-button" type="button" aria-expanded={scratch} onClick={()=>setScratch(!scratch)}><PenLine size={19}/> A scratchpad for your own ideas <ArrowDown size={18} className={scratch?'fp-rotate':''}/></button>{scratch&&<div className="fp-embedded-contact"><ScratchpadSection/></div>}</section>
  </main>
  <footer className="fp-footer"><div className="fp-wrap"><a className="fp-brand" href="#about"><span className="fp-mark">a<span>.</span></span><span>amnas<span className="fp-brand-accent">.</span></span></a><span>© {new Date().getFullYear()} Amnas Ahamed · Made in Kerala</span><a href="#about" className="fp-text-link">Back to top ↑</a></div></footer>
 </div>
}
