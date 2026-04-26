import React, { useState } from "react";

function Checkout() {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Order placed!");
  };

  return (
    <div className="min-h-screen bg-[#0b0b2b] flex items-center justify-center text-white px-4">

      <form onSubmit={handleSubmit} className="bg-[#12123a] p-6 rounded-2xl w-full max-w-md space-y-4">

        <h1 className="text-2xl font-bold text-center mb-4">Checkout</h1>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full p-3 rounded bg-black/40"
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="w-full p-3 rounded bg-black/40"
        />

        <input
          name="card"
          placeholder="Card Number"
          onChange={handleChange}
          className="w-full p-3 rounded bg-black/40"
        />
        <div className="flex gap-2">
            <input
                name="card"
                placeholder="Expire Date"
                onChange={handleChange}
                className="w-[50%] p-3 rounded bg-black/40"
            />
            <input
                name="card"
                placeholder="CVC"
                onChange={handleChange}
                className="w-50% p-3 rounded bg-black/40"
            />
        </div>
        


        <button
          type="submit"
          className="w-full bg-purple-700 p-3 rounded hover:bg-purple-600"
        >
          Pay
        </button>

      </form>

    </div>
  );
}

export default Checkout;