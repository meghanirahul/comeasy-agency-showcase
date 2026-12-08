import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { AttributionLabel, CTA, PageHeading, metadata } from '@/components/agency';
import { FAQAccordion } from '@/components/primitives';
import { Button } from '@/components/ui/button';
import { publishedProjects } from '@/data/projects';
import { getServicePage } from '@/data/services';
import { absoluteUrl, SITE_URL } from '@/lib/site';

export const Route = createFileRoute('/services/$slug')({
  loader: ({ params }) => {
    const page = getServicePage(params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, params }) => {
    const path = `/services/${params.slug}`;
    const base = metadata({
      title: loaderData?.metaTitle ?? 'Service not found',
      description: loaderData?.metaDescription ?? "The page you're looking for doesn't exist or has moved.",
      path,
      noindex: !loaderData,
    });
    if (!loaderData) return base;
    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Services', item: absoluteUrl('/services') },
        { '@type': 'ListItem', position: 3, name: loaderData.navTitle, item: absoluteUrl(path) },
      ],
    };
    const service = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: loaderData.h1,
      description: loaderData.metaDescription,
      provider: { '@type': 'Organization', name: 'Comeasy', url: SITE_URL },
    };
    const faq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: loaderData.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    };
    return {
      ...base,
      scripts: [breadcrumb, service, faq].map((schema) => ({
        type: 'application/ld+json',
        children: JSON.stringify(schema),
      })),
    };
  },
  component: ServicePage,
  errorComponent: ServiceError,
  notFoundComponent: ServiceNotFound,
});

function ServicePage() {
  const page = Route.useLoaderData();
  return <main id="main" tabIndex={-1}>
    <div className="container service-breadcrumb">
      <nav aria-label="Breadcrumb">
        <ol>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services" activeOptions={{exact:true}}>Services</Link></li>
          <li><span aria-current="page">{page.navTitle}</span></li>
        </ol>
      </nav>
    </div>
    <PageHeading label={page.label} title={page.h1} description={page.lead} />
    <div className="container service-detail">
      <article className="service-content">
        {page.sections.filter((section) => !section.items || section.items.some((item) => !('projectSlug' in item) || publishedProjects.some((project) => project.slug === item.projectSlug && !project.externalOnly))).map((section) => <section className="service-section" key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          {section.items && <div className="service-production">{section.items.map((item) => {
            if ('projectSlug' in item) {
              const project = publishedProjects.find((candidate) => candidate.slug === item.projectSlug && !candidate.externalOnly);
              if (!project) return null;
              return <div className="service-production-item" key={project.slug}>
                <AttributionLabel type={project.attribution} />
                <h3>{project.name}</h3>
                <p>{project.summary ?? project.paragraphs.at(-1)}</p>
                <Link to="/work/$slug" params={{ slug: project.slug }}>Read the case study <ArrowUpRight aria-hidden="true" /></Link>
              </div>;
            }
            return <div className="service-production-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href={item.href} target="_blank" rel="noopener noreferrer">View {item.title} on the Shopify App Store <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            </div>;
          })}</div>}
          {section.note && <p className="service-plan-note">{section.note.replace('{checkedOn}', page.checkedOn ?? '')}</p>}
        </section>)}
        <section className="service-section service-faq">
          <h2>Questions</h2>
          <FAQAccordion items={page.faqs} />
        </section>
      </article>
    </div>
    <CTA heading={page.cta.heading} description={page.cta.description} buttonLabel={page.cta.label} search={{ type: page.cta.projectType }} />
  </main>;
}

function ServiceNotFound() {
  return <main id="main" tabIndex={-1}>
    <PageHeading label="404" title="Page not found" description="The page you're looking for doesn't exist or has moved." />
    <div className="container service-detail"><Button asChild variant="agency"><Link to="/">Back to home</Link></Button></div>
  </main>;
}

function ServiceError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return <main id="main" tabIndex={-1}>
    <PageHeading label="Services" title="This page didn't load" description="Something went wrong on our end. You can try refreshing or head back home." />
    <div className="container service-detail service-error-actions">
      <Button variant="agency" onClick={() => { router.invalidate(); reset(); }}>Try again</Button>
      <Button asChild variant="outline"><Link to="/">Go home</Link></Button>
    </div>
  </main>;
}
