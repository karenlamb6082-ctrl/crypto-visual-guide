import React from 'react';
import { motion } from 'framer-motion';
import { TransactionStage } from '../types';
import { STAGE_LABELS, COLORS } from '../constants';

interface ProgressBarProps {
  currentStage: TransactionStage;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStage }) => {
  // We clamp the stage to -1 to 4 for visual logic
  const activeIndex = Math.max(0, currentStage);

  return (
    <div className={`fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur border-t-4 ${COLORS.border} z-50`}>
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between mb-2">
          {STAGE_LABELS.map((label, index) => (
            <span 
              key={index} 
              className={`text-xs md:text-sm font-bold transition-colors duration-300 ${index <= activeIndex ? 'text-pop-blue' : 'text-gray-400'}`}
            >
              {label}
            </span>
          ))}
        </div>
        <div className={`h-4 w-full bg-gray-200 rounded-full border-2 ${COLORS.border} overflow-hidden`}>
          <motion.div
            className={`h-full ${COLORS.primary}`}
            initial={{ width: '0%' }}
            animate={{ width: `${((activeIndex + 1) / STAGE_LABELS.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 50, damping: 15 }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;