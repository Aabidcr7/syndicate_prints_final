import { useState, useEffect, useRef } from 'react';

interface UseCounterAnimationOptions {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  prefix?: string;
}

export const useCounterAnimation = <T extends HTMLElement = HTMLDivElement>(options: UseCounterAnimationOptions) => {
  const {
    start = 0,
    end,
    duration = 2000,
    delay = 0,
    suffix = '',
    prefix = ''
  } = options;

  const [count, setCount] = useState(start);
  const [isAnimating, setIsAnimating] = useState(false);
  const countRef = useRef<T | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = countRef.current;
    if (!element || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          setTimeout(() => {
            setIsAnimating(true);
            
            const startTime = Date.now();
            const startValue = start;
            const endValue = end;
            const totalDuration = duration;

            const updateCount = () => {
              const currentTime = Date.now();
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / totalDuration, 1);

              // Easing function for smooth animation
              const easeOutQuart = 1 - Math.pow(1 - progress, 4);
              const currentCount = Math.floor(startValue + (endValue - startValue) * easeOutQuart);

              setCount(currentCount);

              if (progress < 1) {
                requestAnimationFrame(updateCount);
              } else {
                setCount(endValue);
                setIsAnimating(false);
              }
            };

            requestAnimationFrame(updateCount);
          }, delay);
        }
      },
      {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [start, end, duration, delay]);

  const formatNumber = (num: number): string => {
    let formattedNum = num.toString();
    
    // Add commas for thousands
    if (num >= 1000) {
      formattedNum = num.toLocaleString();
    }
    
    return `${prefix}${formattedNum}${suffix}`;
  };

  return {
    countRef,
    displayValue: formatNumber(count),
    isAnimating,
    currentCount: count
  };
};
