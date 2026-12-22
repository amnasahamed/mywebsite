import React, {useEffect, useState} from 'react';
import {ArrowUpRight, ArrowDown, Download, Linkedin, Github, Menu, X} from 'lucide-react';
import data from '../../content/portfolio.json';
import { ContactSection } from '../notepad/sections/ContactSection';
import { ScratchpadSection } from '../notepad/sections/ScratchpadSection';
import './editorial.css';

const sections=[['Archive','projects'],['Ventures','ventures'],['Notes','writing'],['About','journey'],['Contact','contact']];
type Item=typeof data.projects[number];
function linkFor(project:Item){return 'url' in project && project.url ? project.url : '#contact'}
function targetFor(project:Item){return linkFor(project).startsWith('/')||linkFor(project).startsWith('#')?undefined:'_blank'}
const projectFor=(id:string)=>data.projects.find(p=>p.id===id)!;
export default function EditorialPortfolio(){
 const [menu,setMenu]=useState(false);
 const compact=new URLSearchParams(location.search).get("layout")!=="archive";
 const [filter,setFilter]=useState('All');
 const [scratch,setScratch]=useState(location.hash==='#scratchpad');
 const [expanded,setExpanded]=useState<string|null>(null);
 const cats=['All',...new Set(data.projects.map(p=>p.category))];
 const projects=data.projects.filter(p=>filter==='All'||p.category===filter);
 useEffect(()=>{const onHash=()=>{setMenu(false);if(location.hash==='#scratchpad')setScratch(true)};window.addEventListener('hashchange',onHash);if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());return()=>window.removeEventListener('hashchange',onHash)},[]);
 return <div className={"ed-shell"+(compact?" ed-compact":"")} id="about">
  <a className="ed-skip" href="#ed-main">Skip to content</a>
  <header className="ed-header"><div className="ed-wrap ed-header-inner">
    <a className="ed-brand" href="#about" aria-label="Amnas Ahamed home"><span className="ed-brand-mark">aa<span>.</span></span><span>Amnas Ahamed KT<small>INDEPENDENT WEBSITE</small></span></a>
    <nav className={'ed-nav'+(menu?' is-open':'')} aria-label="Main navigation">{sections.map(([name,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{name}</a>)}</nav>
    <a className="ed-resume" href="/images/Profile.pdf" target="_blank" rel="noreferrer">Profile <Download size={15}/></a>
    <button className="ed-menu" aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?<X size={22}/>:<Menu size={22}/>}</button>
  </div></header>
  <main id="ed-main" className="ed-wrap">
   <section className="ed-intro">
     <div className="ed-intro-copy">
       <div className="ed-label ed-intro-label"><span>Personal archive</span><span>Updated {data.updated}</span></div>
       <h1>Amnas{compact?" ":<br/>}<em>Ahamed.</em></h1>
       <p className="ed-intro-line">{compact?<span>Founder, product builder and educator.</span>:<>I build companies.<br/>And I still build the products.</>}</p>
       <p className="ed-bio">I'm a co-founder and CTO of <a href="https://clapslearn.com/about-us" target="_blank" rel="noreferrer">Claps Learn</a> and founder of <a href="https://www.baseofstars.com/about" target="_blank" rel="noreferrer">Base of Stars</a>. My work spans education, software, creative technology and the systems that keep businesses running.</p>
       <div className="ed-intro-links"><a href="#projects">The things I've made <ArrowDown size={15}/></a><a href="https://www.linkedin.com/in/amnasahamed/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a><a href="#contact">Say hello <ArrowUpRight size={15}/></a></div>
     </div>
     <figure className="ed-portrait"><img src="/media/amnas_me.webp" alt="Amnas Ahamed" width={800} height={800} fetchPriority="high"/><figcaption><span>AMNAS AHAMED KT</span><span>KOZHIKODE, KERALA</span></figcaption></figure>
   </section>
   <div className="ed-thinline"><span>Education</span><b>·</b><span>Entrepreneurship</span><b>·</b><span>Creative technology</span><span className="ed-from">FROM KERALA, FOR EVERYWHERE.</span></div>
   <section className="ed-section" id="projects">
     <div className="ed-section-lead"><span className="ed-index">01 / WORK</span><div><h2>{compact?"Projects":"A working archive"}<span>.</span></h2><p>Products, projects and smaller experiments. Some are businesses; others started with a frustration I wanted to solve.</p></div><span className="ed-count">{String(data.projects.length).padStart(2,'0')} entries</span></div>
     {!compact&&<div className="ed-feature-grid">
       <a className="ed-feature ed-feature-teach" href="https://teachup.in/" target="_blank" rel="noreferrer">
         <div className="ed-feature-image ed-teach-image"><div className="ed-feature-typography"><span>EDUCATION / TEACHUP</span><strong>Make a<br/>better class.</strong><small>Teaching in a digital world.</small></div><img src="/editorial/teachup-film.webp" alt="Still from the Tomorrow’s Class TeachUp campaign film" width="600" height="1066" loading="eager"/></div>
         <div className="ed-feature-caption"><div><h3>TeachUp</h3><p>Practical AI and online teaching for Malayalam educators.</p></div><ArrowUpRight size={21}/></div>
         <span className="ed-caption-label">Visual: TeachUp campaign film, December 2026.</span>
       </a>
       <a className="ed-feature ed-feature-close" href="/closelist">
         <div className="ed-feature-image ed-close-image"><img src="/editorial/closelist.webp" alt="CloseList iOS application mockup, from the published app page" loading="eager"/></div>
         <div className="ed-feature-caption"><div><h3>CloseList</h3><p>A calmer way to work through a guest list.</p></div><ArrowUpRight size={21}/></div>
         <span className="ed-caption-label">Visual: published CloseList product mockup.</span>
       </a>
     </div>}
     <div className="ed-archive-top"><div className="ed-label">Complete index</div><div className="ed-filters" aria-label="Filter project archive">{cats.map(c=><button type="button" aria-pressed={filter===c} key={c} onClick={()=>{setFilter(c);setExpanded(null)}}>{c}</button>)}</div></div>
     <div className="ed-project-list" aria-live="polite">{projects.map(project=>{const i=data.projects.indexOf(project);return <article className="ed-project-row" key={project.id}>
        <span className="ed-row-index">{String(i+1).padStart(2,'0')}</span><div className="ed-row-title"><h3>{project.title}</h3><p>{project.summary}</p></div><span className="ed-row-category">{project.category}<small>{project.status}</small></span><button className="ed-expand" type="button" aria-expanded={expanded===project.id} aria-label={'Details for '+project.title} onClick={()=>setExpanded(expanded===project.id?null:project.id)}>{expanded===project.id?'−':'+'}</button><a href={linkFor(project)} target={targetFor(project)} rel="noreferrer" className="ed-row-link" aria-label={'Open '+project.title}><ArrowUpRight size={21}/></a>
        {expanded===project.id&&<div className="ed-row-details"><p>{project.detail}</p><span>{project.tags.join(' · ')}</span></div>}
     </article>})}</div>
   </section>
   <section className="ed-section" id="ventures"><div className="ed-section-lead"><span className="ed-index">02 / COMPANIES</span><div><h2>The ventures<span>.</span></h2><p>The businesses and teams behind the work.</p></div></div>
    {data.ventures.map((v,i)=><article className={'ed-venture'+(!i?' ed-venture-lead':'')} key={v.title}><div className="ed-venture-name"><span>{v.period} / {v.role}</span><h3>{v.title}</h3></div><div className="ed-venture-copy"><p>{v.desc}</p>{'metrics' in v&&v.metrics&&<div className="ed-metrics"><div>{v.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><small>{v.note}</small></div>}{'url' in v&&v.url&&<a href={v.url} target="_blank" rel="noreferrer">{v.linkLabel} <ArrowUpRight size={15}/></a>}</div></article>)}
   </section>
   <section className="ed-section" id="writing"><div className="ed-section-lead"><span className="ed-index">03 / NOTES</span><div><h2>Outside the roadmap<span>.</span></h2><p>Experiments, notes and the things that keep me curious.</p></div><a className="ed-section-link" href="/blog/">All writing <ArrowUpRight size={16}/></a></div>
    <div className="ed-notes-grid"><figure><img src="/media/esp32_build.webp" alt="ESP32 display and breadboard prototype" loading="lazy"/><figcaption>Hardware experiment / a notification display for website conversations.</figcaption></figure><figure><img src="/media/huddle_global.webp" alt="Amnas with people at the Huddle Global event" loading="lazy"/><figcaption>Meeting other builders / Huddle Global.</figcaption></figure><div className="ed-reading"><span className="ed-label">From the blog</span>{data.reading.map(a=><a href={a.url} key={a.title}>{a.title}<ArrowUpRight size={18}/></a>)}<p>Notes from the intersection of building websites, education and practical AI.</p></div></div>
   </section>
   <section className="ed-section" id="journey"><div className="ed-section-lead"><span className="ed-index">04 / ABOUT</span><div><h2>How I got here<span>.</span></h2><p>Computer science, operations, education, and the long process of learning by making.</p></div><a className="ed-section-link" href="/images/Profile.pdf" target="_blank" rel="noreferrer">Full résumé <Download size={16}/></a></div><div className="ed-journey"><div>{data.journey.slice(0,5).map((j,i)=><article key={i}><span>{j.period}</span><div><h3>{j.title}</h3><small>{j.role}</small><p>{j.details}</p></div></article>)}<details><summary>More of the journey <ArrowDown size={16}/></summary>{data.journey.slice(5).map((j,i)=><article key={i}><span>{j.period}</span><div><h3>{j.title}</h3><small>{j.role}</small><p>{j.details}</p></div></article>)}{data.educationAdditional.map(e=><article key={e.title}><span>{e.period}</span><div><h3>{e.title}</h3><small>{e.degree}</small></div></article>)}</details></div><figure><img src="/media/kerala-backwaters.webp" alt="Kerala backwaters at sunrise" loading="lazy"/><figcaption>Kerala / a little perspective from home.</figcaption></figure></div></section>
   <section className="ed-section ed-contact" id="contact"><div className="ed-contact-copy"><span className="ed-index">05 / GET IN TOUCH</span><h2>Let's talk<span>.</span></h2><p>If you're building something interesting, I'd like to hear about it.</p><div className="ed-social"><a href="https://www.linkedin.com/in/amnasahamed/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a><a href="https://github.com/amnasahamed" target="_blank" rel="noreferrer">Github <ArrowUpRight size={15}/></a><a href="mailto:amnaskt05@gmail.com">Email <ArrowUpRight size={15}/></a></div></div><div className="ed-contact-form"><ContactSection/></div></section>
   <section id="scratchpad" className="ed-section ed-scratch"><button type="button" aria-expanded={scratch} onClick={()=>setScratch(!scratch)}>A scratchpad for your own ideas <span>{scratch?'−':'+'}</span></button>{scratch&&<div className="ed-contact-form"><ScratchpadSection/></div>}</section>
  </main>
  <footer className="ed-footer"><div className="ed-wrap"><span>© {new Date().getFullYear()} AMNAS AHAMED</span><span>INDEPENDENT PERSONAL SITE · MADE IN KERALA</span><a href="#about">BACK TO TOP ↑</a></div></footer>
 </div>
}
