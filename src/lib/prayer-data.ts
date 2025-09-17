import type { LucideIcon } from 'lucide-react';
import { Sunrise, Sun, CloudSun, Sunset, Moon } from 'lucide-react';

export type PrayerName = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

export type Prayer = {
  name: PrayerName;
  arabicName: string;
  startTime: string;
  endTime: string;
  Icon: LucideIcon;
};

export const prayerNames: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export const initialPrayers: Record<PrayerName, Prayer> = {
  Fajr: { name: 'Fajr', arabicName: 'فجر', startTime: '5:04', endTime: '6:04', Icon: Sunrise },
  Dhuhr: { name: 'Dhuhr', arabicName: 'ظهر', startTime: '12:12', endTime: '3:34', Icon: Sun },
  Asr: { name: 'Asr', arabicName: 'عصر', startTime: '3:34', endTime: '6:19', Icon: CloudSun },
  Maghrib: { name: 'Maghrib', arabicName: 'مغرب', startTime: '6:19', endTime: '7:19', Icon: Sunset },
  Isha: { name: 'Isha', arabicName: 'عشاء', startTime: '7:19', endTime: '5:04', Icon: Moon },
};
