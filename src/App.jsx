import React, { useState } from 'react';
import { Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar';
import Home from "./Components/Pages/Home";
import Shop from "./Components/Pages/Shop";
import About from "./Components/Pages/About";
import Contact from "./Components/Pages/Contact";
import HeroBanner from './Components/HeroBanner';
import FlashSales from './Components/FlashSales';
import Categories from './Components/Categories';
import NewArrival from './Components/NewArrival';
import Footer from './Components/Footer';


const products = [
{ id: 1, name: 'HAVIT HV-G92 Gamepad', price: 120, oldPrice: 160, img: 'public/images/Frame 611.png', rating: 4.8 },
{ id: 2, name: 'AK-900 Wired Keyboard', price: 98, oldPrice: 116, img: 'public/images/ak-900-01-500x500 1.png', rating: 4.7 },
{ id: 3, name: 'IPS LCD Gaming Monitor', price: 375, oldPrice: 400, img: 'public/images/g27cq4-500x500 1.png', rating: 4.9 },
{ id: 4, name: 'S-series Comfort Chair', price: 375, oldPrice: 400, img: 'public/images/sam-moghadam-khamseh-kvmdsTrGOBM-unsplash 1.png', rating: 4.9 }
];


const categories = [
{ name: 'Phones', icon: '📱' },
{ name: 'Computers', icon: '💻' },
{ name: 'SmartWatch', icon: '⌚' },
{ name: 'Camera', icon: '📷' },
{ name: 'Headphones', icon: '🎧' },
{ name: 'Gaming', icon: '🎮' }
];


export default function App() {
const [cart, setCart] = useState([]);
const addToCart = (p) => setCart([...cart, p]);


return (
<div className="bg-white min-h-screen">
   <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
<HeroBanner />
<FlashSales products={products} addToCart={addToCart} />
<Categories categories={categories} />
<Home />
<NewArrival />
<Footer />
</div>
);
}
