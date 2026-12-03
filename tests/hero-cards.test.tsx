// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";
import { useHeroCards } from "../lib/use-hero-cards";

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("hero cards", () => {
  it("automatically cycles through all three cards and repeats", () => {
    const { result } = renderHook(() => useHeroCards(true));
    expect(result.current.frontCard).toBe(1);

    for (const expected of [2, 0, 1]) {
      act(() => vi.advanceTimersByTime(1600));
      expect(result.current.frontCard).toBe(expected);
      act(() => vi.advanceTimersByTime(950));
      expect(result.current.switchingCards).toBe(false);
    }
  });

  it("stops while off the landing page and resumes on return", () => {
    const { result, rerender } = renderHook(({ active }) => useHeroCards(active), {
      initialProps: { active: false },
    });
    act(() => vi.advanceTimersByTime(5000));
    expect(result.current.frontCard).toBe(1);

    rerender({ active: true });
    act(() => vi.advanceTimersByTime(1600));
    expect(result.current.frontCard).toBe(2);
  });

  it("allows choosing another card and continues rotating", () => {
    const { result } = renderHook(() => useHeroCards(true));
    act(() => result.current.showCard(0));
    expect(result.current.frontCard).toBe(0);
    act(() => vi.advanceTimersByTime(950));
    act(() => vi.advanceTimersByTime(1600));
    expect(result.current.frontCard).toBe(1);
  });
});
