"use client";

import { useEffect, useState } from 'react';

export default function CurrentDate() {
  const [mounted, setMounted] = useState(false);
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const now = new Date();
    // Format: "May 24, 2026"
    const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' };
    setDate(now.toLocaleDateString('en-US', options));
  }, []);

  if (!mounted) return null;

  return (
    <p className="text-xs font-bold text-[#edbc1d] uppercase tracking-widest animate-in fade-in duration-500">
      {date}
    </p>
  );
}
