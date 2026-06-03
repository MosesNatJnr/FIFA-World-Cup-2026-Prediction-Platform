import { useEffect, useState } from 'react';

export function CountdownTimer() {
  const targetDate = new Date('2026-06-11T00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 justify-center">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div
          key={unit}
          className="flex flex-col items-center p-4 rounded-xl border border-white/10 min-w-[80px]"
          style={{ background: 'rgba(26, 26, 26, 0.7)', backdropFilter: 'blur(20px)' }}
        >
          <div className="text-4xl font-bold text-primary">{String(value).padStart(2, '0')}</div>
          <div className="text-xs text-muted-foreground uppercase mt-1">{unit}</div>
        </div>
      ))}
    </div>
  );
}
