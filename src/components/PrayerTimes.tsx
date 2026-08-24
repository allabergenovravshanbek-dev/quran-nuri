"use client";
import { useState, useEffect } from "react";
import { Clock, MapPin, Loader2 } from "lucide-react";

export default function PrayerTimes() {
  const [currentTime, setCurrentTime] = useState("");
  const [location, setLocation] = useState("Toshkent");
  const [prayerInfo, setPrayerInfo] = useState({ name: "Vaqt hisoblanmoqda", time: "" });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("uz-UZ", { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);

    const fetchTimings = async (lat: number, lng: number, locName: string) => {
      try {
        setLocation(locName);
        const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=3`);
        const data = await res.json();
        
        if (data?.data?.timings) {
          const t = data.data.timings;
          const now = new Date();
          const currentMins = now.getHours() * 60 + now.getMinutes();

          const parseTime = (timeStr: string) => {
            const [h, m] = timeStr.split(':').map(Number);
            return h * 60 + m;
          };

          const schedule = [
            { name: "Bomdod", min: parseTime(t.Fajr), timeStr: t.Fajr },
            { name: "Quyosh", min: parseTime(t.Sunrise), timeStr: t.Sunrise },
            { name: "Peshin", min: parseTime(t.Dhuhr), timeStr: t.Dhuhr },
            { name: "Asr", min: parseTime(t.Asr), timeStr: t.Asr },
            { name: "Shom", min: parseTime(t.Maghrib), timeStr: t.Maghrib },
            { name: "Xufton", min: parseTime(t.Isha), timeStr: t.Isha }
          ];

          let nextPrayer = schedule[0]; // Erta tonggi bomdod
          for (let i = 0; i < schedule.length; i++) {
            if (schedule[i].min > currentMins) {
              nextPrayer = schedule[i];
              break;
            }
          }

          setPrayerInfo({ name: `Keyingi: ${nextPrayer.name}`, time: nextPrayer.timeStr });
        }
      } catch (e) {
        setPrayerInfo({ name: "Xatolik", time: "--:--" });
      } finally {
        setIsLoading(false);
      }
    };

    const getCityName = async (lat: number, lng: number) => {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&accept-language=uz`);
        const data = await res.json();
        return data.address?.city || data.address?.town || data.address?.state || "Toshkent";
      } catch {
        return "Toshkent";
      }
    };

    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const cityName = await getCityName(pos.coords.latitude, pos.coords.longitude);
          await fetchTimings(pos.coords.latitude, pos.coords.longitude, cityName);
        },
        () => {
          fetchTimings(41.2995, 69.2401, "Toshkent (Standart)");
        },
        { timeout: 5000 }
      );
    } else {
      fetchTimings(41.2995, 69.2401, "Toshkent (Standart)");
    }

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 px-3.5 py-1.5 rounded-full border border-emerald-100 dark:border-zinc-800 shadow-sm cursor-pointer hover:bg-emerald-50 dark:hover:bg-zinc-800 transition-colors group">
      <div className="flex flex-col items-end">
        <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          <MapPin className="w-3 h-3" /> {isLoading ? "Aniqlanmoqda..." : location}
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          {isLoading ? (
            <Loader2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 animate-spin" />
          ) : (
            <Clock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          )}
          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
            {prayerInfo.name}: <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">{prayerInfo.time}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
