'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CartPage() {
  const [items, setItems] = useState([
    { id: 1, name: 'English Willow Pro', price: 299, quantity: 1 }
  ])

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      
      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="mb-4">Your cart is empty</p>
          <Link href="/products" className="px-4 py-2 bg-blue-500 text-white rounded">
            Shop Now
          </Link>
        </div>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="border p-4 rounded mb-4">
              <h2 className="font-semibold">{item.name}</h2>
              <p className="text-gray-600">${item.price} x {item.quantity}</p>
            </div>
          ))}
          
          <div className="border-t pt-4 mt-4">
            <p className="text-xl font-bold">Total: ${total}</p>
            <button className="mt-4 px-6 py-3 bg-green-500 text-white rounded">
              Checkout
            </button>
          </div>
        </>
      )}
    </main>
  )
}