import { describe, it, expect } from "vitest";
import en from "@/i18n/en.json";
import es from "@/i18n/es.json";
import type { Locale } from "@/lib/i18n";
import { categoryHubs, getHubBySlug } from "@/lib/category-hubs";
import { getGuide, guideSlug } from "@/lib/guides";
import { getPart } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";

const L: Locale[] = ["en", "es"];
const hub = categoryHubs.find((h) => h.key === "operational-amplifiers")!;

describe("operational-amplifier category hub", () => {
  it("exists with localized slugs", () => {
    expect(hub).toBeTruthy();
    expect(hub.slug.en).toBe("operational-amplifiers");
    expect(hub.slug.es).toBe("amplificadores-operacionales");
  });

  it("resolves by each locale's own slug, and not cross-locale", () => {
    expect(getHubBySlug("operational-amplifiers", "en")?.key).toBe("operational-amplifiers");
    expect(getHubBySlug("amplificadores-operacionales", "es")?.key).toBe("operational-amplifiers");
    // the EN slug must not resolve under /es (prevents a wrong-language duplicate)
    expect(getHubBySlug("operational-amplifiers", "es")).toBeUndefined();
  });

  it("has non-empty bilingual content everywhere (bilingual integrity)", () => {
    for (const l of L) {
      expect(hub.title[l].length).toBeGreaterThan(10);
      expect(hub.description[l].length).toBeGreaterThan(10);
      expect(hub.h1[l].length).toBeGreaterThan(0);
      expect(hub.intro[l].length).toBeGreaterThan(30);
      for (const s of hub.overview) {
        expect(s.heading[l].length).toBeGreaterThan(0);
        expect(s.body[l].length).toBeGreaterThan(40);
      }
      for (const p of hub.selection) {
        expect(p.name[l].length).toBeGreaterThan(0);
        expect(p.why[l].length).toBeGreaterThan(15);
      }
      for (const a of hub.applications) expect(a[l].length).toBeGreaterThan(3);
      expect(hub.sourcingNote[l].length).toBeGreaterThan(20);
    }
  });

  it("EN and ES are real equivalents, not identical copies", () => {
    expect(hub.intro.en).not.toBe(hub.intro.es);
    expect(hub.h1.en).not.toBe(hub.h1.es);
  });

  it("links only to components and guides that exist (no dead links)", () => {
    for (const s of hub.relatedComponents) expect(getPart(s), `component ${s}`).toBeTruthy();
    for (const s of hub.relatedGuides) expect(getGuide(s), `guide ${s}`).toBeTruthy();
  });

  it("cites at least three authoritative https sources", () => {
    expect(hub.sources.length).toBeGreaterThanOrEqual(3);
    for (const src of hub.sources) {
      expect(src.url).toMatch(/^https:\/\//);
      expect(src.publisher.length).toBeGreaterThan(1);
    }
  });

  it("records a review date (not fabricated monitoring, just a dated review)", () => {
    expect(hub.lastReviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("op-amp guide", () => {
  const g = getGuide("what-is-an-operational-amplifier")!;

  it("exists with a localized Spanish slug resolvable both ways", () => {
    expect(g).toBeTruthy();
    expect(g.esSlug).toBe("que-es-un-amplificador-operacional");
    expect(getGuide("que-es-un-amplificador-operacional")?.slug).toBe("what-is-an-operational-amplifier");
  });

  it("guideSlug returns the localized slug per locale", () => {
    expect(guideSlug(g, "en")).toBe("what-is-an-operational-amplifier");
    expect(guideSlug(g, "es")).toBe("que-es-un-amplificador-operacional");
  });

  it("has bilingual content throughout", () => {
    for (const l of L) {
      expect(g.title[l].length).toBeGreaterThan(5);
      expect(g.summary[l].length).toBeGreaterThan(20);
      for (const s of g.sections) {
        expect(s.heading[l].length).toBeGreaterThan(0);
        expect(s.body[l].length).toBeGreaterThan(40);
      }
      expect(g.limitations[l].length).toBeGreaterThan(20);
    }
    expect(g.title.en).not.toBe(g.title.es);
  });

  it("has sources and discovery links that resolve", () => {
    expect(g.sources.length).toBeGreaterThanOrEqual(3);
    for (const s of g.sources) expect(s.url).toMatch(/^https:\/\//);
    for (const c of g.relatedComponents ?? []) expect(getPart(c)).toBeTruthy();
    expect(categoryHubs.find((h) => h.key === g.relatedHubKey)).toBeTruthy();
  });
});

describe("hreflang / canonical for localized slugs", () => {
  const localizedPaths = { en: `/categories/${hub.slug.en}`, es: `/categories/${hub.slug.es}` };

  it("EN page: canonical en; hreflang es points to the localized ES slug", () => {
    const m = buildMetadata({ locale: "en", path: localizedPaths.en, title: "t", description: "d", localizedPaths }) as {
      alternates: { canonical: string; languages: Record<string, string> };
    };
    expect(m.alternates.canonical).toBe("https://semiconductores.net/en/categories/operational-amplifiers");
    expect(m.alternates.languages.en).toBe("https://semiconductores.net/en/categories/operational-amplifiers");
    expect(m.alternates.languages.es).toBe("https://semiconductores.net/es/categories/amplificadores-operacionales");
    expect(m.alternates.languages["x-default"]).toBe("https://semiconductores.net/en/categories/operational-amplifiers");
  });

  it("ES page: Spanish canonical never points at an English URL", () => {
    const m = buildMetadata({ locale: "es", path: localizedPaths.es, title: "t", description: "d", localizedPaths }) as {
      alternates: { canonical: string };
    };
    expect(m.alternates.canonical).toBe("https://semiconductores.net/es/categories/amplificadores-operacionales");
    expect(m.alternates.canonical).not.toContain("/en/");
  });
});

describe("commercial honesty", () => {
  it("no 'verified supplier / distributor' claims remain in i18n", () => {
    const blob = (JSON.stringify(en) + JSON.stringify(es)).toLowerCase();
    expect(blob).not.toContain("verified suppliers");
    expect(blob).not.toContain("verified distributors");
    expect(blob).not.toContain("proveedores verificados");
    expect(blob).not.toContain("distribuidores verificados");
  });
});

describe("MOSFET category hub", () => {
  const m = categoryHubs.find((h) => h.key === "mosfets")!;

  it("exists and owns the catalog category slug (hub replaces the thin listing)", () => {
    expect(m).toBeTruthy();
    expect(m.slug.en).toBe("mosfets");
    expect(m.catalogCategorySlug).toBe("mosfets");
    // hub takes precedence at /categories/mosfets
    expect(getHubBySlug("mosfets", "en")?.key).toBe("mosfets");
    expect(getHubBySlug("mosfets", "es")?.key).toBe("mosfets");
  });

  it("warns against selecting a switch on gate threshold voltage alone", () => {
    expect(m.selectionNote.en.toLowerCase()).toContain("gate threshold voltage");
    expect(m.selectionNote.es.toLowerCase()).toContain("umbral de puerta");
    const thresholdParam = m.selection.find((p) => p.name.en.includes("V_GS(th)"));
    expect(thresholdParam?.why.en.toLowerCase()).toContain("not the voltage needed to fully turn it on");
  });
});

describe("MOSFET guide", () => {
  const g = getGuide("what-is-a-mosfet")!;
  it("resolves by both slugs and is bilingual throughout", () => {
    expect(g.esSlug).toBe("que-es-un-mosfet");
    expect(getGuide("que-es-un-mosfet")?.slug).toBe("what-is-a-mosfet");
    for (const l of L) for (const s of g.sections) expect(s.body[l].length).toBeGreaterThan(40);
    expect(g.relatedHubKey).toBe("mosfets");
  });
});

describe("MLCC category hub", () => {
  const m = categoryHubs.find((h) => h.key === "mlcc")!;

  it("exists beside the catalog capacitors listing (hub-beside-listing pattern)", () => {
    expect(m).toBeTruthy();
    expect(m.slug.en).toBe("mlcc");
    expect(m.slug.es).toBe("mlcc");
    expect(m.catalogCategorySlug).toBe("capacitors");
    // the hub owns /categories/mlcc; the catalog keeps /categories/capacitors
    expect(getHubBySlug("mlcc", "en")?.key).toBe("mlcc");
    expect(getHubBySlug("mlcc", "es")?.key).toBe("mlcc");
    expect(getHubBySlug("capacitors", "en")).toBeUndefined();
  });

  it("warns that real capacitance drops under DC bias (the MLCC gotcha)", () => {
    expect(m.selectionNote.en.toLowerCase()).toContain("dc bias");
    expect(m.selectionNote.es.toLowerCase()).toContain("polarización dc");
    const biasParam = m.selection.find((p) => p.name.en.toLowerCase().includes("dc-bias"));
    expect(biasParam, "a DC-bias derating selection parameter").toBeTruthy();
    expect(biasParam!.why.en.toLowerCase()).toContain("nameplate");
  });

  it("links to the Murata X7R demonstration part and the MLCC guide", () => {
    expect(m.relatedComponents).toContain("grm188r71c104ka01d");
    expect(getPart("grm188r71c104ka01d")).toBeTruthy();
    expect(getGuide("what-is-an-mlcc")).toBeTruthy();
  });
});

describe("MLCC guide", () => {
  const g = getGuide("what-is-an-mlcc")!;
  it("resolves by both slugs, is bilingual, and explains DC bias", () => {
    expect(g.esSlug).toBe("que-es-un-mlcc");
    expect(getGuide("que-es-un-mlcc")?.slug).toBe("what-is-an-mlcc");
    for (const l of L) for (const s of g.sections) expect(s.body[l].length).toBeGreaterThan(40);
    expect(g.relatedHubKey).toBe("mlcc");
    const biasSection = g.sections.find((s) => s.heading.en.toLowerCase().includes("dc bias"));
    expect(biasSection, "a DC bias section").toBeTruthy();
  });
});

describe("all category hubs — generic invariants (covers future hubs)", () => {
  it("every hub is bilingual-complete, cited, and links only to existing parts/guides", () => {
    expect(categoryHubs.length).toBeGreaterThanOrEqual(2);
    for (const h of categoryHubs) {
      for (const l of L) {
        expect(h.title[l].length, `${h.key} title ${l}`).toBeGreaterThan(8);
        expect(h.intro[l].length, `${h.key} intro ${l}`).toBeGreaterThan(30);
      }
      expect(h.title.en, `${h.key} not a copy`).not.toBe(h.title.es);
      expect(h.sources.length, `${h.key} sources`).toBeGreaterThanOrEqual(3);
      for (const src of h.sources) expect(src.url).toMatch(/^https:\/\//);
      for (const s of h.relatedComponents) expect(getPart(s), `${h.key} -> ${s}`).toBeTruthy();
      for (const s of h.relatedGuides) expect(getGuide(s), `${h.key} -> ${s}`).toBeTruthy();
    }
  });
});
