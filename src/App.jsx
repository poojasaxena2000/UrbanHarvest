import { useState } from 'react'

import productsData from './data/products'

import Navbar from './components/Navbar'
import CategoryFilter from './components/CategoryFilter'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import OrderSummary from './components/OrderSummary'

function App() {
  const [cart, setCart] = useState([])
  const [selectedCategory, setSelectedCategory] =
    useState('All')

  const [successMessage, setSuccessMessage] =
    useState('')

  const categories = [
    ...new Set(productsData.map((item) => item.category)),
  ]

  const filteredProducts =
    selectedCategory === 'All'
      ? productsData
      : productsData.filter(
          (item) => item.category === selectedCategory
        )

  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    )

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      )
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ])
    }
  }

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const placeOrder = () => {
    setCart([])

    setSuccessMessage(
      ' Order placed successfully!'
    )

    setTimeout(() => {
      setSuccessMessage('')
    }, 3000)
  }

  const cartCount = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar cartCount={cartCount} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {successMessage && (
          <div className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded-xl mb-6">
            {successMessage}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">
                  Grocery Items
                </h2>

                <p className="text-gray-500">
                  Fresh groceries delivered to your door
                </p>
              </div>

              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={
                  setSelectedCategory
                }
              />

              <ProductList
                products={filteredProducts}
                addToCart={addToCart}
              />
            </div>
          </div>

          <div>
            <Cart
              cart={cart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeItem={removeItem}
            />

            <OrderSummary
              cart={cart}
              placeOrder={placeOrder}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App