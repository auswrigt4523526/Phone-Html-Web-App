'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { adjustHijriDateAction } from '@/app/actions/hijri-actions';
import { useToast } from '@/hooks/use-toast';

interface DateAdjustmentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onDateAdjusted: (newHijriDate: string) => void;
}

export function DateAdjustmentDialog({ isOpen, onClose, onDateAdjusted }: DateAdjustmentDialogProps) {
  const [gregorianDate, setGregorianDate] = useState<Date | undefined>();
  const [manualAdjustment, setManualAdjustment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    if (!gregorianDate && !manualAdjustment) {
        toast({
            title: "Input Required",
            description: "Please select a date or enter a manual adjustment.",
            variant: "destructive",
        });
        setIsSubmitting(false);
        return;
    }

    const result = await adjustHijriDateAction({
      newGeorgianDate: gregorianDate ? format(gregorianDate, 'dd-MMM-yyyy') : undefined,
      manualHijriAdjustment: manualAdjustment ? parseInt(manualAdjustment, 10) : undefined,
    });

    if (result.success) {
      onDateAdjusted(result.data.adjustedHijriDate);
      toast({
        title: 'Success',
        description: 'Hijri date has been adjusted.',
      });
      onClose();
    } else {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    }
    setIsSubmitting(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-card text-card-foreground">
        <DialogHeader>
          <DialogTitle>Adjust Hijri Date</DialogTitle>
          <DialogDescription>
            Select a new Gregorian date or enter a manual adjustment in days.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="gregorian-date" className="text-right">
              New Date
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
                  className="col-span-3 justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {gregorianDate ? format(gregorianDate, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={gregorianDate}
                  onSelect={setGregorianDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
             <p className="text-center col-span-4 text-sm text-muted-foreground">OR</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="manual-adjustment" className="text-right">
              Adjustment
            </Label>
            <Input
              id="manual-adjustment"
              type="number"
              placeholder="e.g., -1 or 2"
              value={manualAdjustment}
              onChange={(e) => setManualAdjustment(e.target.value)}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <Button type="submit" onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Adjusting...' : 'Adjust Date'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
