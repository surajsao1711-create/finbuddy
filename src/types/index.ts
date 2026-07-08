export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  monthlyIncome: number;
  xp: number;
  level: string;
  coins: number;
  streak: number;
  joinedDate: Date;
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  relationship: string;
  settlementStatus: "settled" | "owes_you" | "you_owe";
  friendScore: number;
  sharedExpenses: number;
  pendingAmount: number;
  lastActivity: Date;
  phone?: string;
}

export interface Group {
  id: string;
  name: string;
  emoji: string;
  members: Friend[];
  totalExpenses: number;
  pendingSettlements: number;
  createdAt: Date;
  lastActivity: Date;
  category: "trip" | "home" | "office" | "family" | "event" | "sports";
}

export interface Expense {
  id: string;
  merchant: string;
  category: ExpenseCategory;
  amount: number;
  date: Date;
  paymentMethod: "UPI" | "Card" | "Cash" | "Wallet";
  location?: string;
  friends?: string[];
  tags?: string[];
  aiSummary?: string;
  isIncome?: boolean;
  groupId?: string;
}

export type ExpenseCategory =
  | "food"
  | "fuel"
  | "rent"
  | "shopping"
  | "travel"
  | "movies"
  | "subscriptions"
  | "coffee"
  | "salary"
  | "bills"
  | "medical"
  | "entertainment"
  | "groceries"
  | "fitness"
  | "education";

export interface Notification {
  id: string;
  type: "settlement" | "streak" | "budget" | "challenge" | "salary" | "goal" | "friend" | "ai" | "subscription" | "achievement";
  title: string;
  message: string;
  avatar?: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

export interface Goal {
  id: string;
  title: string;
  emoji: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  category: "travel" | "purchase" | "emergency" | "investment" | "experience";
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  amount: number;
  reached: boolean;
  reachedAt?: Date;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  emoji: string;
  xpReward: number;
  coinReward: number;
  progress: number;
  target: number;
  deadline: Date;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface BudgetCategory {
  category: ExpenseCategory;
  allocated: number;
  spent: number;
  color: string;
}

export interface Island {
  id: string;
  goalId: string;
  name: string;
  emoji: string;
  progress: number;
  unlocked: boolean;
  position: { x: number; y: number };
}

export interface SplitBill {
  id: string;
  title: string;
  totalAmount: number;
  paidBy: string;
  splits: SplitItem[];
  groupId?: string;
  date: Date;
  settled: boolean;
}

export interface SplitItem {
  friendId: string;
  amount: number;
  settled: boolean;
}
