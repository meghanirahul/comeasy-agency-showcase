import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight, Menu, X, ShoppingBag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { contact, type Project } from '@/data/projects';
import { Tag } from '@/components/primitives';
import { SITE_NAME, DEFAULT_OG_IMAGE, absoluteUrl } from '@/lib/site';
import founder from '@/assets/founder.png';
import fullstack from '@/assets/fullstack.png';
import manager from '@/assets/manager.jpg';
import developerOne from '@/assets/developer-one.jpg';
import developerTwo from '@/assets/developer-two.jpg';

export const team = [
 { role: 'Founder & CEO', image: founder, name: 'Komal Meghani' },
 { role: 'General Manager', image: manager, name: 'Rahul Meghani' },
 { role: 'Shopify Fullstack Developer', image: fullstack, name: 'Vinay Gurram' },
 { role: 'Shopify Developer', image: developerOne, name: 'Prakash Shrivastav' },
 { role: 'Shopify Developer', image: developerTwo, name: 'Laxmi Ravichandran' },
];
const appProofLinks = [
 { label: 'COD Rules', href: 'https://apps.shopify.com/cash-on-delivery-rules' },
 { label: 'Wholesale Tiers', href: 'https://apps.shopify.com/wholesale-pricing-2' },
];
export const services = [
 { title: 'Store and storefront engineering', description: 'Custom themes, Figma-to-Shopify builds, redesigns and Shopify Plus storefronts, built around your products and the apps you already run.', tags: ['Custom themes', 'Figma to Shopify', 'Shopify Plus'] },
 { title: 'Custom Shopify apps', description: 'Public and private embedded apps with Admin and Storefront API logic, webhooks, background processing and merchant dashboards.', tags: ['Embedded apps', 'GraphQL', 'Webhooks'], proof: { label: 'Built by us:', links: appProofLinks } },
 { title: 'Functions and checkout', description: "Discount, payment, delivery and validation rules that run inside Shopify's checkout, written as Shopify Functions.", tags: ['Shopify Functions', 'Payment rules', 'Discounts'], proof: { label: 'In production:', links: appProofLinks.map((link, i) => ({ ...link, label: `${link.label} (${i === 0 ? 'payment' : 'discounts'})` })) } },
 { title: 'Integrations and automation', description: 'Your store connected to ERP, CRM, shipping, payment and marketing systems, with custom APIs and middleware where off-the-shelf connectors fall short.', tags: ['Admin API', 'Storefront API', 'ERP and CRM'] },
 { title: 'Migration and data', description: 'Products, customers, order history, metafields and URLs moved to Shopify, with a plan to protect your data and search visibility.', tags: ['PrestaShop', 'WordPress', 'Order history'] },
 { title: 'Performance, conversion and SEO', description: 'Faster storefronts, cleaner technical SEO and measured conversion work, with tracking you can trust.', tags: ['Core Web Vitals', 'Technical SEO', 'GA4'] },
];
export function Brand() { return <Link to="/" className="wordmark" aria-label="Comeasy home"><span className="logo-symbol" aria-hidden>c</span>comeasy<span className="text-primary">.</span></Link>; }
export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our work', to: '/work' },
  { label: 'About us', to: '/about' },
] as const;
export const headerCta = { label: 'Start a project', to: '/contact' } as const;
export function Header() {
 const [open,setOpen]=useState(false);
 const headerRef=useRef<HTMLElement>(null);
 const triggerRef=useRef<HTMLButtonElement>(null);
 const panelRef=useRef<HTMLElement>(null);
 const pathname=useRouterState({select:s=>s.location.pathname});
 useEffect(()=>{setOpen(false);},[pathname]);
 useEffect(()=>{
  if(!open)return;
  panelRef.current?.querySelector<HTMLElement>('a')?.focus();
  const onKey=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){setOpen(false);triggerRef.current?.focus();return;}
   if(e.key!=='Tab'||!panelRef.current||!triggerRef.current)return;
   const items=[triggerRef.current,...panelRef.current.querySelectorAll<HTMLElement>('a')];
   const first=items[0]!,last=items[items.length-1]!;
   const i=items.indexOf(document.activeElement as HTMLElement);
   if(e.shiftKey&&(i<=0)){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&(i===items.length-1||i===-1)){e.preventDefault();first.focus();}
  };
  const onDown=(e:PointerEvent)=>{if(headerRef.current&&!headerRef.current.contains(e.target as Node))setOpen(false);};
  document.addEventListener('keydown',onKey);document.addEventListener('pointerdown',onDown);
  return ()=>{document.removeEventListener('keydown',onKey);document.removeEventListener('pointerdown',onDown);};
 },[open]);
 const links=(cls?:string)=>navItems.map(n=><Link key={n.to} to={n.to} className={cls} data-nav={n.label} activeOptions={{exact:n.to==='/'}} onClick={()=>setOpen(false)}>{n.label}</Link>);
 return <header ref={headerRef} className="site-header"><div className="container header-inner"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{links('nav-link')}</nav><Button asChild variant="agency" className="header-cta"><Link to={headerCta.to} data-cta="header-start-project">{headerCta.label} <ArrowUpRight/></Link></Button><Button ref={triggerRef} variant="ghost" size="icon" className="mobile-menu-trigger" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</Button>{open&&<nav ref={panelRef} id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{links()}<Button asChild variant="agency" className="mobile-nav-cta"><Link to={headerCta.to} onClick={()=>setOpen(false)}>{headerCta.label} <ArrowUpRight/></Link></Button></nav>}</div></header>;
}
export function Footer() { return <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Brand/><p className="footer-description">A Shopify engineering studio in Surat, India, working with brands and agencies worldwide.</p></div><div className="footer-links"><strong>Explore</strong><Link to="/services">Services</Link><Link to="/work">Our work</Link><Link to="/about">Our team</Link><Link to="/contact">Contact</Link></div><div className="footer-links"><strong>Start a conversation</strong><a href={`mailto:${contact.email}`}>Email us <ArrowUpRight className="inline size-3"/></a><a href={`https://wa.me/${contact.telephone.replace('+','')}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight className="inline size-3"/></a><span>Surat, India · Working globally</span></div></div><div className="footer-bottom"><span className="footer-legal"><span>© 2026 Comeasy. All rights reserved.</span><Link to="/privacy">Privacy policy</Link></span><span>Shopify engineering studio.</span></div></div></footer>; }
export function CTA({heading="Have a Shopify requirement that a theme or an app can't cover?",description='Send a short brief. We reply by email.',buttonLabel='Start a project brief',to='/contact',search}:{heading?:React.ReactNode;description?:string;buttonLabel?:string;to?:'/contact'|'/work'|'/services'|'/about';search?:{type:string}}) { return <section className="cta-band"><div className="container cta-inner"><div><h2>{heading}</h2><p>{description}</p></div><Button asChild variant="ink" size="lg"><Link to={to} {...(search?{search}:{})}>{buttonLabel} <ArrowUpRight/></Link></Button></div></section>; }
export function SectionHeading({number,label,title,children}:{number:string;label:string;title:string;children?:React.ReactNode}) { return <div className="section-heading"><div><div className="eyebrow"><span className="section-number">{number} /</span>{label}</div><h2>{title}</h2></div>{children}</div>; }
const serviceSlugs:Record<string,string>={
 'Store and storefront engineering':'shopify-store-development',
 'Custom Shopify apps':'custom-shopify-apps',
 'Functions and checkout':'shopify-functions-checkout',
 'Integrations and automation':'shopify-integrations-automation',
 'Migration and data':'shopify-migration',
 'Performance, conversion and SEO':'shopify-performance-conversion-seo',
};
export function ServiceGrid({ headingLevel: Heading = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
 return <><ol className="service-index">{services.map((service, i) => {
  const slug=serviceSlugs[service.title];
  return <li className="service-row" key={service.title}>
   <span className="service-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
   <div className="service-copy"><Heading>{service.title}</Heading><p>{service.description}</p>{slug&&<Link to="/services/$slug" params={{slug}} className="service-read-more" aria-label={`${service.title}: read more`}>Read more</Link>}{service.proof && <p className="service-proof">{service.proof.label}{service.proof.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<span className="sr-only"> (opens in a new tab)</span></a>)}</p>}</div>
   <div className="service-tags">{service.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}</div>
  </li>;
 })}</ol><div className="service-audit"><p>Not sure where to start? A Shopify technical audit is a good first step.</p><Button asChild variant="outline"><Link to="/contact">Request an audit</Link></Button></div></>;
}
export function AttributionLabel({type}:{type:'product'|'individual'}) { return <div className={`project-attribution ${type}`}><span className="attribution-dot" aria-hidden="true"/>{type==='product'?'Comeasy product':'Delivered by Rahul Meghani'}</div>; }
export function ProductTile({ labels, highlightIndex }: { labels: [string, string, string]; highlightIndex: number }) {
 return <div className="product-tile" aria-hidden="true">{labels.map((label, i) => <span key={label} className={`product-tile-bar${i === highlightIndex ? ' product-tile-highlight' : ''}`}>{label}</span>)}</div>;
}
export function ProjectCard({project}:{project:Project}) {
 const content = <><div className="project-image">{project.tile?<ProductTile labels={project.tile.labels} highlightIndex={project.tile.highlightIndex}/>:project.image?<img src={project.image} alt={`${project.name} project`} loading="lazy" width={700} height={450}/>:<div className="project-noimage"><ShoppingBag size={38} strokeWidth={1}/>{project.name}</div>}<span className="project-open" aria-hidden="true"><ArrowUpRight size={18}/></span></div><div className="project-meta"><div><AttributionLabel type={project.attribution}/><h3>{project.name}</h3><p>{project.subtitle}</p>{project.summary&&<p className="project-summary">{project.summary}</p>}</div><Tag>{project.category}</Tag></div></>;
 if(project.externalOnly){const url=project.links[0];if(!url)return null;return <a href={url} target="_blank" rel="noopener noreferrer" className="project-card" aria-label={`${project.name} (opens in a new tab)`}>{content}<span className="sr-only">(opens in a new tab)</span></a>;}
 return <Link to="/work/$slug" params={{slug:project.slug}} className="project-card" aria-label={project.name}>{content}</Link>;
}
export function TeamGrid() { return <div className="team-grid">{team.map((t,i)=><article className="team-card" key={i}><img className="team-image" src={t.image} alt={t.role} width={768} height={1024} loading="lazy"/><h3>{t.role}</h3><p>{t.name}</p></article>)}</div>; }
export function Approach() { return <ol className="approach-grid">{[{title:'Understand',description:'We read your theme, apps, data and checkout before proposing anything, then write down what will change and what will not.'},{title:'Build',description:"Work is built on a development store in small, reviewable steps, using Shopify's own extension points instead of theme workarounds."},{title:'Launch',description:'We test the states that break in production, such as sold-out variants, discount stacking and slow connections, before anything goes live.'},{title:'Hand over',description:'We document what we built so your team can run it, and stay available for fixes and the next iteration.'}].map((s,i)=><li className="approach-step" key={s.title}><span className="step-index">0{i+1}</span><h3>{s.title}</h3><p>{s.description}</p></li>)}</ol>; }
export function PageHeading({label,title,description}:{label:string;title:string;description:string}) { return <div className="container page-heading reveal"><div className="eyebrow"><span className="status-dot"/>{label}</div><h1>{title}</h1><p>{description}</p></div>; }
export function metadata({title,description,path,image=DEFAULT_OG_IMAGE,imageAlt='Comeasy — Independent Shopify agency',noindex=false}:{title:string;description:string;path:string;image?:string;imageAlt?:string;noindex?:boolean}) { const t=`${title} — ${SITE_NAME}`;const url=absoluteUrl(path);const img=absoluteUrl(image);return {meta:[{title:t},{name:'description',content:description},...(noindex?[{name:'robots',content:'noindex'}]:[]),{property:'og:title',content:t},{property:'og:description',content:description},{property:'og:url',content:url},{property:'og:type',content:'website'},{property:'og:site_name',content:SITE_NAME},{property:'og:locale',content:'en_GB'},{property:'og:image',content:img},{property:'og:image:width',content:'1200'},{property:'og:image:height',content:'630'},{property:'og:image:alt',content:imageAlt},{name:'twitter:card',content:'summary_large_image'},{name:'twitter:title',content:t},{name:'twitter:description',content:description},{name:'twitter:image',content:img}],links:[{rel:'canonical',href:url}]}; }
export function HeroCheckoutFlow() {
 const steps:[string,string?][]=[['Cart'],['Discounts','Wholesale Tiers · discount Function'],['Delivery'],['Payment','COD Rules · payment customization Function'],['Order']];
 return <div className="checkout-card"><p className="checkout-title">Where our apps run in a Shopify checkout</p><ol className="checkout-flow" aria-label="Simplified checkout flow showing where Wholesale Tiers and COD Rules run">{steps.map(([step,chip])=><li key={step}><span className="checkout-node" aria-hidden="true"/><div><span className="checkout-step">{step}</span>{chip&&<span className="checkout-chip">{chip}</span>}</div></li>)}</ol><p className="checkout-caption">Simplified. Both apps run inside Shopify's checkout, not in the theme.</p></div>;
}
