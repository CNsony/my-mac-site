"use client";

import React, { useEffect, useMemo, useState } from "react";
import FlipDigit from "./FlipDigit";

function pad2(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

export default function FlipClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const [h1, h2, m1, m2, s1, s2] = useMemo(() => {
    const h = pad2(now.getHours());
    const m = pad2(now.getMinutes());
    const s = pad2(now.getSeconds());
    return [h[0], h[1], m[0], m[1], s[0], s[1]];
  }, [now]);

  return (
    <div className="flipclock">
      <FlipDigit value={h1} />
      <FlipDigit value={h2} />
      <div className="flip-sep">:</div>
      <FlipDigit value={m1} />
      <FlipDigit value={m2} />
      <div className="flip-sep">:</div>
      <FlipDigit value={s1} />
      <FlipDigit value={s2} />
    </div>
  );
}


