export interface Salary {
  _id?: string;         // <-- add this
  userId?: number;     // <-- for multi-user
  month: string;
  amount: number;
  daily: number;
  secret: number;
}

export interface Expense {
  _id?: string;
  type: 'daily' | 'secret';
  description: string;
  amount: number;
  date: string;
  mode: 'expense' | 'income';
}
