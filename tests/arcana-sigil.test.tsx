import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ArcanaSigil, ArrowIcon, BackIcon, CloseIcon, DownIcon, SparkleIcon, TurnIcon } from "../app/arcana-sigil";

describe("Arcana emblem", () => {
  it("uses vector paths instead of an emoji glyph", () => {
    const markup = renderToStaticMarkup(<ArcanaSigil className="brand-icon" />);
    expect(markup).toContain("<svg");
    expect(markup).toContain('class="brand-icon"');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain("<path");
    expect(markup).not.toContain("✳");
  });
  it("renders navigation and decoration as monochrome SVG, not emoji", () => {
    for (const Icon of [ArrowIcon, BackIcon, DownIcon, TurnIcon, CloseIcon, SparkleIcon]) {
      const markup = renderToStaticMarkup(<Icon />);
      expect(markup).toContain("<svg");
      expect(markup).toContain("<path");
      expect(markup).toContain('aria-hidden="true"');
      expect(markup).not.toMatch(/[↗↻✦✧]/u);
    }
    expect(renderToStaticMarkup(<SparkleIcon outline />)).toContain('fill="none"');
  });
});
