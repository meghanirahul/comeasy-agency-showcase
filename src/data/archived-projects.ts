import imageHonestWolf from '@/assets/honestwolf-VLyOvaP-.png';
import imageGuess from '@/assets/guess-D4GR63Hn.png';
import imageRagbone from '@/assets/ragbone-B0jFIX84.png';
import imageBetsyAndAdam from '@/assets/betsyandadam-DG-CBlRN.png';
import imageGuessStorefront from '@/assets/guess-storefront.png';

export const archivedProjects = [
  {
    slug: 'honest-wolf-cart-personalization',
    name: 'Honest Wolf',
    subtitle: 'Cart engineering & personalization',
    category: 'Development',
    paragraphs: [
      'A personalised cart drawer where qualifying products can be badged or embossed, with per-product attribution, validation rules, gift wrapping and in-drawer discounts.',
      'Personalization had to appear only for products carrying a specific metafield value, and the entered values had to be attached to the correct line item — including when several qualifying products sit in the same cart.',
    ],
    tags: [
      'Theme Engineering',
      'Liquid',
      'JavaScript',
      'AJAX Cart API',
      'Metafields',
      'Cart attributes',
      'Shopify Plus',
    ],
    links: ['https://www.honestwolf.co.nz'],
    image: imageHonestWolf,
  },
  {
    slug: 'shopify-plus-personalization',
    name: 'Shopify Plus personalization & recommendations',
    subtitle: 'Storefront engineering inside production Plus themes',
    category: 'Development',
    paragraphs: [
      'Implemented a recommendation and personalization application across live Shopify Plus themes — PDP and homepage carousels, search, collection filtering, bundles, quick view and cart upsells.',
      'The recommendation application consumed storefront interaction data — product views, search queries, add-to-cart events, clicks and previous orders — but often needed product data it did not hold, inside themes that already had their own cart and state logic.',
    ],
    tags: [
      'Shopify Plus',
      'Liquid',
      'JavaScript',
      'GraphQL',
      'Storefront API',
      'Admin API',
    ],
    links: [
      'https://www.guess.com.au/',
      'https://www.rag-bone.com.au/',
      'https://betsyandadam.com/',
    ],
    image: imageGuess,
  },
  {
    slug: 'b2b-multi-tier-commerce',
    name: 'Multi-tier B2B commerce implementation',
    subtitle: 'B2B, catalogs & markets',
    category: 'Development',
    paragraphs: [
      'Shopify B2B configured for one store serving three customer segments — normal, B2B and VIP — each buying the same products at different prices.',
      'Three segments needed different pricing on the same catalogue without duplicating products, and shipping cost had to respond to who was buying at checkout.',
    ],
    tags: [
      'B2B',
      'Shopify Plus',
      'Catalogs',
      'Shopify Markets',
      'Company locations',
      'Judge.me',
    ],
    links: [],
    image: imageRagbone,
  },
  {
    slug: 'octane-ai-convertflow-quiz',
    name: 'Octane AI → ConvertFlow quiz funnel',
    subtitle: 'Quiz funnel & custom result rendering',
    category: 'Integrations',
    paragraphs: [
      'Moved an Octane AI quiz funnel into ConvertFlow and built the result experience as a custom Shopify section rendered on the fly from the quiz answers.',
      'The default quiz result UI could not produce the result experience the brand wanted, and the result content had to come from Shopify rather than being duplicated inside the funnel tool.',
    ],
    tags: [
      'Integrations',
      'ConvertFlow',
      'Section Rendering API',
      'Liquid',
      'JavaScript',
      'Shopify Plus',
    ],
    links: [],
    image: imageBetsyAndAdam,
  },
  {
    slug: 'dynamic-dreamz-agency-work',
    name: 'Multi-brand storefront engineering',
    subtitle: 'Theme development & store engineering',
    category: 'Development',
    paragraphs: [
      'Custom theme development, store builds, app integrations and fixes to existing Shopify implementations across agency client stores.',
      'Agency work means arriving in codebases someone else wrote, understanding the existing implementation, and shipping changes without breaking what already runs.',
    ],
    tags: [
      'Theme Engineering',
      'Liquid',
      'JavaScript',
      'HTML',
      'CSS',
      'App integration',
    ],
    links: ['https://thesomewhereco.com/', 'https://www.naak.com/'],
    image: imageGuessStorefront,
  },
];