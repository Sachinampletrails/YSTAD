import { useEffect, useState } from 'react';

const STORAGE_KEY = 'ystad_maintenance_target_ts_v1';
const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getOrInitializeTargetTimestamp(): number {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed > Date.now()) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage access errors
  }
  const nextTarget = Date.now() + TEN_DAYS_MS;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(nextTarget));
  } catch {
    // Ignore storage access errors
  }
  return nextTarget;
}

function calculateRemaining(targetTs: number): TimeRemaining {
  const diff = Math.max(0, targetTs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownTimer() {
  const [targetTs] = useState<number>(() => getOrInitializeTargetTimestamp());
  const [remaining, setRemaining] = useState<TimeRemaining>(() => calculateRemaining(targetTs));

  useEffect(() => {
    setRemaining(calculateRemaining(targetTs));
    const intervalId = window.setInterval(() => {
      setRemaining(calculateRemaining(targetTs));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [targetTs]);

  const units = [
    { label: 'Days', value: padTwo(remaining.days) },
    { label: 'Hours', value: padTwo(remaining.hours) },
    { label: 'Mins', value: padTwo(remaining.minutes) },
    { label: 'Secs', value: padTwo(remaining.seconds) },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-md mx-auto"
      role="timer"
      aria-live="polite"
      aria-label={`${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds remaining`}
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="relative bg-[#0E1E3A]/95 border border-white/12 rounded-xl px-2.5 py-3.5 sm:py-4 flex flex-col items-center justify-center text-center"
        >
          <div className="absolute inset-x-4 top-0 h-0.5 bg-[#D4A843]" aria-hidden="true" />
          <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums leading-none">
            {unit.value}
          </span>
          <span className="mt-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-slate-300">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
