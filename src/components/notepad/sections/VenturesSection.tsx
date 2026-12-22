import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import portfolio from '../../../content/portfolio.json';
export const VenturesSection: React.FC = () => (
  <section>
    <h2 className="font-handwriting">Building beyond the product.</h2>
    <p className="section-description">The companies, teams and products where I put technology, operations and learning into practice.</p>
    <div className="venture-list">
    {portfolio.ventures.map(v => <article key={v.title} className="venture-entry">
      <div className="venture-meta"><span>{v.period}</span><span>{v.role}</span></div>
      <h3>{v.title}</h3><p>{v.desc}</p>
      {'metrics' in v && v.metrics && <><div className="venture-metrics">{v.metrics.map(m => <div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><small className="venture-source">{v.note}</small></>}
      <div className="project-tags">{v.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      {'url' in v && v.url && <a href={v.url} className="text-action" target="_blank" rel="noreferrer">{v.linkLabel}<ArrowUpRight size={16}/></a>}
    </article>)}
    </div>
  </section>
);
