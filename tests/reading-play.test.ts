import { describe, expect, it } from "vitest";
import { getPlayQuestions } from "../lib/reading-play";
import type { Category } from "../lib/reading";

const categories: Category[] = ["love", "fortune", "career", "future"];

describe("optional reading activities", () => {
  it("offers nine complete questions for every category without mutating the set", () => {
    for (const category of categories) {
      const questions = getPlayQuestions(category);
      expect(questions).toHaveLength(9);
      expect(new Set(questions.map((question) => question.id)).size).toBe(9);
      expect(questions.find((question) => question.id === "color")).toBeDefined();
      for (const question of questions) {
        expect(question.prompt.length).toBeGreaterThan(8);
        expect(question.options).toHaveLength(3);
        for (const option of question.options) {
          expect(option.label.length).toBeGreaterThan(0);
          expect(option.reply.length).toBeGreaterThan(20);
        }
      }
      expect(getPlayQuestions(category)).toEqual(questions);
    }
  });

  it("starts with different, category-specific prompts", () => {
    expect(new Set(categories.map((category) => getPlayQuestions(category)[0].prompt)).size).toBe(4);
    expect(getPlayQuestions("career")[0].prompt).toContain("งาน");
    expect(getPlayQuestions("love")[0].prompt).toContain("คิดถึง");
  });
});
