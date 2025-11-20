"use client";

import { useEffect, useState } from "react";

interface ClockTime {
  city: string;
  timezone: string;
  time: string;
}

export default function WorldClock() {
  const [clocks, setClocks] = useState<ClockTime[]>([]);

  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "America/Los_Angeles",
      });

      const parisFormatter = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Europe/Paris",
      });

      setClocks([
        {
          city: "San Francisco",
          timezone: "PST",
          time: formatter.format(new Date()),
        },
        {
          city: "Paris",
          timezone: "CET",
          time: parisFormatter.format(new Date()),
        },
      ]);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full border-b border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex items-center justify-center gap-8 px-6 py-4 sm:px-8">
        {clocks.map((clock) => (
          <div key={clock.city} className="flex flex-col items-center">
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {clock.city}
            </p>
            <p className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {clock.time}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {clock.timezone}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
