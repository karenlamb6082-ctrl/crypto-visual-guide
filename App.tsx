import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import StageInput from './components/StageInput';
import StageSignature from './components/StageSignature';
import StageMempool from './components/StageMempool';
import StageMining from './components/StageMining';
import StageBlockchain from './components/StageBlockchain';
import StageArrival from './components/StageArrival';
import ProgressBar from './components/ProgressBar';
import { TransactionStage, TransactionData } from './types';
import { POP_BUTTON_CLASS } from './constants';
import { playSound } from './utils/audio';

const App: React.FC = () => {
  const [stage, setStage] = useState<TransactionStage>(TransactionStage.Idle);
  const [txData, setTxData] = useState<TransactionData>({ amount: '0.5', token: 'ETH' });

  const nextStage = () => {
    playSound('pop');
    if (stage === TransactionStage.Arrival) {
        setStage(TransactionStage.Idle);
    } else {
        setStage((prev) => prev + 1);
    }
  };

  const prevStage = () => {
    playSound('click');
    if (stage > TransactionStage.Input) {
        setStage((prev) => prev - 1);
    } else if (stage === TransactionStage.Input) {
        setStage(TransactionStage.Idle);
    }
  };

  const startDemo = () => {
      playSound('success');
      setStage(TransactionStage.Input);
  };

  return (
    // Changed: Remove absolute positioning reliance for main layout to avoid overlaps
    <div className="min-h-screen flex flex-col bg-sky-100 overflow-hidden relative font-sans">
      
      {/* Header - Now part of the flex flow, not absolute, preventing overlap */}
      <div className="w-full p-4 md:p-6 flex justify-between items-center z-50 shrink-0">
        <div className="flex items-center gap-4">
            {stage !== TransactionStage.Idle && (
                <button 
                    onClick={prevStage}
                    className="bg-white p-2 rounded-xl shadow-pop-sm border-2 border-indigo-900 hover:bg-gray-100 transition-colors active:scale-90"
                    title="上一步"
                >
                    <ArrowLeft size={24} className="text-indigo-900" strokeWidth={3} />
                </button>
            )}
            <h1 className="text-xl md:text-2xl font-black text-indigo-900 opacity-50 hidden md:block">CryptoDemo</h1>
        </div>
      </div>

      {/* Main Stage Container - flex-1 to take remaining space */}
      <div className="flex-1 w-full flex flex-col items-center justify-center p-4 pb-24 relative">
        <div className="w-full max-w-2xl relative">
            <AnimatePresence mode="wait">
                
                {stage === TransactionStage.Idle && (
                    <motion.div 
                        key="idle"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-6xl font-black text-indigo-900 mb-6 leading-tight">
                            拒绝枯燥！<br/>
                            <span className="text-pop-blue">像玩游戏一样</span><br/>
                            <span className="text-3xl md:text-5xl">看懂区块链转账</span>
                        </h1>
                        <p className="text-xl text-indigo-700 mb-8 font-bold max-w-md mx-auto">
                            别再听那些复杂的术语了。三分钟，带你看清你的币到底去哪儿溜达了！
                        </p>
                        <button 
                            onClick={startDemo}
                            className={`${POP_BUTTON_CLASS} bg-pop-green text-white hover:bg-green-400 flex items-center gap-2 mx-auto`}
                        >
                            出发！(Go) <ArrowRight strokeWidth={3} />
                        </button>
                    </motion.div>
                )}

                {stage === TransactionStage.Input && (
                    <motion.div 
                        key="input"
                        className="w-full flex justify-center"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                    >
                        <StageInput 
                            isActive={stage === TransactionStage.Input} 
                            onComplete={nextStage} 
                            setTxData={setTxData}
                        />
                    </motion.div>
                )}

                {stage === TransactionStage.Signature && (
                    <motion.div 
                        key="signature"
                        className="w-full flex justify-center"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                    >
                        <StageSignature 
                            isActive={stage === TransactionStage.Signature} 
                            onComplete={nextStage} 
                        />
                    </motion.div>
                )}

                {stage === TransactionStage.Mempool && (
                    <motion.div 
                        key="mempool"
                        className="w-full flex justify-center"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                    >
                        <StageMempool 
                            isActive={stage === TransactionStage.Mempool} 
                            onComplete={nextStage} 
                        />
                    </motion.div>
                )}

                {stage === TransactionStage.Mining && (
                    <motion.div 
                        key="mining"
                        className="w-full flex justify-center"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                    >
                        <StageMining 
                            isActive={stage === TransactionStage.Mining} 
                            onComplete={nextStage} 
                        />
                    </motion.div>
                )}

                {stage === TransactionStage.Blockchain && (
                    <motion.div 
                        key="blockchain"
                        className="w-full flex justify-center"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                    >
                        <StageBlockchain 
                            isActive={stage === TransactionStage.Blockchain} 
                            onComplete={nextStage} 
                        />
                    </motion.div>
                )}

                {stage === TransactionStage.Arrival && (
                    <motion.div 
                        key="arrival"
                        className="w-full flex justify-center"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <StageArrival 
                            isActive={stage === TransactionStage.Arrival} 
                            onComplete={() => setStage(TransactionStage.Idle)} 
                            txData={txData}
                        />
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
      </div>

      {/* Persistent Progress Bar */}
      <AnimatePresence>
        {stage !== TransactionStage.Idle && (
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                exit={{ y: 100 }}
            >
                <ProgressBar currentStage={stage} />
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;