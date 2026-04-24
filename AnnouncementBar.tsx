import React from 'react';
import { motion } from 'motion/react';

export default function AnnouncementBar() {
  return (
    <div className="fixed top-0 left-0 w-full bg-gold text-espresso py-2 z-[90] overflow-hidden whitespace-nowrap">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex space-x-12 px-4 font-medium text-xs uppercase tracking-widest"
      >
        <span>Now Open · Latifabad Hyderabad · Call: 0339 1113776 · Opens 1PM Daily · Rs1,000–2,000 per person</span>
        <span>Now Open · Latifabad Hyderabad · Call: 0339 1113776 · Opens 1PM Daily · Rs1,000–2,000 per person</span>
        <span>Now Open · Latifabad Hyderabad · Call: 0339 1113776 · Opens 1PM Daily · Rs1,000–2,000 per person</span>
        <span>Now Open · Latifabad Hyderabad · Call: 0339 1113776 · Opens 1PM Daily · Rs1,000–2,000 per person</span>
      </motion.div>
    </div>
  );
}
