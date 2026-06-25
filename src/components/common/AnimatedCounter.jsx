import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

const AnimatedCounter = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const endValue = parseInt(end.toString().replace(/,/g, ''), 10);
      if (start === endValue) return;

      let startTime = null;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        
        // Easing function: easeOutQuart
        const easeOut = 1 - Math.pow(1 - progress / (duration * 1000), 4);
        
        const currentCount = Math.min(
          Math.floor(endValue * easeOut),
          endValue
        );
        
        setCount(currentCount);

        if (progress < duration * 1000) {
          window.requestAnimationFrame(animate);
        } else {
          setCount(endValue);
        }
      };

      window.requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

export default AnimatedCounter;
