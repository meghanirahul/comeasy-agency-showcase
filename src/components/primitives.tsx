import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

/** Neutral small chip. `line` renders the underlined service-list style. */
export function Tag({ children, variant = 'chip' }: { children: ReactNode; variant?: 'chip' | 'line' }) {
  return variant === 'line' ? <li className="tag-line">{children}</li> : <span className="tag">{children}</span>;
}

export function FAQAccordion({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return <Accordion type="single" collapsible>{items.map((item, i) => <AccordionItem key={item.question} value={`faq-${i}`}><AccordionTrigger>{item.question}</AccordionTrigger><AccordionContent>{item.answer}</AccordionContent></AccordionItem>)}</Accordion>;
}

export type Evidence = 'verified' | 'benchmark' | 'illustrative';
const evidenceText: Record<Evidence, string> = { verified: 'Verified result', benchmark: 'Industry benchmark', illustrative: 'Illustrative example' };

/** A number is never shown without its evidence label. */
export function ProofStat({ value, label, source, evidence }: { value: string; label: string; source?: string; evidence: Evidence }) {
  return <div className="proof-stat"><span className="eyebrow"><span className="status-dot" />{evidenceText[evidence]}</span><strong>{value}</strong><span>{label}</span>{source && <span>Source: {source}</span>}</div>;
}
