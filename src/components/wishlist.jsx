import React, {useEffect, useState} from "react"
import { Link } from "react-router-dom";

const WishList = () => {
  const[wish, setWish] = useState([])


  useEffect(() => {
    const stor = JSON.parse(localStorage.getItem("wishlist")) || []
    setWish(stor)
  }, [])

  const del = (id) => {
        const updatedCart = wish.filter(item => item.id !== id);
        setWish(updatedCart);
        localStorage.setItem("wishlist", JSON.stringify(updatedCart));
        console.log("wishlist now:", updatedCart);
  }

  return (
    <div className="min-h-screen pt-18 bg-[#0b0b2b] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-16">
        სურვილების სია
      </h1>
      {wish.length === 0 ? (
        <div>
           <h2 className="text-2xl md:text-3xl text-white font-semibold mb-4">
        ეს სია არის ცარიელი.
      </h2>

      
      <p className="text-gray-300 max-w-md leading-relaxed mb-8">
        როგორც ჩანს სურვილების სია ცარიელი გაქვს,
        დარწმუნებული ვარ მას მალე გაავსებ თუ პროდუქტებს
        გადახედავ.</p>

        </div>
      ):(
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {wish.map((item, index) => (
            <div key={index} className="bg-linear-to-br from-purple-900 via-purple-950 to-black rounded-3xl p-5 flex flex-col justify-between border border-purple-800/30 shadow-xl shadow-purple-900/30 transition hover:scale-105 hover:shadow-2xl hover:shadow-purple-700/40">
               <img src={item.image} className="h-40 mx-auto mb-4" />

              <h2 className="text-white">{item.title}</h2>

              <p className="text-purple-300">${item.price}</p>
              <button onClick={() => del(item.id)} className="w-full bg-purple-800 p-3 rounded hover:bg-purple-600">Delete</button>
            
            </div>
          ))}
       

        </div>
        
      )}
        <br /><br /><br /><br /><br />
       <Link to='/products'><button className="bg-purple-600 hover:bg-purple-900 text-white px-6 py-3 rounded-full transition duration-300">
          მაღაზიაში დაბრუნება
        </button></Link>
      


    
    </div>
  );
}

export default WishList