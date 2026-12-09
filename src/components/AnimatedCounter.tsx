import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  value,
  duration = 1600,
  className = '',
}: AnimatedCounterProps) {
  const match = value.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
  const hasMatch = Boolean(match);
  const prefix = match ? match[1] : '';
  const rawNumber = match ? match[2] : '';
  const suffix = match ? match[3] : '';
  const hasCommas = rawNumber.includes(',');
  const decimalPart = rawNumber.split('.')[1];
  const decimals = decimalPart ? decimalPart.length : 0;
  const target = rawNumber ? parseFloat(rawNumber.replace(/,/g, '')) : 0;

  const [displayValue, setDisplayValue] = useState<number>(hasMatch ? 0 : target);
  const hasAnimatedRef = useRef(false);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!hasMatch) return;

    hasAnimatedRef.current = false;
    setDisplayValue(0);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      hasAnimatedRef.current = true;
      return;
    }

    let frameId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        setDisplayValue(
          decimals > 0
            ? Number(current.toFixed(decimals))
            : Math.round(current)
        );

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setDisplayValue(target);
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const node = elementRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      startAnimation();
      return () => cancelAnimationFrame(frameId);
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      startAnimation();
      return () => cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value, duration, target, decimals, hasMatch]);

  if (!match) {
    return <span className={className}>{value}</span>;
  }

  const formattedNumber =
    decimals > 0
      ? displayValue.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : hasCommas || target >= 1000
        ? Math.round(displayValue).toLocaleString('en-US')
        : String(Math.round(displayValue));

  return (
    <span ref={elementRef} className={`tabular-nums ${className}`}>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
}
