
import React, { useEffect, useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  threshold?: number; // Between 0 and 1
  className?: string;
  delay?: number; // In ms
}

const ScrollReveal = ({ 
  children, 
  threshold = 0.1, 
  className = "", 
  delay = 0 
}: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visibleRef.current) {
          visibleRef.current = true;
          setTimeout(() => {
            ref.current?.classList.add('visible');
          }, delay);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -100px 0px' // Adjust this value to control when the animation triggers
      }
    );

    const currentRef = ref.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, delay]);

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
