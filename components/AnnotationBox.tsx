import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { COLORS } from '../constants';

interface AnnotationBoxProps {
  title: string;
  text: string;
}

const AnnotationBox: React.FC<AnnotationBoxProps> = ({ title, text }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className={`mt-6 max-w-md bg-white/80 backdrop-blur border-l-4 ${COLORS.border} p-4 rounded-r-xl shadow-sm`}
    >
      <div className="flex items-start gap-3">
        <div className="bg-pop-blue text-white p-1 rounded-full mt-1 shrink-0">
          <Info size={16} strokeWidth={3} />
        </div>
        <div>
          <h3 className="font-black text-indigo-900 text-sm mb-1">{title}</h3>
          <p className="text-sm text-indigo-800 leading-relaxed font-medium">
            {text}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AnnotationBox;