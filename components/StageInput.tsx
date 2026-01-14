import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, ArrowDown, Settings, ChevronDown, Fuel } from 'lucide-react';
import { StageProps } from '../types';
import { POP_BUTTON_CLASS, POP_CARD_CLASS } from '../constants';
import { playSound } from '../utils/audio';

const TOKENS = [
  { symbol: 'ETH', name: 'Ethereum', icon: 'bg-indigo-600' },
  { symbol: 'USDT', name: 'Tether', icon: 'bg-green-500' },
  { symbol: 'USDC', name: 'USD Coin', icon: 'bg-blue-500' },
];

const StageInput: React.FC<StageProps> = ({ onComplete, isActive, setTxData }) => {
  const [amount, setAmount] = useState('0.5');
  const [selectedToken, setSelectedToken] = useState(TOKENS[0]);
  const [showTokenMenu, setShowTokenMenu] = useState(false);

  // Fake Gas Calculation
  const estimatedGas = 0.0021; 
  const total = selectedToken.symbol === 'ETH' 
    ? (parseFloat(amount || '0') + estimatedGas).toFixed(4)
    : amount;

  const handleSend = () => {
    playSound('whoosh');
    if (setTxData) {
        setTxData({
            amount: amount || '0',
            token: selectedToken.symbol
        });
    }
    onComplete();
  };

  const handleMax = () => {
    playSound('click');
    setAmount('1.5');
  };

  const toggleMenu = () => {
    playSound('click');
    setShowTokenMenu(!showTokenMenu);
  };

  const selectToken = (t: typeof TOKENS[0]) => {
    playSound('click');
    setSelectedToken(t);
    setShowTokenMenu(false);
  };

  if (!isActive) return null;

  return (
    <div className="flex flex-col items-center w-full max-w-md">
      <h2 className="text-3xl font-black text-center mb-4 text-indigo-900">第一步：准备资金</h2>
      
      <div className={`${POP_CARD_CLASS} w-full bg-white gap-0 !p-0 overflow-visible`}>
        
        {/* Wallet Header */}
        <div className="bg-gray-100 w-full p-4 border-b-2 border-gray-200 flex justify-between items-center rounded-t-2xl">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                    <Wallet size={16} className="text-white" />
                </div>
                <div>
                    <div className="text-xs font-bold text-gray-500">我的钱包 (Account 1)</div>
                    <div className="text-sm font-black text-indigo-900">0x12...89AB</div>
                </div>
            </div>
            <Settings size={20} className="text-gray-400" />
        </div>

        <div className="p-6 w-full flex flex-col gap-4">
            {/* Amount Input & Token Select */}
            <div className="relative">
                <div className="flex justify-between mb-1">
                    <label className="text-xs font-bold text-gray-500">转多少钱？(Amount)</label>
                    <span 
                        className="text-xs font-bold text-pop-blue cursor-pointer hover:underline"
                        onClick={handleMax}
                    >
                        全部梭哈
                    </span>
                </div>
                
                <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl p-2 focus-within:border-pop-blue transition-colors">
                    <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full text-2xl font-black text-indigo-900 bg-transparent outline-none"
                        placeholder="0.00"
                    />
                    
                    <div className="relative">
                        <button 
                            onClick={toggleMenu}
                            className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
                        >
                            <div className={`w-5 h-5 rounded-full ${selectedToken.icon}`}></div>
                            <span className="font-bold text-sm text-indigo-900">{selectedToken.symbol}</span>
                            <ChevronDown size={14} className="text-indigo-900" />
                        </button>

                        {/* Dropdown */}
                        {showTokenMenu && (
                            <div className="absolute top-full right-0 mt-2 w-32 bg-white border-2 border-indigo-100 rounded-xl shadow-xl z-20 overflow-hidden">
                                {TOKENS.map(t => (
                                    <div 
                                        key={t.symbol}
                                        onClick={() => selectToken(t)}
                                        className="px-3 py-2 hover:bg-indigo-50 cursor-pointer flex items-center gap-2"
                                    >
                                        <div className={`w-4 h-4 rounded-full ${t.icon}`}></div>
                                        <span className="text-sm font-bold text-indigo-900">{t.symbol}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* To Address */}
            <div>
                <label className="text-xs font-bold text-gray-500">转给谁？(To)</label>
                <div className="mt-1 flex items-center gap-3 p-3 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                    <div className="w-8 h-8 bg-pop-pink rounded-full flex items-center justify-center shrink-0">
                        <div className="w-4 h-2 bg-white/30 rounded-full"></div>
                    </div>
                    <div className="overflow-hidden">
                        <div className="font-bold text-indigo-900 text-sm truncate">好朋友 Bob</div>
                        <div className="text-xs text-gray-400 truncate">0x45...CDEF</div>
                    </div>
                </div>
            </div>

            {/* Gas Fee Section */}
            <div className="bg-orange-50 p-3 rounded-xl border border-orange-100 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Fuel size={16} className="text-orange-500" />
                    <div>
                        <div className="text-xs font-black text-orange-800">Gas费 (给矿工的小费)</div>
                        <div className="text-[10px] text-orange-600 font-bold">想快点打包？得多给点！</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-sm font-black text-orange-800">{estimatedGas} ETH</div>
                    <div className="text-[10px] text-orange-600 font-bold">~$5.23</div>
                </div>
            </div>

            {/* Summary */}
            <div className="border-t-2 border-gray-100 pt-4 flex justify-between items-end">
                <span className="font-bold text-gray-400 text-sm">总计 (Total)</span>
                <div className="text-right">
                    <div className="text-xl font-black text-indigo-900">{total} {selectedToken.symbol}</div>
                    {selectedToken.symbol !== 'ETH' && <div className="text-xs text-gray-400 font-bold">+ {estimatedGas} ETH (Gas)</div>}
                </div>
            </div>

            <button 
                onClick={handleSend}
                className={`${POP_BUTTON_CLASS} bg-pop-blue text-white hover:bg-blue-600 mt-2 w-full shadow-md active:shadow-none`}
            >
                准备发射！
            </button>
        </div>
      </div>
    </div>
  );
};

export default StageInput;