import CategoryItems from "../../components/CategoryItems/CategoryItems.tsx";
import {Link} from "react-router-dom";


const Categories = () => {
    return (
        <>
            <div className="d-flex  justify-content-between">
                <h1>Categories</h1>
                <Link to="/AddCategory" className="mt-3 bg-dark  px-4 text-light  rounded">Add</Link>
            </div>
            <CategoryItems />
        </>
    );
};

export default Categories;