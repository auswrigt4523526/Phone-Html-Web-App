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
  Fajr: { name: 'Fajr', arabicName: 'فجر', startTime: '04:45', endTime: '06:05', Icon: Sunrise },
  Dhuhr: { name: 'Dhuhr', arabicName: 'ظهر', startTime: '12:20', endTime: '15:45', Icon: Sun },
  Asr: { name: 'Asr', arabicName: 'عصر', startTime: '15:45', endTime: '18:35', Icon: CloudSun },
  Maghrib: { name: 'Maghrib', arabicName: 'مغرب', startTime: '18:35', endTime: '19:55', Icon: Sunset },
  Isha: { name: 'Isha', arabicName: 'عشاء', startTime: '19:55', endTime: '04:44', Icon: Moon },
};
