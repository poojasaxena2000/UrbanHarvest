const ProductCard = ({ product, addToCart }) => {
  return (
    <div
      className={`rounded-2xl p-5 shadow-md border ${
        product.stock
          ? 'bg-white'
          : 'bg-gray-200 opacity-70'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-bold">
          {product.name}
        </h2>

        {!product.stock && (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            Out of Stock
          </span>
        )}
      </div>

      <p className="text-gray-600">
        Category: {product.category}
      </p>

      <p className="text-gray-600">
        Unit: {product.unit}
      </p>

      <p className="text-2xl font-bold text-green-700 mt-3">
        ₹{product.price}
      </p>

      <button
        disabled={!product.stock}
        onClick={() => addToCart(product)}
        className={`w-full mt-5 py-3 rounded-xl font-semibold ${
          product.stock
            ? 'bg-[#bcd76a] hover:bg-green-700 text-white'
            : 'bg-gray-400 cursor-not-allowed text-white'
        }`}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard