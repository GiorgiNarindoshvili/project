import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'

const ProductDetail = () => {
    const[product, setProduct] = useState(null)
    const {id} = useParams()

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(data => setProduct(data))
        .catch(err => console.error(err))
    }, [id])

    if(!product){
        return <h1>Loading... Please wait</h1>
    }

    const handleCart = (item) => {
      const existing = JSON.parse(localStorage.getItem("cart")) || []
      existing.push(item)
      localStorage.setItem("cart", JSON.stringify(existing))
    }
  return (
    <div className="min-h-screen  text-white flex items-center px-10 py-16">

    <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1 flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-100 object-contain transition hover:scale-105"
        />
      </div>
      <div className="flex-1 space-y-6">

        <h1 className="text-4xl font-bold leading-tight">
          {product.title}
        </h1>

        <p className="text-2xl text-purple-400 font-semibold">
          ${product.price}
        </p>

        <p className="text-gray-300 leading-relaxed text-base max-w-lg">
          {product.description}
        </p>

        <div className="pt-6 flex gap-4">
          <button className="bg-purple-700 hover:bg-purple-600 px-6 py-3 rounded-lg transition"  onClick={() => handleCart(product)}>
            Add to Cart
          </button>

          <Link to='/Paynow'><button className="border border-purple-500 hover:bg-purple-900 px-6 py-3 rounded-lg transition">
            Buy Now
          </button></Link>
        </div>
 
      </div>

    </div>

  </div>
  )
}

export default ProductDetail