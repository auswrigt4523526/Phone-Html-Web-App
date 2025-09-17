'use client';

import type { Prayer } from '@/lib/prayer-data';
import { TableRow, TableCell } from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface PrayerTimeRowProps {
  prayer: Prayer;
  isActive: boolean;
}

export default function PrayerTimeRow({ prayer, isActive }: PrayerTimeRowProps) {
  return (
    <TableRow className={cn(
        'transition-colors duration-500 border-white/50 text-2xl',
        isActive && 'bg-white/20 text-white'
      )}
    >
      <TableCell className="font-semibold">{prayer.name}</TableCell>
      <TableCell>{prayer.startTime}</TableCell>
      <TableCell>{prayer.endTime}</TableCell>
      <TableCell className="text-3xl">{prayer.arabicName}</TableCell>
    </TableRow>
  );
}
