import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Route as IndexRoute } from "@/routes/index";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("uses WhatsApp only for 082 402 8550, tel links for other numbers, and a local hero image", () => {
    const IndexComponent = IndexRoute.options.component;
    expect(IndexComponent).toBeDefined();
    if (!IndexComponent) return;

    render(<IndexComponent />);

    const links = screen.getAllByRole("link");
    const whatsappLinks = links.filter((link) =>
      link.getAttribute("href")?.startsWith("https://wa.me/27824028550?text="),
    );
    expect(whatsappLinks).toHaveLength(3);
    for (const link of whatsappLinks) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }

    const hrefs = links.map((link) => link.getAttribute("href"));
    expect(hrefs).not.toContain("tel:0824028550");
    expect(hrefs).toContain("tel:0825997482");
    expect(hrefs).toContain("tel:0743631115");
    expect(hrefs).toContain("tel:0768220106");

    const heroImage = screen.getByRole("img", {
      name: /Tatana Driving School learner vehicles on the road/i,
    });
    const src = heroImage.getAttribute("src") ?? "";
    expect(src.length).toBeGreaterThan(0);
    expect(src).not.toContain("/__l5e/");
  });

  it("includes og:image and twitter:image meta tags pointing to /og-image.jpg", async () => {
    const head = IndexRoute.options.head;
    expect(head).toBeDefined();
    if (!head) return;

    const headResult = await head({} as Parameters<typeof head>[0]);
    const meta = headResult?.meta ?? [];
    const ogImage = meta.find(
      (entry) => entry != null && "property" in entry && entry.property === "og:image",
    );
    const twitterImage = meta.find(
      (entry) => entry != null && "name" in entry && entry.name === "twitter:image",
    );

    expect(ogImage).toBeDefined();
    expect(twitterImage).toBeDefined();
    expect(ogImage && "content" in ogImage ? ogImage.content : "").toMatch(/\/og-image\.jpg$/);
    expect(twitterImage && "content" in twitterImage ? twitterImage.content : "").toMatch(
      /\/og-image\.jpg$/,
    );
  });
});
