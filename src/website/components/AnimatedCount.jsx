import { useEffect, useMemo, useState } from 'react';

export function AnimatedCount({ end, suffix = '', duration = 1300 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let animationFrame;
    const started = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) animationFrame = requestAnimationFrame(tick);
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [duration, end]);

  const text = useMemo(() => value.toLocaleString(), [value]);
  return <>{text}{suffix}</>;
}
