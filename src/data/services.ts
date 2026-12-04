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
    items?: { title: string; text: string; href: string }[];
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
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}
