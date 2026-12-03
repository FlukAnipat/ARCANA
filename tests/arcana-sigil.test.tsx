import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ArcanaSigil } from "../app/arcana-sigil";

describe("Arcana emblem", () => {
  it("uses vector paths instead of an emoji glyph", () => {
    const markup = renderToStaticMarkup(<ArcanaSigil className="brand-icon" />);
    expect(markup).toContain("<svg");
    expect(markup).toContain('class="brand-icon"');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain("<path");
    expect(markup).not.toContain("✳");
  });
});
