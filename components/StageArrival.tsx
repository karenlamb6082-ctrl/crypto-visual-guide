import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Coins, Receipt } from 'lucide-react';
import { StageProps } from '../types';
import { POP_BUTTON_CLASS, COLORS } from '../constants';
import { playSound } from '../utils/audio';

const StageArrival: React.FC<StageProps> = ({ onComplete, isActive, txData }) => {
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    if (isActive) {
        setTimeout(() => {
            setArrived(true);
            playSound('coin');
            playSound('success');
        }, 500);
    }
  }, [isActive]);

  if (!isActive) return null;

  const displayAmount = txData ? txData.amount : '100';
  const displayToken = txData ? txData.token : 'ETH';

  return (
    <div className="flex flex-col items-center w-full max-w-md pb-12">
      <h2 className="text-3xl font-black text-center mb-6 text-indigo-900">叮！到账啦</h2>

      <div className="relative h-48 w-full flex justify-center items-center mb-6 shrink-0">
        
        {/* Wallet Avatar */}
        <motion.div 
            className="relative"
            animate={arrived ? { 
                y: [0, -10, 0, -5, 0],
                scale: [1, 1.05, 1]
            } : {}}
        >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-indigo-600 border-4 border-indigo-900 flex items-center justify-center shadow-pop">
                <Wallet size={48} className="text-white md:w-16 md:h-16" />
                {/* Face on wallet */}
                <div className="absolute top-8 md:top-10 flex gap-3 md:gap-4">
                    <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full"></div>
                    <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full"></div>
                </div>
                <div className="absolute bottom-6 md:bottom-8 w-4 h-2 md:w-6 md:h-3 bg-white/30 rounded-full"></div>
            </div>
            
            {/* Fixed: Use w-max to prevent text wrapping inside the narrow wallet container */}
            <div className="absolute -bottom-12 md:-bottom-14 left-1/2 -translate-x-1/2 w-max text-center font-bold text-indigo-900 bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm md:text-base">
                好朋友 Bob 的钱包
            </div>

            {/* Notification Bubble */}
            {arrived && (
                <motion.div
                    className="absolute -top-12 -right-8 md:-top-16 md:-right-12 bg-white px-3 py-2 md:px-4 md:py-2 rounded-2xl border-4 border-green-500 shadow-lg flex items-center gap-2 z-20"
                    initial={{ opacity: 0, scale: 0, rotate: 10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200 }}
                >
                    <div className="bg-yellow-400 rounded-full p-1">
                        <Coins size={16} className="text-white md:w-5 md:h-5" />
                    </div>
                    <span className="font-black text-green-600 text-base md:text-lg whitespace-nowrap">
                        + {displayAmount} {displayToken}
                    </span>
                </motion.div>
            )}
        </motion.div>

        {/* Confetti / Particles */}
        {arrived && (
            <>
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 md:w-3 md:h-3 bg-yellow-400 rounded-full"
                        initial={{ x: 0, y: 0, opacity: 1 }}
                        animate={{ 
                            x: (Math.random() - 0.5) * 200,
                            y: -80 - Math.random() * 80,
                            opacity: 0
                        }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                ))}
            </>
        )}
      </div>

      {/* Transaction Receipt Summary */}
      {arrived && (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, type: "spring" }}
            className="w-full bg-white border-4 border-indigo-900 rounded-2xl p-6 shadow-pop relative overflow-hidden mb-6"
        >
            {/* Receipt Decor */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-pink-400 to-yellow-400"></div>
            
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b-2 border-gray-100 pb-3">
                    <Receipt className="text-indigo-400" size={20} />
                    <span className="font-black text-indigo-900 uppercase tracking-widest text-sm">交易凭证</span>
                    <span className="ml-auto bg-green-100 text-green-600 text-xs font-bold px-2 py-1 rounded-full">SUCCESS</span>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-400 font-bold text-sm">转账金额</span>
                        <span className="text-indigo-900 font-black text-xl">{displayAmount} {displayToken}</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-gray-400 font-bold text-sm">Gas 费用</span>
                        <span className="text-orange-500 font-bold text-sm">0.0021 ETH</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-gray-400 font-bold text-sm">区块高度</span>
                        <span className="text-indigo-900 font-bold text-sm">#18,245,901</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-gray-400 font-bold text-sm">交易哈希 (TxHash)</span>
                        <span className="text-xs font-mono text-gray-500 bg-gray-100 p-2 rounded-lg break-all">
                            0x71c...3a2b
                        </span>
                    </div>
                </div>

                <div className="mt-2 text-center">
                    <p className="text-xs font-bold text-indigo-300">感谢您为去中心化网络做出的贡献！</p>
                </div>
            </div>
        </motion.div>
      )}

      {arrived && (
        <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            onClick={() => { playSound('click'); onComplete(); }} 
            className={`${POP_BUTTON_CLASS} w-full bg-pop-blue text-white hover:bg-blue-400`}
        >
          再玩一次
        </motion.button>
      )}

    </div>
  );
};

export default StageArrival;