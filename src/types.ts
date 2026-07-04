export type TransactionType = "Income" | "Expense";

export interface Transaction {
    type: TransactionType;
    category: string;
    amount: number;
    date: string;
}

export interface Item extends Transaction {
    id: string;
}

export type ApiItem = Omit<Item, "id">;

export type ItemListT = Record<string, ApiItem>;