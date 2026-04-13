"use client";

import { useEffect, useRef, useState } from "react";

export function Counter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();

          function update(currentTime: number) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 5);
            setValue(Math.floor(easeProgress * target));
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              setValue(target);
            }
          }

          requestAnimationFrame(update);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <div ref={ref} className="text-8xl lg:text-9xl font-medium tracking-tighter leading-none mb-1">
      {value.toLocaleString()}
    </div>
  );
}
