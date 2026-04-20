export type TxnType = "credit" | "debit";
export type TxnStatus = "success" | "pending" | "failed";

export type Transaction = {
  id: string;
  type: TxnType;
  amount: number;
  status: TxnStatus;
  description: string;
  counterparty: string;
  createdAt: string;
};

export type WalletProfile = {
  fullName: string;
  email: string;
  phone: string;
  kycStatus: "Not Verified" | "Pending" | "Verified";
  rewardsPoints: number;
};

export type WalletData = {
  balance: number;
  transactions: Transaction[];
  profile: WalletProfile;
};

const STORAGE_KEY = "payflow_wallet_data_v1";

const defaultData: WalletData = {
  balance: 8450,
  transactions: [
    {
      id: "TXN1001",
      type: "credit",
      amount: 2500,
      status: "success",
      description: "Added money via UPI",
      counterparty: "Self Top-up",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "TXN1002",
      type: "debit",
      amount: 299,
      status: "success",
      description: "Mobile recharge",
      counterparty: "Airtel",
      createdAt: new Date(Date.now() - 54000000).toISOString(),
    },
    {
      id: "TXN1003",
      type: "credit",
      amount: 120,
      status: "success",
      description: "Cashback reward",
      counterparty: "PayFlow Rewards",
      createdAt: new Date(Date.now() - 21600000).toISOString(),
    },
  ],
  profile: {
    fullName: "Demo User",
    email: "demo@payflow.app",
    phone: "+91 98765 43210",
    kycStatus: "Pending",
    rewardsPoints: 360,
  },
};

export function readWalletData(): WalletData {
  if (typeof window === "undefined") {
    return defaultData;
  }

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return defaultData;
  }

  try {
    return JSON.parse(raw) as WalletData;
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return defaultData;
  }
}

export function writeWalletData(data: WalletData): void {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function makeTxnId(): string {
  return `TXN${Math.floor(Math.random() * 900000 + 100000)}`;
}
