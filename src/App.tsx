import {Route, Routes } from "react-router-dom";
import Toolbar from "./components/Toolbar/Toolbar.tsx";
import FinanceTracker from "./containers/FinanceTracker/FinanceTracker.tsx";
import Categories from "./containers/Categories/Categories.tsx";
import AddForm from "./components/AddForm/AddForm.tsx";
import AddCategory from "./components/AddCategory/AddCategory.tsx";

const  App = () => {


  return (
    <>
      <header>
        <Toolbar/>
      </header>
      <main className="container">
       <Routes>
           <Route path="/" element={<FinanceTracker/>}/>
           <Route path="/Categories" element={<Categories/>}/>
           <Route path="/AddForm" element={<AddForm/>}/>
           <Route path="/edit/:id" element={<AddForm />} />
           <Route path="/AddCategory" element={<AddCategory/>}/>
           <Route path={"*"} element={<h1>Page not found!</h1>}/>
       </Routes>
      </main>
    </>
  )
}

export default App
