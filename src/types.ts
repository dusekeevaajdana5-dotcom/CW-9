export type TransactionType = "Income" | "Expense";

export interface Transaction {
    type: TransactionType;
    category: string;
    amount: number;
}