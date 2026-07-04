import { useState } from "react";
import axiosApi from "../../axiosApi.ts";
import type { Transaction, TransactionType} from "../../types.ts";



const categories = {
    Income: ["Salary", "Bonus"],
    Expense: ["Food", "Transport", "Entertainment"],
};

const AddForm = () => {
    const [type, setType] = useState< TransactionType>("Income");
    const [category, setCategory] = useState<string>(categories.Income[0]);
    const [amount, setAmount] = useState("");

    const handleTypeChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        const selectedType = e.target.value as TransactionType;

        setType(selectedType);
        setCategory(categories[selectedType][0]);
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        const amountNumber = Number(amount);

        if (amountNumber <= 0) {
            alert("Amount must be greater than 0");
            return;
        }

        const newTransaction: Transaction = {
            type,
            category,
            amount: amountNumber,
        };



      await axiosApi.post('/categories.json', newTransaction);

        setType("Income");
        setCategory(categories.Income[0]);
        setAmount("");

    };

    return (
        <form onSubmit={handleSubmit}>
            <h4>Add new</h4>

            <div className="form-group mb-3">
                <label htmlFor="type">Type:</label>
                <select
                    id="type"
                    className="form-select"
                    value={type}
                    onChange={handleTypeChange}
                >
                    <option value="Income">Income</option>
                    <option value="Expense">Expense</option>
                </select>
            </div>

            <div className="form-group mb-3">
                <label htmlFor="category">Category:</label>
                <select
                    id="category"
                    className="form-select"
                    value={category}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setCategory(e.target.value)
                    }
                >
                    {categories[type].map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group mb-3">
                <label htmlFor="amount">Amount</label>
                <input
                    id="amount"
                    type="number"
                    className="form-control"
                    min={1}
                    step="0.01"
                    value={amount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setAmount(e.target.value)
                    }
                />
            </div>

            <button type="button" className="btn btn-danger me-2">
                Cancel
            </button>

            <button type="submit" className="btn btn-primary">
                Save
            </button>
        </form>
    );
};

export default AddForm;