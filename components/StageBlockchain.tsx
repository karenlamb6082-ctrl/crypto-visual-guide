import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Check, ArrowRight } from 'lucide-react';
import { StageProps } from '../types';
import { COLORS, POP_BUTTON_CLASS } from '../constants';
import AnnotationBox from './AnnotationBox';
import { playSound } from '../utils/audio';

const StageBlockchain: React.FC<StageProps> = ({ onComplete, isActive }) => {
  const [blocks, setBlocks] = useState([1, 2]); // Existing blocks
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    if (isActive) {
        // Add new block
        setTimeout(() => {
            playSound('pop');
            setBlocks([1, 2, 3]);
            // Sync flash
            setTimeout(() => {
                setSynced(true);
                playSound('whoosh');
            }, 1000);
        }, 500);
    }
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="flex flex-col items-center w-full pb-20">
      <h2 className="text-3xl font-black text-center mb-2 text-indigo-900">第五步：全网同步</h2>
      <p className="text-center font-bold text-gray-600 mb-8">
        {synced ? "搞定！全球账本都记下了" : "正在把新盒子挂上去..."}
      </p>

      <div className="relative w-full overflow-hidden h-64 flex items-center justify-center bg-indigo-50 rounded-3xl border-inner shadow-inner">
        
        {/* Background Network Nodes Effect */}
        {synced && (
             <motion.div 
                className="absolute inset-0 bg-green-100/50 z-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.5 }}
             />
        )}

        <div className="flex items-center gap-2 z-10">
            {blocks.map((id, index) => (
                <motion.div
                    key={id}
                    className="flex items-center"
                    initial={id === 3 ? { x: 200, opacity: 0 } : {}}
                    animate={id === 3 ? { x: 0, opacity: 1 } : {}}
                    transition={{ type: "spring", stiffness: 100 }}
                >
                    {/* The Link */}
                    {index > 0 && (
                        <div className="w-8 h-2 bg-gray-300 relative">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <Link size={20} className="text-gray-500" />
                            </div>
                        </div>
                    )}

                    {/* The Block */}
                    <motion.div 
                        className={`w-24 h-24 md:w-32 md:h-32 rounded-xl border-4 flex flex-col items-center justify-center relative
                            ${id === 3 ? 'border-yellow-500 bg-yellow-50' : 'border-indigo-900 bg-white'}
                        `}
                        animate={synced ? { 
                            scale: [1, 1.1, 1],
                            borderColor: "#4ade80", // Green border on sync
                            backgroundColor: "#dcfce7"
                        } : {}}
                        transition={{ delay: index * 0.1 }}
                    >
                        <span className="font-black text-2xl text-indigo-900 opacity-30">#{1000 + id}</span>
                        {id === 3 && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.5 }}
                                className="absolute bottom-2 right-2"
                            >
                                <div className="bg-yellow-400 p-1 rounded-full">
                                    <Check size={16} className="text-white" />
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>
            ))}
        </div>
      </div>
      
      {synced ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex gap-2 items-center text-green-600 font-bold text-xl"
          >
              <Check size={28} strokeWidth={4} />
              <span>已确认 (Confirmed)</span>
          </motion.div>
      ) : (
          <div className="h-10"></div>
      )}

      {synced && (
        <div className="flex flex-col items-center">
            <AnnotationBox 
                title="不能反悔了！" 
                text="一旦新盒子被连到链条上，全球成千上万台电脑都会同步更新账本。这时候如果黑客想篡改你的交易，他得打败全世界的电脑——这几乎是不可能的！" 
            />
            <motion.button 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={() => { playSound('click'); onComplete(); }}
                className={`${POP_BUTTON_CLASS} bg-pop-green text-white hover:bg-green-500 mt-6 flex items-center gap-2`}
            >
                去看看钱包 <ArrowRight strokeWidth={3} />
            </motion.button>
        </div>
      )}

    </div>
  );
};

export default StageBlockchain;