import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/Shop.jsx";
import CartPage from "./pages/Cart.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Admin from "./pages/Admin.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";


function App() {
  return <BrowserRouter>
  <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/product" element={<ProductDetails/>}/>
      <Route path="/cart" element={<CartPage/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<SignUp/>}/>
    </Routes>
  <Footer/>
  </BrowserRouter>
}

export default App;