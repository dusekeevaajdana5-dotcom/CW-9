import { Link } from "react-router-dom";
import axiosApi from "../../axiosApi";
import type { Item } from "../../types";

interface Props {
    item: Item;
    onDelete: (id: string) => void;
}

const FinanceItem = ({ item, onDelete }: Props) => {

    const handleDelete = async () => {
        try {
            await axiosApi.delete(`/transactions/${item.id}.json`);
            onDelete(item.id);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div className="card mb-3">
            <div className="card-body">
                <h5>{item.category}</h5>
                <p>Type: {item.type}</p>
                <p
                        className={
                        item.type === "Income"
                            ? "text-success"
                            : "text-danger"
                    }
                >
                    Amount: {item.amount} KGS
                </p>
                <p>Date: {item.date}</p>

                <Link
                    to={`/edit/${item.id}`}
                    className="btn btn-warning me-2"
                >
                    Edit
                </Link>

                <button
                    className="btn btn-danger"
                    onClick={handleDelete}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default FinanceItem;