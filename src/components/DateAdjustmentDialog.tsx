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
import { adjustHijriDateAction } from '@/app/actions/hijri-actions';
import { useToast } from '@/hooks/use-toast';

interface DateAdjustmentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onDateAdjusted: (newHijriDate: string) => void;
  currentHijriDate: string;
}

export function DateAdjustmentDialog({ isOpen, onClose, onDateAdjusted, currentHijriDate }: DateAdjustmentDialogProps) {
  const [manualAdjustment, setManualAdjustment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    if (!manualAdjustment) {
        toast({
            title: "Input Required",
            description: "Please enter a manual adjustment.",
            variant: "destructive",
        });
        setIsSubmitting(false);
        return;
    }

    const result = await adjustHijriDateAction({
      currentHijriDate: currentHijriDate,
      manualHijriAdjustment: parseInt(manualAdjustment, 10),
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
    setManualAdjustment('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-card text-card-foreground">
        <DialogHeader>
          <DialogTitle>Adjust Hijri Date</DialogTitle>
          <DialogDescription>
            Enter a manual adjustment in days (e.g., -1 or 1).
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="manual-adjustment" className="text-right">
              Adjustment
            </Label>
            <Input
              id="manual-adjustment"
              type="number"
              placeholder="e.g., -1 or 1"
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
