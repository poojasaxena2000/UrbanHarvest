const OrderSummary = ({ cart, placeOrder }) => {
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const deliveryCharge = cart.length > 0 ? 40 : 0

  const total = subtotal + deliveryCharge

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold mb-5">
        Order Summary
      </h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">
          No items added
        </p>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <hr className="my-5" />

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery</span>
              <span>₹{deliveryCharge}</span>
            </div>

            <div className="flex justify-between font-bold text-xl text-green-700">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </>
      )}

      <button
        disabled={cart.length === 0}
        onClick={placeOrder}
        className={`w-full mt-6 py-3 rounded-xl font-semibold ${
          cart.length === 0
            ? 'bg-gray-400 cursor-not-allowed text-white'
            : 'bg-[#bcd76a] hover:bg-[#bcd76a] text-white'
        }`}
      >
        Place Order
      </button>
    </div>
  )
}

export default OrderSummary