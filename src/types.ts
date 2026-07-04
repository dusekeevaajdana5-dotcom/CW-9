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

export interface CategoryItem {
    id: string;
    type: TransactionType;
    name: string;
}

export type ApiCategoryItem = Omit<CategoryItem, "id">;

export type CategoryList = Record<string, ApiCategoryItem>;