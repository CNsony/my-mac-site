"use client";

import React, { useEffect, useRef, useState } from "react";

export default function FlipDigit({ value }: { value: string }) {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);
  const lastValueRef = useRef(value);

  useEffect(() => {
    if (value !== lastValueRef.current) {
      setPrevious(lastValueRef.current);
      setCurrent(value);
      setIsFlipping(true);
      lastValueRef.current = value;
      const t = setTimeout(() => setIsFlipping(false), 750);
      return () => clearTimeout(t);
    }
  }, [value]);

  const cardClass = "flip-card";

  return (
    <div className={cardClass} aria-label={`digit-${current}`}>
      {/* Base: during flip, only one upper-half should be visible to user. We draw NEW upper on base, but cover it with top-flip overlay until flip passes 50%. */}
      <div className="flip-card__top"><span className="digit">{current}</span></div>
      <div className="flip-card__bottom"><span className="digit">{isFlipping ? previous : current}</span></div>
      {/* Overlays */}
      <div className={`flip-card__top-flip ${isFlipping ? "animate" : ""}`}><span className="digit">{previous}</span></div>
      <div className={`flip-card__bottom-flip ${isFlipping ? "animate" : ""}`}><span className="digit">{current}</span></div>
    </div>
  );
}


