const CartItem = ({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) => {
  return (
    <div className="flex justify-between items-center border-b py-4">
      <div>
        <h3 className="font-semibold">
          {item.name}
        </h3>

        <p className="text-sm text-gray-500">
          ₹{item.price} × {item.quantity}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => decreaseQuantity(item.id)}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => increaseQuantity(item.id)}
          className="bg-[#bcd76a] text-white px-3 py-1 rounded"
        >
          +
        </button>

        <button
          onClick={() => removeItem(item.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CartItem