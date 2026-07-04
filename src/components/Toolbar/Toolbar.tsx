import {Link, NavLink } from "react-router-dom";

const Toolbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <NavLink className="navbar-brand" to="/">Finance Tracker</NavLink>
                <div>
                    <Link className="navbar-brand" to="/Categories">Categories</Link>
                    <button>Add</button>
                </div>
            </div>
        </nav>
    );
};

export default Toolbar;