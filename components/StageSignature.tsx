import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Feather, ArrowRight } from 'lucide-react';
import { StageProps } from '../types';
import { COLORS, POP_BUTTON_CLASS, POP_CARD_CLASS } from '../constants';
import AnnotationBox from './AnnotationBox';
import { playSound } from '../utils/audio';

const StageSignature: React.FC<StageProps> = ({ onComplete, isActive }) => {
  const [signed, setSigned] = useState(false);
  const [sealed, setSealed] = useState(false);

  const handleSign = () => {
    playSound('click');
    setSigned(true);
    setTimeout(() => {
      setSealed(true);
      playSound('thud');
    }, 1500); 
  };

  const handleNext = () => {
      playSound('whoosh');
      onComplete();
  };

  if (!isActive) return null;

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md pb-20">
      <h2 className="text-3xl font-black text-center mb-2 text-indigo-900">第二步：亲笔签名</h2>
      
      <div className={`${POP_CARD_CLASS} w-72 h-80 bg-yellow-50 shrink-0`}>
        {/* Paper Content */}
        <div className="w-full h-full flex flex-col gap-4 pt-4">
          <div className="w-full h-4 bg-gray-200 rounded-full opacity-50"></div>
          <div className="w-3/4 h-4 bg-gray-200 rounded-full opacity-50"></div>
          <div className="w-full h-4 bg-gray-200 rounded-full opacity-50"></div>
          <div className="w-1/2 h-4 bg-gray-200 rounded-full opacity-50"></div>
          
          <div className="mt-auto mb-8 relative h-16 w-full border-b-2 border-gray-300">
             {/* Signature Animation */}
             {signed && (
                <motion.svg
                  viewBox="0 0 200 50"
                  className="absolute bottom-2 left-0 w-full h-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.path
                    d="M 10 40 Q 30 10 50 30 T 90 30 T 130 20 T 160 40"
                    fill="transparent"
                    stroke="#1e1b4b"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  />
                </motion.svg>
             )}
          </div>
        </div>

        {/* Quill Pen */}
        <motion.div
          className="absolute z-10 text-indigo-900"
          initial={{ bottom: -20, right: -20, rotate: 0 }}
          animate={signed && !sealed ? { 
             x: [0, -50, -20, -60, 0], 
             y: [0, -40, -60, -30, 0],
             rotate: [0, -15, 0, -10, 0]
          } : {}}
          transition={{ duration: 1.2 }}
        >
          {!sealed && <Feather size={64} fill="#facc15" strokeWidth={2.5} />}
        </motion.div>

        {/* Wax Seal */}
        {sealed && (
          <motion.div
            className="absolute z-20"
            initial={{ scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <div className="bg-red-600 w-24 h-24 rounded-full border-4 border-red-800 flex items-center justify-center shadow-lg">
              <span className="font-serif text-red-200 font-bold text-4xl">S</span>
            </div>
          </motion.div>
        )}
      </div>

      {!signed ? (
        <button 
          onClick={handleSign}
          className={`${POP_BUTTON_CLASS} bg-pop-yellow hover:bg-yellow-300 text-indigo-900 mt-4`}
        >
          盖上我的私钥印章
        </button>
      ) : (
        <div className="flex flex-col items-center w-full">
            <AnnotationBox 
                title="为什么需要签名？" 
                text="就像古代的火漆印！私钥是你独有的印章，盖上它，全网都知道这笔钱真的是你转的，黑客想赖也赖不掉。" 
            />
            
            {sealed && (
                <motion.button 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={handleNext}
                    className={`${POP_BUTTON_CLASS} bg-pop-blue text-white hover:bg-blue-500 mt-6 flex items-center gap-2`}
                >
                    发射！咻—— <ArrowRight strokeWidth={3} />
                </motion.button>
            )}
        </div>
      )}
    </div>
  );
};

export default StageSignature;