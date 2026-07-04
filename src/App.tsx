import {Route, Routes } from "react-router-dom";
import './App.css'
import Toolbar from "./components/Toolbar/Toolbar.tsx";
import FinanceTracker from "./containers/FinanceTracker/FinanceTracker.tsx";
import Categories from "./containers/Categories/Categories.tsx";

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
       </Routes>
      </main>
    </>
  )
}

export default App
