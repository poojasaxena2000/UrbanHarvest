import CartItem from './CartItem'

const Cart = ({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-5">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">
          Cart is empty
        </p>
      ) : (
        cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            removeItem={removeItem}
          />
        ))
      )}
    </div>
  )
}

export default Cart