import {z} from 'zod';

export const projectTypes=['Store or storefront build','Custom Shopify app','Functions or checkout logic','Integration or automation','Migration to Shopify','Performance, conversion or SEO','Technical audit','Something else'] as const;
export const platforms=['Shopify','WordPress or WooCommerce','PrestaShop','Magento','BigCommerce','Another platform','No store yet'] as const;
export const timelines=['As soon as possible','Within 1 to 3 months','In 3 to 6 months','Just exploring'] as const;
export const budgets=['Under 5,000','5,000 to 15,000','15,000 to 40,000','40,000 and above','Not sure yet'] as const;

export function projectTypeFromQuery(value:string|undefined){
  const types={
    'functions-checkout':'Functions or checkout logic',
    'custom-app':'Custom Shopify app',
    'store-build':'Store or storefront build',
    integration:'Integration or automation',
    migration:'Migration to Shopify',
    performance:'Performance, conversion or SEO',
  } as const;
  return value&&Object.prototype.hasOwnProperty.call(types,value)?types[value as keyof typeof types]:undefined;
}

const optionalChoice=(choices:readonly [string,...string[]])=>z.union([z.literal(''),z.enum(choices)]);
export const briefSchema=z.object({
  name:z.string().trim().min(1,'Please enter your name.').max(100),
  email:z.string().trim().email('Please enter a valid email address.').max(255),
  company:z.string().trim().max(200),
  store:z.union([z.literal(''),z.string().trim().url('Please enter a complete website URL.').max(2048).refine(value=>/^https?:\/\//i.test(value),'Please use an http or https website URL.')]),
  service:z.enum(projectTypes),
  platform:optionalChoice(platforms),
  timeline:optionalChoice(timelines),
  budget:optionalChoice(budgets),
  message:z.string().trim().min(1,'Please describe your requirement.').max(10000),
  agency:z.boolean(),
  _honey:z.string().max(1000),
});

export function projectBriefPayload(brief:z.infer<typeof briefSchema>,query:string){
  const validated=briefSchema.parse(brief);
  const params=new URLSearchParams(query);
  const campaign=(key:string)=>z.string().max(255).parse((params.get(key)||'').trim().slice(0,255));
  return {...validated,store:validated.store||'—',page:'/contact',
    utm_source:campaign('utm_source'),utm_medium:campaign('utm_medium'),utm_campaign:campaign('utm_campaign'),
    _subject:`Comeasy project enquiry: ${validated.service}${validated.agency?' (agency)':''}`,
    _replyto:validated.email,_template:'table',_captcha:'false',
  };
}