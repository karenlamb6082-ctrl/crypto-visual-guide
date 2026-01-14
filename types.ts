export enum TransactionStage {
  Idle = -1,
  Input = 0,
  Signature = 1,
  Mempool = 2,
  Mining = 3,
  Blockchain = 4,
  Arrival = 5,
}

export interface TransactionData {
  amount: string;
  token: string;
}

export interface StageProps {
  onComplete: () => void;
  isActive: boolean;
  // Optional props for specific stages
  setTxData?: (data: TransactionData) => void;
  txData?: TransactionData;
}