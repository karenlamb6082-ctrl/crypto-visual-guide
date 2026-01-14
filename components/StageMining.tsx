import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Key, Mail, RefreshCw, ArrowRight } from 'lucide-react';
import { StageProps } from '../types';
import { POP_BUTTON_CLASS } from '../constants';
import AnnotationBox from './AnnotationBox';
import { playSound } from '../utils/audio';

const StageMining: React.FC<StageProps> = ({ onComplete, isActive }) => {
  const [miningState, setMiningState] = useState<'idle' | 'packing' | 'hashing' | 'solved'>('idle');

  const startMining = () => {
    playSound('click');
    setMiningState('packing');
    
    // Sequence: Pack -> Hash (Shake) -> Solve
    setTimeout(() => {
        setMiningState('hashing');
        playSound('whoosh'); // Hash sound start
        setTimeout(() => {
            setMiningState('solved');
            playSound('success');
            // Removed auto-complete
        }, 4000); 
    }, 1000);
  };

  if (!isActive) return null;

  return (
    <div className="flex flex-col items-center w-full max-w-lg pb-20">
      <h2 className="text-3xl font-black text-center mb-2 text-indigo-900">第四步：矿工大作战</h2>
      <p className="text-center font-bold text-gray-600 mb-8 h-6">
        {miningState === 'idle' && "矿工机器人准备开工！"}
        {miningState === 'packing' && "正在把信件塞进集装箱(区块)..."}
        {miningState === 'hashing' && "拼手速！疯狂解谜中..."}
        {miningState === 'solved' && "欧耶！我抢到了记账权！"}
      </p>

      <div className="relative w-full h-80 flex justify-center items-end pb-8">
        
        {/* The Miner Bot */}
        <motion.div 
            className="absolute left-10 bottom-0 z-20 flex flex-col items-center"
            animate={miningState === 'hashing' ? { y: [0, -5, 0] } : {}}
            transition={{ repeat: Infinity, duration: 0.2 }}
        >
            <div className="bg-orange-500 w-16 h-8 rounded-t-full border-4 border-indigo-900 relative">
                {/* Helmet Light */}
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-indigo-900 ${miningState === 'hashing' || miningState === 'solved' ? 'bg-yellow-300 animate-pulse' : 'bg-gray-400'}`}></div>
            </div>
            <Bot size={100} className="text-indigo-900 fill-gray-200" strokeWidth={2} />
        </motion.div>

        {/* The Block (Glass Box) */}
        <motion.div
            className="relative w-48 h-48 bg-white/30 backdrop-blur-md border-4 border-white rounded-3xl flex items-center justify-center shadow-xl overflow-hidden z-10"
            animate={miningState === 'hashing' ? { 
                rotate: [-2, 2, -2],
                x: [-2, 2, -2]
            } : miningState === 'solved' ? {
                boxShadow: "0 0 30px #facc15",
                scale: 1.1,
                borderColor: "#facc15"
            } : {}}
            transition={miningState === 'hashing' ? { repeat: Infinity, duration: 0.1 } : {}}
        >
            {/* Letters inside the box */}
            <AnimatePresence>
                {(miningState === 'packing' || miningState === 'hashing' || miningState === 'solved') && (
                    <>
                        <motion.div 
                            className="absolute"
                            initial={{ opacity: 0, scale: 0, x: -100 }}
                            animate={{ opacity: 1, scale: 1, x: -10, y: 10, rotate: -10 }}
                        >
                            <Mail size={40} className="text-pink-400 fill-pink-100" />
                        </motion.div>
                        <motion.div 
                            className="absolute"
                            initial={{ opacity: 0, scale: 0, x: -100 }}
                            animate={{ opacity: 1, scale: 1, x: 20, y: -20, rotate: 15 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Mail size={40} className="text-green-400 fill-green-100" />
                        </motion.div>
                        {/* User's letter */}
                        <motion.div 
                            className="absolute"
                            initial={{ opacity: 0, scale: 0, x: -100 }}
                            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                             <Mail size={56} className="text-yellow-400 fill-yellow-100 stroke-indigo-900" />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* The Golden Key (POW Solution) */}
            <AnimatePresence>
                {miningState === 'solved' && (
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center bg-yellow-400/20 z-50"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring" }}
                    >
                        <Key size={80} className="text-yellow-600 fill-yellow-400 drop-shadow-lg" />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
      </div>

      {miningState === 'idle' && (
        <button 
          onClick={startMining}
          className={`${POP_BUTTON_CLASS} bg-pop-pink text-white hover:bg-pink-400`}
        >
          开始挖矿
        </button>
      )}

      {miningState === 'hashing' && (
          <div className="flex items-center gap-2 text-indigo-900 font-bold bg-white px-4 py-2 rounded-full border-2 border-indigo-900">
              <RefreshCw className="animate-spin" />
              <span>正在寻找那个神奇的数字...</span>
          </div>
      )}

      {miningState !== 'idle' && (
        <div className="flex flex-col items-center">
            <AnnotationBox 
                title="这是在干啥？(PoW)" 
                text="这就好比给所有的矿工出了一道超级难的数学题。为了把装满交易的'盒子'封上口，大家得拼算力。谁先算出来，谁就有资格广播这个盒子，并获得奖励！" 
            />
             {miningState === 'solved' && (
                <motion.button 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={() => { playSound('click'); onComplete(); }}
                    className={`${POP_BUTTON_CLASS} bg-pop-yellow text-indigo-900 hover:bg-yellow-300 mt-6 flex items-center gap-2`}
                >
                    告诉全世界 <ArrowRight strokeWidth={3} />
                </motion.button>
            )}
        </div>
      )}

    </div>
  );
};

export default StageMining;