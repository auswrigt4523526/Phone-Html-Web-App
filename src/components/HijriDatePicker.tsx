'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Button } from './ui/button';
import { Pencil } from 'lucide-react';
import { DateAdjustmentDialog } from './DateAdjustmentDialog';

const getClientSideInitialHijriDate = () => {
  const dateString = new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
  }).format(new Date());
  // Remove "AH" from the end of the string
  return dateString.replace(/\sAH$/, '');
}

export default function HijriDatePicker() {
  const [hijriDate, setHijriDate] = useState('');
  const [gregorianDate, setGregorianDate] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    // Set initial dates only on the client to avoid hydration mismatch
    const now = new Date();
    setHijriDate(getClientSideInitialHijriDate());
    setGregorianDate(format(now, 'dd-MMM-yyyy'));
    setDayOfWeek(format(now, 'EEEE'));
  }, []);

  const handleDateAdjusted = (newHijriDate: string) => {
    setHijriDate(newHijriDate);
  };

  return (
    <>
      <div className="space-y-1 my-6 text-center text-xl font-semibold text-white/90 relative">
          <p>{hijriDate || 'Loading...'}</p>
          <p>{`${dayOfWeek}, ${gregorianDate}` || 'Loading...'}</p>
          <Button variant="ghost" size="icon" className="absolute top-1/2 -translate-y-1/2 right-4 text-white hover:text-white/80" onClick={() => setIsDialogOpen(true)}>
            <Pencil size={20} />
          </Button>
      </div>
      <DateAdjustmentDialog 
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onDateAdjusted={handleDateAdjusted}
        currentHijriDate={hijriDate}
      />
    </>
  );
}
