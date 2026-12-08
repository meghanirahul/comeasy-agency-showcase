import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { getServicePage, servicePages } from "@/data/services";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the privacy policy page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/privacy");

    expect(matches.at(-1)?.routeId).toBe("/privacy");
  });

  it("matches the published Functions service page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/services/shopify-functions-checkout");

    expect(matches.at(-1)?.routeId).toBe("/services/$slug");
    expect(getServicePage("shopify-functions-checkout")?.h1).toBe("Shopify Functions and checkout engineering");
  });

  it("matches every published service page and resolves its data", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(servicePages).toHaveLength(6);
    for (const page of servicePages) {
      const matches = router.matchRoutes(`/services/${page.slug}`);
      expect(matches.at(-1)?.routeId).toBe("/services/$slug");
      expect(getServicePage(page.slug)).toBe(page);
    }
  });

  it("does not resolve an unknown service slug to a service page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/services/does-not-exist");

    expect(matches.at(-1)?.routeId).toBe("/services/$slug");
    expect(getServicePage("does-not-exist")).toBeUndefined();
  });
});
