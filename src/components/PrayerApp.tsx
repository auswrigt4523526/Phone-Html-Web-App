'use client';

import { useState, useEffect } from 'react';
import { initialPrayers, Prayer, PrayerName, prayerNames } from '@/lib/prayer-data';
import PrayerTimeRow from '@/components/PrayerTimeRow';
import HijriDatePicker from '@/components/HijriDatePicker';
import { Table, TableBody, TableHeader, TableRow, TableHead, TableCaption } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Helper to parse time string HH:MM into minutes from midnight
const parseTime = (timeStr: string) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

export default function PrayerApp() {
  const [prayers, setPrayers] = useState<Record<PrayerName, Prayer>>(initialPrayers);
  const [activePrayer, setActivePrayer] = useState<PrayerName | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const checkActivePrayer = () => {
      const now = new Date();
      const currentTimeInMinutes = now.getHours() * 60 + now.getMinutes();

      let currentlyActive: PrayerName | null = null;

      for (const prayerName of prayerNames) {
        const prayer = prayers[prayerName as PrayerName];
        const startTime = parseTime(prayer.startTime);
        let endTime = parseTime(prayer.endTime);

        // Handle overnight prayers like Isha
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

  const handleTimeUpdate = (prayerName: PrayerName, newTimes: { startTime: string; endTime:string }) => {
    setPrayers(prevPrayers => ({
      ...prevPrayers,
      [prayerName]: {
        ...prevPrayers[prayerName],
        startTime: newTimes.startTime,
        endTime: newTimes.endTime,
      }
    }));
  };

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="w-full border-2 border-primary/20 shadow-lg shadow-primary/10">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold tracking-wider">
            Prayer Times Hyderabad
          </CardTitle>
        </CardHeader>
        <CardContent className="px-2 sm:px-6">
          <HijriDatePicker />
          <div className="overflow-x-auto">
            <Table className="mt-4 text-xl font-bold text-center">
              <TableHeader>
                <TableRow className="text-lg">
                  <TableHead className="text-center">Name</TableHead>
                  <TableHead className="text-center">Start Time</TableHead>
                  <TableHead className="text-center">End Time</TableHead>
                  <TableHead className="text-center">نماز</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prayerNames.map(name => (
                  <PrayerTimeRow
                    key={name}
                    prayer={prayers[name]}
                    onTimeUpdate={handleTimeUpdate}
                    isActive={activePrayer === name}
                  />
                ))}
              </TableBody>
              <TableCaption className="text-lg font-bold text-foreground/80 mt-6">
                May Allah Accept Our Prayers. Allahu Akbar!
              </TableCaption>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
