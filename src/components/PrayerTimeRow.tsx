'use client';

import { useState, useEffect } from 'react';
import type { Prayer, PrayerName } from '@/lib/prayer-data';
import { TableRow, TableCell } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface PrayerTimeRowProps {
  prayer: Prayer;
  onTimeUpdate: (prayerName: PrayerName, newTimes: { startTime: string; endTime: string }) => void;
  isActive: boolean;
}

export default function PrayerTimeRow({ prayer, onTimeUpdate, isActive }: PrayerTimeRowProps) {
  const [startTime, setStartTime] = useState(prayer.startTime);
  const [endTime, setEndTime] = useState(prayer.endTime);

  useEffect(() => {
    setStartTime(prayer.startTime);
    setEndTime(prayer.endTime);
  }, [prayer]);

  const handleBlur = () => {
    // Basic validation for HH:MM format
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (timeRegex.test(startTime) && timeRegex.test(endTime)) {
      onTimeUpdate(prayer.name, { startTime, endTime });
    } else {
      // Reset to original if format is incorrect
      setStartTime(prayer.startTime);
      setEndTime(prayer.endTime);
    }
  };

  return (
    <TableRow className={cn(
        'transition-colors duration-500', 
        isActive && 'bg-accent text-accent-foreground'
      )}
    >
      <TableCell className="flex items-center justify-center gap-2">
        <prayer.Icon className="w-6 h-6" />
        {prayer.name}
      </TableCell>
      <TableCell>
        <Input
          type="text"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          onBlur={handleBlur}
          className={cn(
            'text-center text-xl font-bold bg-transparent border-2 border-primary/20 focus:bg-background h-12',
            isActive ? 'text-accent-foreground placeholder:text-accent-foreground/70' : ''
          )}
          aria-label={`${prayer.name} start time`}
        />
      </TableCell>
      <TableCell>
        <Input
          type="text"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          onBlur={handleBlur}
          className={cn(
            'text-center text-xl font-bold bg-transparent border-2 border-primary/20 focus:bg-background h-12',
             isActive ? 'text-accent-foreground placeholder:text-accent-foreground/70' : ''
          )}
          aria-label={`${prayer.name} end time`}
        />
      </TableCell>
      <TableCell className="text-2xl">{prayer.arabicName}</TableCell>
    </TableRow>
  );
}
