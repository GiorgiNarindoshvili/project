import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Api = () => {
  const [api, setApi] = useState([])
  const [category, setCategory] = useState("all")
  const [maxPrice, setMaxPrice] = useState(0)
  const [priceFilter, setPriceFilter] = useState(0)

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setApi(data)
        console.log(data)
      })
      .catch((err) => console.error(err))
  }, [])

  // Get unique categories
  const categories = ["all", ...new Set(api.map(item => item.category))]

  // Update max price when category changes
  useEffect(() => {
    let filtered = category === "all" ? api : api.filter(item => item.category === category)
    let highest = filtered.length > 0 ? Math.max(...filtered.map(item => item.price)) : 0
    setMaxPrice(highest)
    setPriceFilter(highest) // default to max
  }, [category, api])

  const addToWish = (item) => {
    const ad = JSON.parse(localStorage.getItem("wishlist")) || []
    ad.push(item)
    localStorage.setItem("wishlist", JSON.stringify(ad))
  }

  // Apply filters
  const filteredProducts = api.filter(item => {
    const categoryMatch = category === "all" || item.category === category
    const priceMatch = item.price <= priceFilter
    return categoryMatch && priceMatch
  })

  return (
    <div className="min-h-screen px-6 py-12">
      <h1 className="text-center text-white text-4xl font-bold mb-10">
        PRODUCTS
      </h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-6 mb-10 items-center justify-center">
        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded-lg bg-purple-800 text-white"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>



        {/* Price Filter */}
        <div className="flex flex-col items-left">
          <input
            type="range"
            min="0"
            max={maxPrice}
            value={priceFilter}
            onChange={(e) => setPriceFilter(Number(e.target.value))}
            className="w-64"
          />
          <span className="text-white mt-2">Max Price: ${priceFilter}</span>
        </div>
      </div>

      {/* Products */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredProducts.map((item) => (
          <Link to={`/products/${item.id}`} key={item.id}>
            <div className="bg-linear-to-br from-purple-900 via-purple-950 to-black rounded-3xl p-5 flex flex-col justify-between border border-purple-800/30 shadow-xl shadow-purple-900/30 transition hover:scale-105 hover:shadow-2xl hover:shadow-purple-700/40">
              <img
                src={item.image}
                alt={item.title}
                className="h-40 mx-auto mb-4"
              />
              <h2 className="text-white font-semibold">{item.title}</h2>
              <p className="text-purple-300 font-bold text-lg mt-2">${item.price}</p>
              <div className="flex justify-between items-center mt-6">
                <button className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm transition cursor-pointer">
                  See details
                </button>
                <Link to='/wishlist'>
                  <button
                    onClick={() => addToWish(item)}
                    className="bg-purple-600 hover:bg-purple-500 p-2 rounded-full transition hover:scale-110 cursor-pointer"
                  >
                    <img src="./NavImages/heart-regular.png" alt="" className="w-5" />
                  </button>
                </Link>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Api
