import React, { useState, useEffect, useRef } from 'react';
import './Counter.css';

const Counter = ({ 
  targetNumber = 1000,
  duration = 2000,
  prefix = '',
  suffix = '',
  startNumber = 0,
  autoStart = true,
  formatNumber = true,
  animationType = 'easeOut',
  textColor = '#333333',
  fontSize = '48px',
  fontWeight = 'bold',
  backgroundColor = 'transparent',
  borderRadius = '8px',
  padding = '20px',
  showSeparator = true,
  separator = ',',
  decimalPlaces = 0
}) => {
  const [currentNumber, setCurrentNumber] = useState(startNumber);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const counterRef = useRef(null);
  const animationRef = useRef(null);

  // Format number with separators
  const formatNumberWithSeparators = (num) => {
    if (!formatNumber) return num.toString();
    
    const parts = num.toFixed(decimalPlaces).split('.');
    parts[0] = showSeparator 
      ? parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator)
      : parts[0];
    
    return parts.join('.');
  };

  // Animate counter
  const animateCounter = () => {
    if (isAnimating || hasAnimated) return;
    
    setIsAnimating(true);
    const startTime = Date.now();
    const startValue = startNumber;
    const endValue = targetNumber;
    const totalChange = endValue - startValue;

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);
    const linear = (t) => t;

    const easingFunctions = {
      easeOut: easeOutQuart,
      easeOutCubic: easeOutCubic,
      easeOutQuad: easeOutQuad,
      linear: linear
    };

    const easingFunction = easingFunctions[animationType] || easeOutQuart;

    const updateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easingFunction(progress);
      const currentValue = startValue + (totalChange * easedProgress);
      
      setCurrentNumber(currentValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(updateCounter);
      } else {
        setCurrentNumber(endValue);
        setIsAnimating(false);
        setHasAnimated(true);
      }
    };

    animationRef.current = requestAnimationFrame(updateCounter);
  };

  // Intersection Observer for auto-start
  useEffect(() => {
    if (!autoStart) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            animateCounter();
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [autoStart, hasAnimated, targetNumber, duration, startNumber]);

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Manual start function
  const startAnimation = () => {
    setHasAnimated(false);
    setCurrentNumber(startNumber);
    setTimeout(() => animateCounter(), 100);
  };

  // Reset function
  const resetCounter = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setCurrentNumber(startNumber);
    setIsAnimating(false);
    setHasAnimated(false);
  };

  const containerStyle = {
    color: textColor,
    fontSize: fontSize,
    fontWeight: fontWeight,
    backgroundColor: backgroundColor,
    borderRadius: borderRadius,
    padding: padding,
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60px',
    transition: 'all 0.3s ease'
  };

  return (
    <div 
      ref={counterRef}
      className="wix-counter-container"
      style={containerStyle}
      onClick={!autoStart ? startAnimation : undefined}
    >
      <div className="counter-content">
        <span className="counter-prefix">{prefix}</span>
        <span className="counter-number">
          {formatNumberWithSeparators(Math.round(currentNumber))}
        </span>
        <span className="counter-suffix">{suffix}</span>
      </div>
      
      {!autoStart && !hasAnimated && (
        <div className="counter-hint">
          Click to start animation
        </div>
      )}
      
      {hasAnimated && (
        <div className="counter-controls">
          <button 
            className="counter-btn reset-btn"
            onClick={resetCounter}
            title="Reset Counter"
          >
            ↺
          </button>
          <button 
            className="counter-btn restart-btn"
            onClick={startAnimation}
            title="Restart Animation"
          >
            ▶
          </button>
        </div>
      )}
    </div>
  );
};

export default Counter;
