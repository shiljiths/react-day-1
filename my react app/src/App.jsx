import Header from "./components/Header"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import { Routes,Route } from "react-router-dom"
import Home from "./components/Home"
import About from "./components/About"
import Contact from "./components/Contact"
import Products from "./components/Products"
import ProductDetails from "./components/ProductDetails"



function App() {


  return (
    <>
      <Navbar/>
       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/products/:id" element={<ProductDetails/>}/>
       </Routes>
    </>
  )
}

export default App
