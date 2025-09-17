'use client';

import { useState, useEffect, useTransition } from 'react';
import { adjustHijriDateAction } from '@/app/actions/hijri-actions';
import { Button } from '@/components/ui/button';
import { Plus, Minus, Loader2, RotateCw } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from "@/hooks/use-toast"

// This function should only run on the client-side
const getClientSideInitialHijriDate = () => {
  return new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
  }).format(new Date()).replace(/ /g, '-');
}

export default function HijriDatePicker() {
  const [isPending, startTransition] = useTransition();
  const [hijriDate, setHijriDate] = useState('');
  const [gregorianDate, setGregorianDate] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // Set initial dates only on the client to avoid hydration mismatch
    setHijriDate(getClientSideInitialHijriDate());
    setGregorianDate(format(new Date(), 'dd-MMM-yyyy'));
  }, []);

  const handleAdjust = (adjustment: number) => {
    startTransition(async () => {
      const result = await adjustHijriDateAction({ manualHijriAdjustment: adjustment });
      if (result.success) {
        setHijriDate(result.data.adjustedHijriDate);
        toast({ title: "Date Adjusted", description: `Hijri date changed to ${result.data.adjustedHijriDate}` });
      } else {
        toast({ variant: "destructive", title: "Adjustment Failed", description: result.error });
      }
    });
  };

  const handleReset = () => {
    startTransition(async () => {
      const currentGeorgian = format(new Date(), 'dd-MMM-yyyy');
      const result = await adjustHijriDateAction({ newGeorgianDate: currentGeorgian });
      if (result.success) {
        setHijriDate(result.data.adjustedHijriDate);
        toast({ title: "Date Reset", description: `Hijri date has been reset.` });
      } else {
        // Fallback to client-side calculation on error
        setHijriDate(getClientSideInitialHijriDate());
        toast({ variant: "destructive", title: "Reset Failed", description: "Using local calculation as a fallback." });
      }
    });
  };

  return (
    <div className="space-y-4 my-6 text-center text-xl font-bold">
      <div className="flex justify-around items-center p-4 rounded-lg bg-primary/10">
        <div>
          <p className="text-sm text-foreground/70 mb-1">Gregorian Date</p>
          <p>{gregorianDate || 'Loading...'}</p>
        </div>
        <div>
          <p className="text-sm text-foreground/70 mb-1">Hijri Date</p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => handleAdjust(-1)} disabled={isPending}>
              <Minus className="h-5 w-5" />
            </Button>
            <p className="min-w-[150px]">{isPending ? <Loader2 className="h-6 w-6 animate-spin mx-auto" /> : (hijriDate || 'Loading...')}</p>
            <Button variant="ghost" size="icon" onClick={() => handleAdjust(1)} disabled={isPending}>
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
       <Button variant="outline" onClick={handleReset} disabled={isPending} className="w-full sm:w-auto">
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RotateCw className="mr-2 h-4 w-4" />}
        Reset to Auto Hijri Date
      </Button>
    </div>
  );
}
