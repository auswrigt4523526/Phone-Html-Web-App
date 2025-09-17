'use client';

import type { Prayer } from '@/lib/prayer-data';
import { TableRow, TableCell } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Pencil, Save } from 'lucide-react';
import { Input } from './ui/input';

interface PrayerTimeRowProps {
  prayer: Prayer;
  isActive: boolean;
  isEditing: boolean;
  isLastRow: boolean;
  onEditToggle: () => void;
  onTimeChange: (field: 'startTime' | 'endTime', value: string) => void;
}

export default function PrayerTimeRow({ prayer, isActive, isEditing, isLastRow, onEditToggle, onTimeChange }: PrayerTimeRowProps) {
  return (
    <TableRow className={cn(
        'transition-colors duration-500 border-b border-white/50 text-2xl',
        isActive && 'bg-white/20 text-white',
        !isLastRow && 'border-b',
        isLastRow && 'border-b border-white/50'
      )}
    >
      <TableCell className="font-semibold border-r border-white/50">{prayer.name}</TableCell>
      <TableCell className="border-r border-white/50">
        {isEditing ? (
          <Input type="time" value={prayer.startTime} onChange={(e) => onTimeChange('startTime', e.target.value)} className="bg-transparent text-white" />
        ) : (
          prayer.startTime
        )}
      </TableCell>
      <TableCell className="border-r border-white/50">
        {isEditing ? (
          <Input type="time" value={prayer.endTime} onChange={(e) => onTimeChange('endTime', e.target.value)} className="bg-transparent text-white" />
        ) : (
          prayer.endTime
        )}
      </TableCell>
      <TableCell className="text-3xl border-r border-white/50">{prayer.arabicName}</TableCell>
      <TableCell>
        <Button variant="ghost" size="icon" onClick={onEditToggle} className="text-white hover:text-white/80">
          {isEditing ? <Save size={20} /> : <Pencil size={20} />}
        </Button>
      </TableCell>
    </TableRow>
  );
}
