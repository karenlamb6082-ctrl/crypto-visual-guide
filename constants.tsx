import React from 'react';

export const COLORS = {
  bg: 'bg-sky-100',
  primary: 'bg-pop-blue',
  secondary: 'bg-pop-yellow',
  accent: 'bg-pop-pink',
  success: 'bg-pop-green',
  text: 'text-pop-dark',
  border: 'border-pop-dark',
};

export const STAGE_LABELS = [
  "发起",
  "签名",
  "内存池",
  "打包",
  "共识",
  "到账"
];

// Common style for "Pop" UI elements
export const POP_CARD_CLASS = `bg-white border-4 ${COLORS.border} rounded-3xl shadow-pop p-6 flex flex-col items-center justify-center relative overflow-hidden`;
export const POP_BUTTON_CLASS = `px-6 py-3 font-black text-xl border-4 ${COLORS.border} rounded-2xl shadow-pop active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all`;
