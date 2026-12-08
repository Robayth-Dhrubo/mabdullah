import { render, screen } from "@testing-library/react";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";

import { SectionHead } from "@/components/site/section";
import { LocaleProvider } from "@/lib/i18n";
import { routeTree } from "@/routeTree.gen";
import { services } from "@/lib/services";
import { useLocalized } from "@/lib/i18n";

const dictionary = {
  "Our services": "আমাদের সেবা",
  "Overseas manpower recruitment": "বিদেশে জনশক্তি নিয়োগ",
  Construction: "নির্মাণ",
};

function withBangla(node: React.ReactNode) {
  return (
    <LocaleProvider locale="bn" dictionary={dictionary}>
      {node}
    </LocaleProvider>
  );
}

describe("Bangla rendering", () => {
  it("translates a section heading through the dictionary", () => {
    render(
      withBangla(<SectionHead eyebrow="Our services" title="Untranslated" />),
    );
    expect(screen.getByText("আমাদের সেবা")).toBeDefined();
    // Anything with no entry falls back to its English rather than blanking.
    expect(screen.getByText("Untranslated")).toBeDefined();
  });

  it("translates page content through useLocalized", () => {
    function Probe() {
      const localised = useLocalized(services);
      return <p>{localised[0]?.title}</p>;
    }
    render(withBangla(<Probe />));
    expect(screen.getByText("বিদেশে জনশক্তি নিয়োগ")).toBeDefined();
  });

  it("has a Bangla twin for every public page", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    for (const path of [
      "/",
      "/jobs",
      "/apply",
      "/contact",
      "/training",
      "/about",
    ]) {
      const bangla = path === "/" ? "/bn" : `/bn${path}`;
      const matches = router.matchRoutes(bangla);
      expect(matches.at(-1)?.routeId, `${bangla} should match a page`).not.toBe(
        rootRouteId,
      );
    }
  });
});
