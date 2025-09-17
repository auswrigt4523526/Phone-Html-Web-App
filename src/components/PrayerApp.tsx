'use client';

import { useState, useEffect } from 'react';
import { initialPrayers, Prayer, PrayerName, prayerNames } from '@/lib/prayer-data';
import PrayerTimeRow from '@/components/PrayerTimeRow';
import HijriDatePicker from '@/components/HijriDatePicker';
import { Table, TableBody, TableHeader, TableRow, TableHead } from '@/components/ui/table';

// Helper to parse time string HH:MM into minutes from midnight
const parseTime = (timeStr: string) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

export default function PrayerApp() {
  const [prayers, setPrayers] = useState<Record<PrayerName, Prayer>>(initialPrayers);
  const [activePrayer, setActivePrayer] = useState<PrayerName | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [editingPrayer, setEditingPrayer] = useState<PrayerName | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleTimeChange = (prayerName: PrayerName, field: 'startTime' | 'endTime', value: string) => {
    setPrayers(prevPrayers => ({
      ...prevPrayers,
      [prayerName]: {
        ...prevPrayers[prayerName],
        [field]: value,
      }
    }));
  };

  const toggleEditPrayer = (prayerName: PrayerName) => {
    setEditingPrayer(current => (current === prayerName ? null : prayerName));
  };


  useEffect(() => {
    if (!isClient) return;

    const checkActivePrayer = () => {
      const now = new Date();
      const currentTimeInMinutes = now.getHours() * 60 + now.getMinutes();

      let currentlyActive: PrayerName | null = null;

      const prayerOrder: PrayerName[] = ['Isha', 'Fajr', 'Dhuhr', 'Asr', 'Maghrib'];

      for (const prayerName of prayerOrder) {
          const prayer = prayers[prayerName];
          const startTime = parseTime(prayer.startTime);
          let endTime = parseTime(prayer.endTime);

          // Handle overnight prayers like Isha and Fajr
          if (endTime < startTime) {
              if (currentTimeInMinutes >= startTime || currentTimeInMinutes < endTime) {
                  currentlyActive = prayer.name;
                  break;
              }
          } else {
              if (currentTimeInMinutes >= startTime && currentTimeInMinutes < endTime) {
                  currentlyActive = prayer.name;
                  break;
              }
          }
      }
      setActivePrayer(currentlyActive);
    };

    checkActivePrayer();
    const timer = setInterval(checkActivePrayer, 60000); // Check every minute

    return () => clearInterval(timer);
  }, [prayers, isClient]);

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-wider text-white">
            Namaz Timings Hyderabad, India
          </h1>
        </div>
        <div>
          <HijriDatePicker />
          <div className="overflow-x-auto">
            <Table className="text-xl font-bold text-center text-white border-collapse">
              <TableHeader>
                <TableRow className="text-lg border-y border-white/50">
                  <TableHead className="text-center text-white border-r border-white/50">Name</TableHead>
                  <TableHead className="text-center text-white border-r border-white/50">Start</TableHead>
                  <TableHead className="text-center text-white border-r border-white/50">End</TableHead>
                  <TableHead className="text-center text-white border-r border-white/50">نماز</TableHead>
                  <TableHead className="text-center text-white">Edit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prayerNames.map((name, index) => (
                  <PrayerTimeRow
                    key={name}
                    prayer={prayers[name]}
                    isActive={activePrayer === name}
                    isEditing={editingPrayer === name}
                    isLastRow={index === prayerNames.length - 1}
                    onEditToggle={() => toggleEditPrayer(name)}
                    onTimeChange={(field, value) => handleTimeChange(name, field, value)}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
           <p className="text-2xl font-bold text-white/90 mt-8 text-center">
                May Allah Accept Our Prayers
            </p>
            <p className="text-2xl font-bold text-white/90 text-center">
                Allahu Akbar!
            </p>
        </div>
    </div>
  );
}
