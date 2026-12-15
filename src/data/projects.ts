import imageCodRules from '@/assets/cod-rules-qsvwTaD6.png';
import imageFatBurners from '@/assets/fatburners-CQ5Rno72.png';
import imageWhiteBathroom from '@/assets/whitebathroom.png';
import imageActivearth from '@/assets/activearth.png';
import imageGoldeeBee from '@/assets/goldeebee-uNxMi921.png';

export type Attribution = 'product' | 'individual';

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  paragraphs: string[];
  tags: string[];
  links: string[];
  attribution: Attribution;
  published: boolean;
  image?: string;
  summary?: string;
  tile?: { labels: [string, string, string]; highlightIndex: number };
  externalOnly?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'cod-rules-shopify-app',
    name: 'COD Rules by Comeasy',
    subtitle: 'Public Shopify App',
    category: 'Apps',
    paragraphs: [
      'A public Shopify App Store app that lets merchants control when Cash on Delivery appears at checkout, using rule conditions and a Shopify Payment Customization Function written in Rust.',
      "Payment method behaviour at checkout cannot be changed from the theme. The rules a merchant configures in the admin have to be evaluated inside Shopify's checkout at runtime, which means the app data model, the function input query and the function logic all have to stay in sync.",
    ],
    tags: ['Shopify Functions', 'Rust', 'Polaris', 'GraphQL'],
    links: ['https://apps.shopify.com/cash-on-delivery-rules'],
    attribution: 'product',
    published: true,
    image: imageCodRules,
    tile: { labels: ['Location', 'Product', 'Order value'], highlightIndex: 0 },
  },
  {
    slug: 'wholesale-tiers',
    name: 'Wholesale Tiers',
    subtitle: 'Public Shopify app · B2B tier pricing at checkout',
    summary:
      'Three B2B pricing tiers with per-variant prices and minimum quantities, applied automatically at checkout by a Shopify Function.',
    category: 'Apps',
    paragraphs: [],
    tags: ['Shopify Functions', 'B2B'],
    links: ['https://apps.shopify.com/wholesale-pricing-2'],
    attribution: 'product',
    published: true,
    tile: { labels: ['VIP', 'Wholesale', 'B2B'], highlightIndex: 1 },
    externalOnly: true,
  },
  {
    slug: 'fat-burners-only-migration',
    name: 'Fat Burners Only',
    subtitle: 'PrestaShop → Shopify migration',
    category: 'Migration',
    paragraphs: [
      'Migration of a high-volume supplements store from PrestaShop to Shopify — more than 200,000 customers and more than 200,000 orders.',
      'Customer and order history at this volume cannot be moved by hand; the data had to be prepared and shaped before anything was written into Shopify.',
    ],
    tags: ['Migrations', 'Migration', 'Data preparation', 'Shopify Admin'],
    links: ['https://fatburnersonly.com.au/'],
    attribution: 'individual',
    published: true,
    image: imageFatBurners,
  },
  {
    slug: 'white-bathroom-catalog-migration',
    name: 'White Bathroom',
    subtitle: 'WordPress → Shopify migration, 9,000+ products',
    paragraphs: [
      'Migrated a 9,000+ product catalogue and restructured it so colour duplicates became variants of a single Shopify product.',
      'The source data held one product per colour. In Shopify those had to collapse into a single product with colour options and variants, which meant transforming the catalogue before importing it.',
    ],
    category: 'Migration',
    tags: [
      'Migrations',
      'Admin API',
      'GraphQL',
      'Bulk mutations',
      'Custom app',
      'Data transformation',
      'WordPress',
      'Group & transform',
      'Admin API bulk mutations',
      'Shopify catalog',
    ],
    links: ['https://whitebathroom.com.au/'],
    attribution: 'individual',
    published: true,
    image: imageWhiteBathroom,
  },
  {
    slug: 'activearth-order-migration',
    name: 'Activearth Food',
    subtitle: 'Historical order migration',
    paragraphs: [
      'Migrated historical orders from WordPress to Shopify with their original dates, line items, totals, shipping methods, attributes and payment information intact.',
      'Orders carry more than totals — original creation dates, line items, delivery methods, custom attributes and payment information all had to survive the move.',
    ],
    category: 'Migration',
    tags: [
      'Migrations',
      'Admin API',
      'Custom app',
      'Order data migration',
      'Node.js',
      'WordPress orders',
      'Field mapping',
      'Custom app token',
      'Shopify orders',
    ],
    links: ['https://activearthfood.com.au/'],
    attribution: 'individual',
    published: true,
    image: imageActivearth,
  },
  {
    slug: 'goldee-bee-storefront-automation',
    name: 'Goldee Bee',
    subtitle: 'Storefront build & retention automation',
    paragraphs: [
      'Full-stack Shopify build from design concepts to a working storefront, plus Okendo and Omnisend automation for reviews and loyalty.',
      'Beyond building the storefront, review requests and loyalty communication had to fire at the right point after a purchase rather than immediately.',
    ],
    category: 'Development',
    tags: [
      'Theme Engineering',
      'Liquid',
      'JavaScript',
      'Okendo',
      'Omnisend',
      'Email automation',
    ],
    links: ['https://goldeebee.com/'],
    attribution: 'individual',
    published: true,
    image: imageGoldeeBee,
  },
];

export const publishedProjects = projects.filter((project) => project.published);

export const contact = {
  name: 'Rahul Meghani',
  email: 'meghanirahul2023.katargam@gmail.com',
  telephone: '+919408287186',
  linkedin: 'https://www.linkedin.com/in/rahul-meghani-34277b31b/',
  github: 'https://github.com/rahulmeghani0010-sudo',
  upwork: 'https://www.upwork.com/freelancers/~019353dc871814449f',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
};