import { useEffect, useState } from 'react';
import useCountUp from '@/hooks/useCountUp';

interface CountUpNumberProps {
  end: number;
  suffix?: string;
  className?: string;
  duration?: number;
  decimals?: number;
}

const CountUpNumber = ({ end, suffix = '', className = '', duration = 2000, decimals = 0 }: CountUpNumberProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const { count } = useCountUp({ 
    end, 
    duration, 
    decimals,
    trigger: isVisible 
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(`count-${end}-${suffix}`);
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [end, suffix]);

  const formatNumber = (num: number) => {
    if (decimals > 0) {
      return num.toFixed(decimals);
    }
    return Math.floor(num).toLocaleString();
  };

  return (
    <div 
      id={`count-${end}-${suffix}`}
      className={className}
    >
      {formatNumber(count)}{suffix}
    </div>
  );
};

export default CountUpNumber;