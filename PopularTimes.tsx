import React, { useState } from 'react';
import { motion } from 'motion/react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = ['1PM', '3PM', '5PM', '7PM', '9PM', '11PM'];

const TIME_DATA = [
  [20, 40, 60, 80, 50, 20], // Mon
  [25, 45, 65, 85, 55, 25], // Tue
  [30, 50, 70, 90, 60, 30], // Wed
  [35, 55, 75, 95, 65, 35], // Thu
  [40, 60, 80, 100, 70, 40], // Fri
  [60, 80, 100, 90, 80, 60], // Sat
  [50, 70, 90, 80, 70, 50], // Sun
];

export default function PopularTimes() {
  const [activeDay, setActiveDay] = useState(4); // Default to Fri

  return (
    <section className="py-24 px-6 bg-espresso text-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif mb-4">Popular Times</h2>
            <p className="text-gold/60 uppercase tracking-[0.2em] text-xs font-bold">Planned around you</p>
          </div>
          <div className="bg-white/5 p-1 rounded-full flex overflow-x-auto scrollbar-hide max-w-full">
            {DAYS.map((day, i) => (
              <button
                key={day}
                onClick={() => setActiveDay(i)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeDay === i 
                  ? 'bg-gold text-espresso shadow-lg' 
                  : 'text-cream/50 hover:text-cream'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-64 flex items-end justify-between gap-2 md:gap-4 border-b border-white/10 pb-4">
          {TIME_DATA[activeDay].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                className={`w-full max-w-[40px] rounded-t-lg relative group ${
                  val >= 80 ? 'bg-gold' : 'bg-gold/40'
                }`}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-espresso text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                  {val}% Busy
                </div>
              </motion.div>
              <div className="mt-4 text-[10px] text-cream/40 font-bold uppercase tracking-widest">{HOURS[i]}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gold rounded-full" />
            <span className="text-sm font-serif">7PM — Usually as busy as it gets</span>
          </div>
          <p className="text-xs text-cream/40 uppercase tracking-widest">Live Updates from Google</p>
        </div>
      </div>
    </section>
  );
}
