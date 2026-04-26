import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"


export default function Cart(){
    const[cart, setCart] = useState([])

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("cart")) || []
        setCart(stored)
    }, [])


    const removeFromCart = (id) => {
        const updatedCart = cart.filter(item => item.id !== id);
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        console.log("cart now:", updatedCart);
};

   return (
  <div className="min-h-screen bg-[#0b0b2b] flex flex-col items-center justify-center text-center px-4">

    {cart.length === 0 ? (
      <h2 className="text-2xl md:text-3xl text-white font-semibold mb-4">
        თქვენ კალათში პროდუქტები არ არის.
      </h2>
    ) : (
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-linear-to-br from-purple-900 via-purple-950 to-black rounded-3xl p-5 flex flex-col justify-between border border-purple-800/30 shadow-xl shadow-purple-900/30 transition hover:scale-105 hover:shadow-2xl hover:shadow-purple-700/40"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-40 mx-auto mb-4"
            />

            <h2 className="text-white font-semibold">
              {item.title}
            </h2>

            <p className="text-purple-300 font-bold text-lg mt-2">
              ${item.price}
            </p>

            <div className="flex justify-between items-center mt-6">
              <button className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm transition cursor-pointer">
                Pay money
              </button>
              <button onClick={() => removeFromCart(item.id)} className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm transition cursor-pointer">
                Delete Product
              </button>

              
                
              
            </div>
          </div>
        ))}
      </div>
    )}

  </div>
);
    
        

    
}