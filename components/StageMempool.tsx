import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Cloud, ArrowRight } from 'lucide-react';
import { StageProps } from '../types';
import AnnotationBox from './AnnotationBox';
import { POP_BUTTON_CLASS } from '../constants';

const StageMempool: React.FC<StageProps> = ({ onComplete, isActive }) => {
  const [showNext, setShowNext] = useState(false);
  
  useEffect(() => {
    if (isActive) {
      // Show next button earlier (1.5s instead of 4s)
      const timer = setTimeout(() => {
        setShowNext(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  if (!isActive) return null;

  // Generate random envelopes
  const backgroundEnvelopes = [
    { id: 1, x: -50, y: -40, color: 'text-pink-400', delay: 0 },
    { id: 2, x: 60, y: -60, color: 'text-green-400', delay: 1 },
    { id: 3, x: -70, y: 50, color: 'text-purple-400', delay: 0.5 },
    { id: 4, x: 80, y: 30, color: 'text-orange-400', delay: 1.5 },
  ];

  return (
    <div className="flex flex-col items-center w-full pb-20">
        <div className="w-full h-80 relative overflow-hidden rounded-3xl bg-sky-200 border-4 border-indigo-900 shadow-pop flex flex-col items-center pt-8">
            
        {/* Clouds Background - Moved to corners to avoid text collision */}
        <div className="absolute -top-4 -left-4 text-white opacity-50 z-0">
            <Cloud size={100} fill="white" />
        </div>
        <div className="absolute -bottom-6 -right-6 text-white opacity-50 z-0">
            <Cloud size={120} fill="white" />
        </div>
        
        {/* Title Container - Added z-index and spacing */}
        <div className="relative z-20 flex flex-col items-center">
            <h2 className="text-3xl font-black text-indigo-900 bg-white/80 px-6 py-2 rounded-full backdrop-blur-md shadow-sm mb-2">
                第三步：拥挤的候车厅
            </h2>
            <p className="text-indigo-800 font-bold bg-sky-100/50 px-3 py-1 rounded-full">好多交易在排队，矿工大叔快选我！</p>
        </div>

        {/* Floating Background Envelopes - z-10 to stay under title but above clouds */}
        {backgroundEnvelopes.map((env) => (
            <motion.div
            key={env.id}
            className={`absolute ${env.color} z-10`}
            initial={{ x: env.x, y: env.y, rotate: -10 }}
            animate={{ 
                y: [env.y, env.y - 15, env.y],
                rotate: [-10, 10, -10]
            }}
            transition={{ 
                repeat: Infinity, 
                duration: 3, 
                ease: "easeInOut",
                delay: env.delay
            }}
            >
            <Mail size={48} fill="currentColor" strokeWidth={2} className="text-white drop-shadow-md" />
            </motion.div>
        ))}

        {/* User's Envelope (The Hero) - Highest z-index */}
        <motion.div
            className="absolute z-30 top-1/2 left-1/2 -ml-10 -mt-8" 
            initial={{ x: -300, y: 0, scale: 0.5 }}
            animate={{ 
                x: 0, 
                y: [0, -10, 0],
                scale: 1 
            }}
            transition={{ 
                x: { duration: 1, type: "spring" },
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
        >
            <div className="relative">
                <Mail size={84} className="text-yellow-400 fill-yellow-400 drop-shadow-xl stroke-indigo-900 stroke-2" />
                <div className="absolute top-[34px] left-[34px] w-4 h-4 bg-red-600 rounded-full border-2 border-red-800"></div>
            </div>
        </motion.div>
      </div>

      <AnnotationBox 
          title="内存池 (Mempool)" 
          text="这里是交易的'VIP候机室'。全世界的转账请求都在这飘着。如果你给的小费(Gas)够多，矿工就会把你当成VIP，优先把你接上车（打包进区块）哦！" 
      />

      {showNext && (
          <motion.button 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={onComplete}
            className={`${POP_BUTTON_CLASS} bg-pop-pink text-white hover:bg-pink-500 mt-6 flex items-center gap-2`}
          >
              矿工来啦！ <ArrowRight strokeWidth={3} />
          </motion.button>
      )}
    </div>
  );
};

export default StageMempool;