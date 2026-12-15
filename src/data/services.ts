export type ServicePage = {
  slug: string;
  navTitle: string;
  metaTitle: string;
  metaDescription: string;
  label: string;
  h1: string;
  lead: string;
  sections: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    note?: string;
    items?: ({ title: string; text: string; href: string } | { projectSlug: string })[];
  }[];
  faqs: { question: string; answer: string }[];
  checkedOn?: string;
  cta: { heading: string; description: string; label: string; projectType: string };
};

export const servicePages: ServicePage[] = [
  {
    slug: 'shopify-functions-checkout',
    navTitle: 'Functions and checkout',
    metaTitle: 'Shopify Functions development and checkout customization',
    metaDescription: 'Custom Shopify Functions for discounts, payment methods, delivery options and cart validation, built in Rust by the team behind two public Functions apps.',
    label: 'Services',
    h1: 'Shopify Functions and checkout engineering',
    lead: "Discount, payment, delivery and validation rules that run inside Shopify's checkout, written as Shopify Functions instead of theme code.",
    sections: [
      {
        heading: 'What this solves',
        paragraphs: [
          'Some rules cannot be enforced in a theme, because theme code can be bypassed and the checkout is where the rule has to hold. Functions run on Shopify\'s infrastructure at the moment a cart or checkout is evaluated.',
        ],
        bullets: [
          'Hide, rename or reorder payment methods by market, product or order value, for example cash on delivery rules.',
          'Tier, wholesale and B2B pricing applied automatically at checkout.',
          'Delivery option rules by location, weight or product.',
          'Cart validation, such as minimum quantities or restricted combinations.',
        ],
      },
      {
        heading: 'Check your plan first',
        paragraphs: [
          'Shopify limits what each plan can do. We confirm the route before we scope anything.',
        ],
        bullets: [
          'Public apps that contain Functions work on every Shopify plan.',
          'Custom apps that contain Functions require Shopify Plus.',
          'Targeting individual payment method placements, and checkout UI extensions on the information, shipping and payment steps, are Shopify Plus only.',
          'Shopify Scripts stopped running on 30 June 2026, so any remaining Script logic needs a Functions equivalent.',
        ],
        note: "Checked against Shopify's documentation in {checkedOn}. Plan rules change, so we re-check before we quote.",
      },
      {
        heading: 'How we build it',
        bullets: [
          'Functions are written in Rust.',
          'Merchant-facing settings live in an embedded admin app, so your team can change rules without a developer.',
          'We test against realistic carts on development stores, including missing data, sold-out variants and stacked discounts, before anything touches a live store.',
        ],
      },
      {
        heading: 'In production today',
        paragraphs: ['Two public apps we built and publish use Functions.'],
        items: [
          {
            title: 'COD Rules',
            text: 'A payment customization Function that shows or hides cash on delivery by location, product and order value.',
            href: 'https://apps.shopify.com/cash-on-delivery-rules',
          },
          {
            title: 'Wholesale Tiers',
            text: 'A discount Function that applies tiered B2B pricing at checkout based on customer tags.',
            href: 'https://apps.shopify.com/wholesale-pricing-2',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Do we need Shopify Plus for custom checkout logic?',
        answer: 'Not always. Public apps that contain Functions work on every plan. A custom app that contains Functions needs Shopify Plus. We confirm which route fits your plan before we scope the work.',
      },
      {
        question: 'What if we still have Shopify Scripts?',
        answer: 'Scripts stopped running on 30 June 2026. Logic that depended on them has to be rebuilt as Functions or another supported feature. We can review what you had and map each rule.',
      },
      {
        question: 'Can the rules be changed without a developer?',
        answer: 'Yes, when the Function reads its settings from configuration that your team edits in an admin screen. We build that screen as part of the project.',
      },
      {
        question: 'Which Function types do you build?',
        answer: 'We have shipped payment customization and discount Functions to the App Store. We also build delivery customization and cart and checkout validation Functions, scoped case by case.',
      },
    ],
    checkedOn: 'November 2026',
    cta: {
      heading: 'Have a rule your checkout needs to enforce?',
      description: 'Describe it in a short brief.',
      label: 'Start a project brief',
      projectType: 'functions-checkout',
    },
  },
  {
    slug: 'custom-shopify-apps',
    navTitle: 'Custom apps',
    metaTitle: 'Custom Shopify app development',
    metaDescription: 'Embedded Shopify apps with Admin and Storefront API logic, webhooks and background processing, built by the team behind two public App Store apps.',
    label: 'Services',
    h1: 'Custom Shopify app development',
    lead: "Public and private embedded apps that add the logic, screens and integrations your store needs, built to Shopify's current app architecture.",
    sections: [
      {
        heading: 'When an app is the right answer',
        paragraphs: ['Theme code cannot store data, run in the background or react to events in your store. An app can.'],
        bullets: [
          'Configuration screens inside the Shopify admin for your team.',
          'Logic that runs when orders, products or customers change, using webhooks.',
          'Data synced with an ERP, CRM, warehouse or other system.',
          "Features in checkout, themes and storefronts through Shopify's extension points.",
        ],
      },
      {
        heading: 'Public or private',
        paragraphs: ['The choice changes the review, billing and support work, so we settle it first.'],
        bullets: [
          'Private apps are built for your own store or organisation.',
          "Public apps are listed on the Shopify App Store and must meet Shopify's review, billing and privacy requirements.",
        ],
      },
      {
        heading: 'How we build it',
        bullets: [
          'React interfaces embedded in the Shopify admin.',
          'GraphQL and REST Admin API integrations.',
          "Webhooks received, verified and acknowledged properly, including Shopify's mandatory privacy webhooks for public apps.",
          'Background processing for work that should not block a request.',
          'Data kept in Firebase or PostgreSQL, whichever fits the app.',
          'Git version control and development-store testing throughout.',
        ],
      },
      {
        heading: 'Built and published by us',
        paragraphs: ['Two public apps on the Shopify App Store.'],
        items: [
          {
            title: 'COD Rules',
            text: 'A public app with an embedded admin, a Rust payment customization Function and stored rules.',
            href: 'https://apps.shopify.com/cash-on-delivery-rules',
          },
          {
            title: 'Wholesale Tiers',
            text: 'A public app with an embedded admin, a Rust discount Function and a theme app block extension.',
            href: 'https://apps.shopify.com/wholesale-pricing-2',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Should we build a custom app or buy one from the App Store?',
        answer: 'If an existing app already does what you need, use it. We build when the requirement is specific to your business, when apps conflict, or when you need to own the logic and the data.',
      },
      {
        question: 'Do you maintain apps after launch?',
        answer: 'Yes. Shopify updates its APIs on a regular schedule, so apps need upkeep. We scope maintenance together with the build.',
      },
      {
        question: 'Can you take over an app someone else built?',
        answer: 'Often. We review the code, hosting and API versions first, then agree what to fix and what to keep.',
      },
    ],
    cta: {
      heading: "Have an app idea, or a requirement apps can't meet?",
      description: 'Describe it in a short brief.',
      label: 'Start a project brief',
      projectType: 'custom-app',
    },
  },
  {
    slug: 'shopify-store-development',
    navTitle: 'Store development',
    metaTitle: 'Shopify store development and custom themes',
    metaDescription: 'Custom Shopify themes, Figma-to-Shopify builds, redesigns and Shopify Plus storefronts, built around your products and the apps you already run.',
    label: 'Services',
    h1: 'Shopify store development',
    lead: 'Storefronts built to your design and your catalogue, with the cart, product and collection logic your business actually needs.',
    sections: [
      {
        heading: 'What we build',
        bullets: [
          'New stores from design files, including Figma-to-Shopify builds.',
          'Custom sections, blocks and product page logic, such as advanced variants and personalisation.',
          'Cart drawers, bundles, upsells and product recommendations.',
          'Redesigns that keep your data, URLs and apps working.',
          'Shopify Plus storefronts and checkout customisation where your plan allows it.',
        ],
      },
      {
        heading: 'Working from your design',
        paragraphs: ["We build from your design files or work alongside your designer, and raise early the places where a layout will fight Shopify's structure."],
      },
      {
        heading: 'Built to be maintained',
        bullets: [
          'Theme code organised into reusable sections and blocks your team can edit in the theme editor.',
          'Existing apps and integrations kept working, with changes tested on a development store.',
          'Performance and accessibility checked before launch.',
        ],
      },
      {
        heading: 'Recent store builds',
        items: [{ projectSlug: 'goldee-bee-storefront-automation' }],
      },
    ],
    faqs: [
      {
        question: 'Can you work from our Figma designs?',
        answer: 'Yes. Figma-to-Shopify builds are a core part of our store work.',
      },
      {
        question: 'Can you customise our existing theme instead of rebuilding?',
        answer: 'Often, yes. We review the theme first, then recommend customising it or rebuilding based on its condition.',
      },
      {
        question: 'Do you build on Shopify Plus?',
        answer: 'Yes, where your requirements call for it. Plan limits shape what is possible at checkout, so we confirm them before scoping.',
      },
    ],
    cta: {
      heading: 'Planning a build or a redesign?',
      description: 'Send a short brief.',
      label: 'Start a project brief',
      projectType: 'store-build',
    },
  },
  {
    slug: 'shopify-integrations-automation',
    navTitle: 'Integrations',
    metaTitle: 'Shopify integrations and API development',
    metaDescription: 'Connect Shopify to your ERP, CRM, shipping, payment and marketing systems with custom APIs and middleware, built on the Admin and Storefront APIs.',
    label: 'Services',
    h1: 'Shopify integrations and automation',
    lead: 'Your store connected to the systems your business already runs, with custom APIs and middleware where off-the-shelf connectors fall short.',
    sections: [
      {
        heading: 'What we connect',
        bullets: [
          'ERP, CRM, PIM and order management systems.',
          'Warehouse, inventory and accounting software.',
          'Shipping carriers and fulfilment: rates, labels and tracking.',
          'Payment gateways and payment method rules.',
          'Marketing, loyalty and review platforms.',
        ],
      },
      {
        heading: 'How data moves',
        bullets: [
          'Webhooks for real-time events, with retries and safe duplicate handling.',
          'Scheduled and background jobs for bulk syncs.',
          'GraphQL bulk operations for large catalogues.',
          'Error reporting, so a failed sync is noticed.',
        ],
      },
      {
        heading: 'Before we build',
        paragraphs: ['We map each field and each failure case first: which system is the source of truth, what happens when two edits collide, and what a failed sync should do.'],
      },
    ],
    faqs: [
      {
        question: 'Do you build custom APIs or middleware?',
        answer: 'Yes, when a direct connector is not enough, for example a small service that transforms data between your ERP and Shopify.',
      },
      {
        question: 'Which Shopify APIs do you use?',
        answer: 'The Admin API (GraphQL, and REST where needed), the Storefront API and webhooks.',
      },
      {
        question: 'Can you integrate a system we built ourselves?',
        answer: 'Yes, if it exposes an API or a reliable export. We review its documentation before we quote.',
      },
    ],
    cta: {
      heading: 'Need two systems to agree?',
      description: 'Describe them in a short brief.',
      label: 'Start a project brief',
      projectType: 'integration',
    },
  },
  {
    slug: 'shopify-migration',
    navTitle: 'Migration',
    metaTitle: 'Shopify migration from PrestaShop and WordPress',
    metaDescription: 'Move products, customers, order history and URLs to Shopify with a mapped, tested migration that protects your data and search visibility.',
    label: 'Services',
    h1: 'Migrating to Shopify',
    lead: 'Products, customers, order history, metafields and URLs moved to Shopify, with a plan to protect your data and search visibility.',
    sections: [
      {
        heading: 'What moves',
        bullets: [
          'Products, variants and images.',
          'Customers and addresses.',
          'Historical orders.',
          'Metafields and custom data.',
          'Collections and navigation.',
          'URLs, with redirects prepared before launch.',
        ],
      },
      {
        heading: 'Where we have migrated from',
        paragraphs: ['We have migrated stores from PrestaShop and WordPress. Other platforms are possible: tell us what you run and we will assess it before quoting.'],
      },
      {
        heading: 'How we protect your data and rankings',
        bullets: [
          'A field-by-field map of what goes where, agreed before any data moves.',
          'Test migrations on a development store, checked against the source.',
          'Redirects prepared so existing links keep working and search engines are told where pages moved.',
          "Order history with original dates preserved where Shopify's APIs allow.",
        ],
      },
      {
        heading: 'Migration work',
        items: [
          { projectSlug: 'fat-burners-only-migration' },
          { projectSlug: 'white-bathroom-catalog-migration' },
          { projectSlug: 'activearth-order-migration' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Will we lose our search rankings?',
        answer: 'Rankings can move during any migration. We prepare redirects and compare the new site with the old one so pages that ranked are not lost by accident, but we cannot guarantee rankings.',
      },
      {
        question: 'Can you migrate historical orders?',
        answer: "Yes. Orders can be imported with their original dates and statuses where Shopify's APIs allow. We confirm the limits for your data first.",
      },
      {
        question: 'How long does a migration take?',
        answer: 'It depends on data volume and how clean the source data is. We estimate after reviewing an export.',
      },
    ],
    cta: {
      heading: 'Planning a move to Shopify?',
      description: 'Tell us what you run today.',
      label: 'Start a project brief',
      projectType: 'migration',
    },
  },
  {
    slug: 'shopify-performance-conversion-seo',
    navTitle: 'Performance and SEO',
    metaTitle: 'Shopify performance, conversion and technical SEO',
    metaDescription: 'Faster Shopify storefronts, cleaner technical SEO and conversion work you can measure, with analytics set up so the numbers can be trusted.',
    label: 'Services',
    h1: 'Performance, conversion and technical SEO',
    lead: 'Faster storefronts, cleaner technical SEO and measured conversion work, with tracking you can trust.',
    sections: [
      {
        heading: 'What we look at',
        bullets: [
          'Core Web Vitals and theme performance.',
          'Technical SEO: structured data, canonical URLs, redirects and sitemaps.',
          'Product discovery: search, filtering and recommendations.',
          'Friction in the cart and checkout.',
          'GA4 and event tracking that matches what actually happens in the store.',
        ],
      },
      {
        heading: 'How we treat results',
        paragraphs: ['Changes to speed, layout or checkout can help conversion, but nothing guarantees it. We measure before and after, and tell you what moved and what did not.'],
      },
    ],
    faqs: [
      {
        question: 'Can you guarantee a conversion lift?',
        answer: 'No, and anyone who does is guessing. We can show you where the friction is, fix it, and measure the change.',
      },
      {
        question: 'Do you do content writing or link building?',
        answer: 'No. We focus on the technical side: how the store is built, rendered and tracked.',
      },
      {
        question: 'What do you need from us?',
        answer: 'Collaborator access to your store, analytics and Search Console, so we can measure before we change anything.',
      },
    ],
    cta: {
      heading: 'Want to know where your store loses people?',
      description: 'Describe it in a short brief.',
      label: 'Start a project brief',
      projectType: 'performance',
    },
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}
