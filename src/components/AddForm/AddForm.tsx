import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosApi from "../../axiosApi";
import type { Transaction, TransactionType } from "../../types";

const categories = {
    Income: ["Salary", "Bonus"],
    Expense: ["Food", "Transport", "Entertainment"],
};

const AddForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [type, setType] = useState<TransactionType>("Income");
    const [category, setCategory] = useState(categories.Income[0]);
    const [amount, setAmount] = useState("");

    useEffect(() => {
        const fetchItem = async () => {
            if (!id) return;

            try {
                const { data } = await axiosApi.get<Transaction>(
                    `/transactions/${id}.json`
                );

                if (data) {
                    setType(data.type);
                    setCategory(data.category);
                    setAmount(String(data.amount));
                }
            } catch (e) {
                console.error(e);
            }
        };

        void fetchItem();
    }, [id]);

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

        const payload: Transaction = {
            type,
            category,
            amount: amountNumber,
            date: new Date().toLocaleString(),
        };

        try {
            if (id) {
                // 🔹 EDIT
                await axiosApi.put(`/transactions/${id}.json`, payload);
            } else {
                // 🔹 CREATE
                await axiosApi.post("/transactions.json", payload);
            }

            navigate("/");
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h4>{id ? "Edit transaction" : "Add transaction"}</h4>

            <div className="form-group mb-3">
                <label>Type</label>
                <select
                    className="form-select"
                    value={type}
                    onChange={handleTypeChange}
                >
                    <option value="Income">Income</option>
                    <option value="Expense">Expense</option>
                </select>
            </div>

            <div className="form-group mb-3">
                <label>Category</label>
                <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {categories[type].map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group mb-3">
                <label>Amount</label>
                <input
                    type="number"
                    className="form-control"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
            </div>

            <button type="submit" className="btn btn-primary">
                {id ? "Update" : "Save"}
            </button>
        </form>
    );
};

export default AddForm;