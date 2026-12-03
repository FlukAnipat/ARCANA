import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { TarotArtwork } from "../app/tarot-artwork";
import { tarotCards } from "../lib/reading";

describe("illustrated tarot faces", () => {
  it("renders a distinct scene for every Major Arcana card", () => {
    const scenes = tarotCards.map((card) => {
      const markup = renderToStaticMarkup(<TarotArtwork card={card} />);
      expect(markup).toContain(`ภาพประกอบไพ่${card.name}`);
      expect(markup).toContain("<svg");
      expect(markup).toContain("<path");
      return markup.replaceAll(/id="[^"]+"|url\(#.*?\)/g, "");
    });
    expect(new Set(scenes).size).toBe(22);
  });
});
