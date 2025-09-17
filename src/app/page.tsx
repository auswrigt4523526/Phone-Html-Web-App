import PrayerApp from "@/components/PrayerApp";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Image
        src="https://picsum.photos/seed/moon-sea/1200/1600"
        alt="Night sea with moon"
        fill
        className="object-cover z-0"
        data-ai-hint="night sea"
      />
      <main className="flex min-h-screen flex-col items-center justify-center p-4 z-10 relative text-white">
        <PrayerApp />
      </main>
    </>
  );
}
