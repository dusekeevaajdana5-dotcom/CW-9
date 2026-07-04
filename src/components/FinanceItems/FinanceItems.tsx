import { useEffect, useState } from "react";
import axiosApi from "../../axiosApi";
import type { Item, ItemListT } from "../../types";
import Spinner from "../Spinner/Spinner";
import FinanceItem from "./FinanceItem";

const FinanceItems = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setLoading(true);

                const { data } = await axiosApi.get<ItemListT>(
                    "/transactions.json"
                );

                if (!data) {
                    setItems([]);
                    return;
                }

                const newItems: Item[] = Object.keys(data).map((key) => ({
                    id: key,
                    ...data[key],
                }));

                setItems(newItems);
            } finally {
                setLoading(false);
            }
        };

        void fetchItems();
    }, []);

    const handleDelete = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    if (loading) {
        return <Spinner />;
    }

    const total = items.reduce((acc, item) => {
        if (item.type === "Income"){
            return acc + item.amount;
        } else {
            return acc - item.amount;
        }
    },0);



    return (
        <>
            <div className="row mt-2 ">
                <h4> Total: {total} KGS</h4>
            </div>
            {items.map((item) => (
                <FinanceItem
                    key={item.id}
                    item={item}
                    onDelete={handleDelete}
                />
            ))}
        </>
    );
};

export default FinanceItems;