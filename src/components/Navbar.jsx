const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-[#bcd76a] shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">
          FreshMart Grocery
        </h1>

        <div className="bg-white text-green-700 px-4 py-2 rounded-full font-semibold">
          Cart: {cartCount}
        </div>
      </div>
    </nav>
  )
}

export default Navbar