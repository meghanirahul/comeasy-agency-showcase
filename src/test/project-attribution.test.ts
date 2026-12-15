import { describe, expect, it } from 'vitest';
import { publishedProjects } from '@/data/projects';

describe('published project attribution', () => {
  it('publishes the requested six projects in display order', () => {
    expect(publishedProjects.every((project) => project.published)).toBe(true);
    expect(publishedProjects.map((project) => project.name)).toEqual([
      'COD Rules by Comeasy',
      'Wholesale Tiers',
      'Fat Burners Only',
      'White Bathroom',
      'Activearth Food',
      'Goldee Bee',
    ]);
  });

  it('uses the requested attribution labels for products and client projects', () => {
    expect(publishedProjects.map(({ name, attribution }) => [name, attribution])).toEqual([
      ['COD Rules by Comeasy', 'product'],
      ['Wholesale Tiers', 'product'],
      ['Fat Burners Only', 'individual'],
      ['White Bathroom', 'individual'],
      ['Activearth Food', 'individual'],
      ['Goldee Bee', 'individual'],
    ]);
  });

  it('links Wholesale Tiers directly to the specified app listing without a case page', () => {
    const wholesaleTiers = publishedProjects.find((project) => project.slug === 'wholesale-tiers');
    expect(wholesaleTiers?.links).toEqual(['https://apps.shopify.com/wholesale-pricing-2']);
    expect(wholesaleTiers?.externalOnly).toBe(true);
  });
});