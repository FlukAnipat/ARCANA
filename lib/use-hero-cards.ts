"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const HOLD_MS = 1600;
const TRANSITION_MS = 950;

export function useHeroCards(active: boolean) {
  const [frontCard, setFrontCard] = useState(1);
  const [switchingCards, setSwitchingCards] = useState(false);
  const switchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (switchTimer.current) clearTimeout(switchTimer.current);
  }, []);

  const showCard = useCallback((next: number) => {
    if (next === frontCard || switchingCards) return;
    setSwitchingCards(true);
    setFrontCard(next);
    if (switchTimer.current) clearTimeout(switchTimer.current);
    switchTimer.current = setTimeout(() => {
      setSwitchingCards(false);
      switchTimer.current = null;
    }, TRANSITION_MS);
  }, [frontCard, switchingCards]);

  useEffect(() => {
    if (switchingCards || !active) return;
    const timer = setTimeout(() => showCard((frontCard + 1) % 3), HOLD_MS);
    return () => clearTimeout(timer);
  }, [active, frontCard, showCard, switchingCards]);

  return { frontCard, switchingCards, showCard };
}
